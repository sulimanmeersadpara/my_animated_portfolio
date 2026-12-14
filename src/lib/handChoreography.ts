import type { SectionId } from "@/data/types";
import type { HandPoseName } from "./handKinematics";

export interface SingleHandTarget {
  /** Normalized screen coordinates: x in [-1, 1] (outside viewport when |x| > 1.25), y in [-1, 1] */
  ndcX: number;
  ndcY: number;
  /** Depth offset in world meters */
  z: number;
  /** Direction fingers point (normalized in evaluator) */
  fingerDir: [number, number, number];
  /** Direction back of hand faces (normalized in evaluator) */
  dorsalDir: [number, number, number];
  poseA: HandPoseName;
  poseB: HandPoseName;
  poseBlend: number;
  typingPhase: number;
}

export interface DualHandTargets {
  left: SingleHandTarget;
  right: SingleHandTarget;
  /** 0 = completely off-screen/inactive, 1 = active on canvas */
  presence: number;
}

interface SectionState {
  progress: number;
  isActive: boolean;
}

const SECTION_ORDER: SectionId[] = [
  "hero",
  "about",
  "skills",
  "projects",
  "experience",
  "contact",
];

class HandChoreographyController {
  private sections: Record<SectionId, SectionState> = {
    hero: { progress: 0, isActive: false },
    about: { progress: 0, isActive: false },
    skills: { progress: 0, isActive: false },
    projects: { progress: 0, isActive: false },
    experience: { progress: 0, isActive: false },
    contact: { progress: 0, isActive: false },
  };

  public lastScrollAt = 0;
  public scrollDirection: 1 | -1 = 1;

  public markScrollActivity(direction?: 1 | -1): void {
    this.lastScrollAt = performance.now();
    if (direction) this.scrollDirection = direction;
  }

  public updateSection(id: SectionId, progress: number, isActive: boolean): void {
    this.sections[id].progress = Math.max(0, Math.min(1, progress));
    this.sections[id].isActive = isActive;
  }

  public getActiveChoreography(): DualHandTargets {
    // Find currently active section; prefer the one most squarely inside its build window
    let chosenId: SectionId | null = null;
    let bestScore = -1;

    for (const id of SECTION_ORDER) {
      const s = this.sections[id];
      if (!s.isActive) continue;
      // Bell score peaks when progress is inside [0.05..0.95]
      const midDist = Math.abs(s.progress - 0.5);
      const score = 1 - midDist;
      if (score > bestScore) {
        bestScore = score;
        chosenId = id;
      }
    }

    if (!chosenId) {
      return getOffscreenTargets();
    }

    const p = this.sections[chosenId].progress;
    return evaluateSectionChoreography(chosenId, p);
  }
}

export const handChoreography = new HandChoreographyController();

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerp3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export function getOffscreenTargets(): DualHandTargets {
  return {
    presence: 0,
    left: {
      ndcX: -1.65,
      ndcY: -0.08,
      z: 0.0,
      fingerDir: [0.92, 0.22, -0.25],
      dorsalDir: [0.22, 0.35, 0.91],
      poseA: "relaxed",
      poseB: "relaxed",
      poseBlend: 0,
      typingPhase: 0,
    },
    right: {
      ndcX: 1.65,
      ndcY: -0.08,
      z: 0.0,
      fingerDir: [-0.92, 0.22, -0.25],
      dorsalDir: [-0.22, 0.35, 0.91],
      poseA: "relaxed",
      poseB: "relaxed",
      poseBlend: 0,
      typingPhase: 0,
    },
  };
}

/**
 * Computes exact entry/exit envelope so at progress=0 and progress=1 BOTH hands
 * are completely outside the screen edges, entering only during active work.
 */
function computeStageEnvelope(progress: number, enterEnd = 0.1, exitStart = 0.88): number {
  if (progress <= 0.004 || progress >= 0.996) return 0;
  const enter = smoothstep(0.004, enterEnd, progress);
  const exit = 1 - smoothstep(exitStart, 0.996, progress);
  return Math.min(enter, exit);
}

function mixOffscreen(
  active: DualHandTargets,
  envelope: number
): DualHandTargets {
  const off = getOffscreenTargets();
  const inv = 1 - envelope;
  return {
    presence: envelope,
    left: {
      ...active.left,
      ndcX: lerp(off.left.ndcX, active.left.ndcX, envelope),
      ndcY: lerp(off.left.ndcY, active.left.ndcY, envelope),
      z: lerp(off.left.z, active.left.z, envelope),
      fingerDir: lerp3(off.left.fingerDir, active.left.fingerDir, envelope),
      dorsalDir: lerp3(off.left.dorsalDir, active.left.dorsalDir, envelope),
      poseA: inv > 0.55 ? "relaxed" : active.left.poseA,
    },
    right: {
      ...active.right,
      ndcX: lerp(off.right.ndcX, active.right.ndcX, envelope),
      ndcY: lerp(off.right.ndcY, active.right.ndcY, envelope),
      z: lerp(off.right.z, active.right.z, envelope),
      fingerDir: lerp3(off.right.fingerDir, active.right.fingerDir, envelope),
      dorsalDir: lerp3(off.right.dorsalDir, active.right.dorsalDir, envelope),
      poseA: inv > 0.55 ? "relaxed" : active.right.poseA,
    },
  };
}

/**
 * Deterministic section-by-section hand choreography evaluator.
 * Forward scroll advances `p` 0 -> 1; reverse scroll moves `p` 1 -> 0 cleanly.
 */
export function evaluateSectionChoreography(
  section: SectionId,
  p: number
): DualHandTargets {
  const env = computeStageEnvelope(p, 0.1, 0.88);
  if (env <= 0.001) return getOffscreenTargets();

  switch (section) {
    case "hero": {
      // Phase 1 (0.08-0.36): Left draws outer architectural borders; Right types statement
      // Phase 2 (0.36-0.66): Right places framed portrait; Left sets career telemetry card
      // Phase 3 (0.66-0.88): Both align CTA buttons & discipline pills before exiting
      const drawT = smoothstep(0.08, 0.36, p);
      const placeT = smoothstep(0.36, 0.66, p);
      const ctaT = smoothstep(0.66, 0.88, p);

      // Left hand trajectory
      let lx = -0.66;
      let ly = 0.36;
      let lPoseA: HandPoseName = "pointing";
      let lPoseB: HandPoseName = "pointing";
      let lBlend = 0;

      if (p < 0.38) {
        // Trace top-left to bottom-left border bracket
        lx = lerp(-0.68, -0.58, Math.sin(drawT * Math.PI));
        ly = lerp(0.48, -0.36, drawT);
      } else if (p < 0.68) {
        // Carry & set telemetry card on lower-left
        lx = lerp(-0.58, -0.46, Math.sin(placeT * Math.PI * 0.85));
        ly = lerp(-0.36, -0.14, placeT);
        lPoseA = "pinch";
        lPoseB = "press";
        lBlend = smoothstep(0.54, 0.65, p);
      } else {
        // Align left CTA button
        lx = lerp(-0.46, -0.38, ctaT);
        ly = lerp(-0.14, -0.44, ctaT);
        lPoseA = "openHold";
        lPoseB = "press";
        lBlend = smoothstep(0.76, 0.86, p);
      }

      // Right hand trajectory
      let rx = 0.56;
      let ry = 0.22;
      let rPoseA: HandPoseName = "typing";
      let rPoseB: HandPoseName = "typing";
      let rBlend = 0;

      if (p < 0.38) {
        // Hover & type intro statement across left-center area from right side
        rx = lerp(0.26, 0.48, drawT);
        ry = lerp(0.16, 0.04, drawT) + Math.sin(p * 42) * 0.015;
        rPoseA = "typing";
        rPoseB = "typing";
      } else if (p < 0.68) {
        // Pick up portrait from right edge & place onto right pedestal
        rx = lerp(0.74, 0.48, smoothstep(0.36, 0.56, p));
        ry = lerp(0.34, 0.08, smoothstep(0.36, 0.58, p));
        rPoseA = "pinch";
        rPoseB = "openHold";
        rBlend = smoothstep(0.56, 0.66, p);
      } else {
        // Align secondary CTA & discipline tags
        rx = lerp(0.48, 0.32, ctaT);
        ry = lerp(0.08, -0.4, ctaT);
        rPoseA = "pointing";
        rPoseB = "press";
        rBlend = smoothstep(0.76, 0.86, p);
      }

      return mixOffscreen(
        {
          presence: env,
          left: {
            ndcX: lx,
            ndcY: ly,
            z: 0.05,
            fingerDir: [0.9, -0.18, -0.35],
            dorsalDir: [0.18, 0.42, 0.89],
            poseA: lPoseA,
            poseB: lPoseB,
            poseBlend: lBlend,
            typingPhase: p * 10,
          },
          right: {
            ndcX: rx,
            ndcY: ry,
            z: 0.08,
            fingerDir: [-0.9, -0.22, -0.35],
            dorsalDir: [-0.18, 0.42, 0.89],
            poseA: rPoseA,
            poseB: rPoseB,
            poseBlend: rBlend,
            typingPhase: p * 14,
          },
        },
        env
      );
    }

    case "about": {
      // Phase 1 (0.08-0.36): Left carries section heading; Right types narrative
      // Phase 2 (0.36-0.66): Right places studio workspace photo; Left arranges capability cards
      // Phase 3 (0.66-0.88): Both place experience & engineering credential cards
      const t1 = smoothstep(0.08, 0.36, p);
      const t2 = smoothstep(0.36, 0.66, p);
      const t3 = smoothstep(0.66, 0.88, p);

      const lx =
        p < 0.36
          ? lerp(-0.9, -0.62, t1)
          : p < 0.66
            ? lerp(-0.62, -0.5, t2)
            : lerp(-0.5, -0.66, t3);
      const ly =
        p < 0.36
          ? lerp(0.52, 0.46, t1)
          : p < 0.66
            ? lerp(0.46, -0.1, t2)
            : lerp(-0.1, -0.48, t3);

      const rx =
        p < 0.36
          ? lerp(0.62, 0.36, t1)
          : p < 0.66
            ? lerp(0.92, 0.54, t2)
            : lerp(0.54, 0.64, t3);
      const ry =
        p < 0.36
          ? lerp(0.38, 0.14, t1) + Math.sin(p * 38) * 0.015
          : p < 0.66
            ? lerp(0.34, 0.12, t2)
            : lerp(0.12, -0.44, t3);

      return mixOffscreen(
        {
          presence: env,
          left: {
            ndcX: lx,
            ndcY: ly,
            z: 0.04,
            fingerDir: [0.92, -0.15, -0.32],
            dorsalDir: [0.16, 0.45, 0.88],
            poseA: p < 0.36 ? "pinch" : p < 0.66 ? "openHold" : "pointing",
            poseB: "press",
            poseBlend: smoothstep(0.55, 0.82, p) * 0.6,
            typingPhase: p * 12,
          },
          right: {
            ndcX: rx,
            ndcY: ry,
            z: 0.06,
            fingerDir: [-0.92, -0.2, -0.32],
            dorsalDir: [-0.16, 0.45, 0.88],
            poseA: p < 0.36 ? "typing" : "pinch",
            poseB: p < 0.66 ? "openHold" : "press",
            poseBlend: smoothstep(0.36, 0.72, p),
            typingPhase: p * 16,
          },
        },
        env
      );
    }

    case "skills": {
      // Rhythmic sweep across the 11 skill cards (4 columns x 3 rows):
      // Left hand picks/holds each card slot, Right hand draws border & places it
      const sweep = smoothstep(0.08, 0.86, p);
      const row = Math.floor(sweep * 2.99);
      const rowFrac = (sweep * 3) % 1;
      const colX = lerp(-0.58, 0.58, row % 2 === 0 ? rowFrac : 1 - rowFrac);
      const rowY = lerp(0.42, -0.38, row / 2);

      return mixOffscreen(
        {
          presence: env,
          left: {
            ndcX: Math.min(-0.18, colX - 0.24),
            ndcY: rowY + Math.sin(sweep * Math.PI * 11) * 0.04,
            z: 0.06,
            fingerDir: [0.88, -0.24, -0.35],
            dorsalDir: [0.15, 0.44, 0.88],
            poseA: "pinch",
            poseB: "openHold",
            poseBlend: 0.5 + 0.5 * Math.sin(sweep * Math.PI * 11),
            typingPhase: p * 10,
          },
          right: {
            ndcX: Math.max(0.18, colX + 0.24),
            ndcY: rowY - Math.sin(sweep * Math.PI * 11) * 0.04,
            z: 0.08,
            fingerDir: [-0.88, -0.24, -0.35],
            dorsalDir: [-0.15, 0.44, 0.88],
            poseA: "pointing",
            poseB: "press",
            poseBlend: 0.5 + 0.5 * Math.cos(sweep * Math.PI * 11),
            typingPhase: p * 12,
          },
        },
        env
      );
    }

    case "projects": {
      // As the visitor scrolls through the 10 varied project showcase cards,
      // hands enter along left/right showcase frames: setting screenshots,
      // tracing borders around frames, and placing tech badges & buttons
      const cycle = (p * 5) % 1;
      const wave = Math.sin(p * Math.PI * 6);
      const lx = lerp(-0.82, -0.44, 0.5 + 0.5 * Math.sin(cycle * Math.PI));
      const rx = lerp(0.82, 0.44, 0.5 + 0.5 * Math.cos(cycle * Math.PI));

      return mixOffscreen(
        {
          presence: env,
          left: {
            ndcX: lx,
            ndcY: wave * 0.28,
            z: 0.05,
            fingerDir: [0.94, -0.14, -0.3],
            dorsalDir: [0.18, 0.46, 0.87],
            poseA: cycle < 0.45 ? "pinch" : "pointing",
            poseB: "openHold",
            poseBlend: cycle,
            typingPhase: p * 16,
          },
          right: {
            ndcX: rx,
            ndcY: -wave * 0.24,
            z: 0.07,
            fingerDir: [-0.94, -0.14, -0.3],
            dorsalDir: [-0.18, 0.46, 0.87],
            poseA: cycle < 0.5 ? "openHold" : "typing",
            poseB: "press",
            poseBlend: 1 - cycle,
            typingPhase: p * 18,
          },
        },
        env
      );
    }

    case "experience": {
      // Left hand traces the vertical timeline spine downward;
      // Right hand places TS Ventures & 4XCode role cards and writes details
      const spineT = smoothstep(0.1, 0.86, p);
      return mixOffscreen(
        {
          presence: env,
          left: {
            ndcX: lerp(-0.62, -0.48, Math.sin(spineT * Math.PI)),
            ndcY: lerp(0.46, -0.44, spineT),
            z: 0.06,
            fingerDir: [0.85, -0.32, -0.35],
            dorsalDir: [0.2, 0.42, 0.88],
            poseA: "pointing",
            poseB: "press",
            poseBlend: (spineT * 2) % 1,
            typingPhase: p * 8,
          },
          right: {
            ndcX: lerp(0.76, 0.42, Math.sin(spineT * Math.PI * 0.9)),
            ndcY: lerp(0.36, -0.38, spineT),
            z: 0.08,
            fingerDir: [-0.9, -0.2, -0.32],
            dorsalDir: [-0.2, 0.44, 0.87],
            poseA: spineT < 0.4 ? "pinch" : "typing",
            poseB: "openHold",
            poseBlend: smoothstep(0.45, 0.8, spineT),
            typingPhase: p * 14,
          },
        },
        env
      );
    }

    case "contact": {
      // Phase 1: Left places social & email cards; Right writes Contact heading
      // Phase 2: Both frame the interactive contact form & snap the final CTA button
      const t1 = smoothstep(0.08, 0.45, p);
      const t2 = smoothstep(0.45, 0.86, p);

      return mixOffscreen(
        {
          presence: env,
          left: {
            ndcX: p < 0.45 ? lerp(-0.84, -0.54, t1) : lerp(-0.54, -0.38, t2),
            ndcY: p < 0.45 ? lerp(0.38, 0.08, t1) : lerp(0.08, -0.32, t2),
            z: 0.05,
            fingerDir: [0.92, -0.18, -0.32],
            dorsalDir: [0.18, 0.45, 0.87],
            poseA: p < 0.45 ? "pinch" : "pointing",
            poseB: "press",
            poseBlend: t2,
            typingPhase: p * 10,
          },
          right: {
            ndcX: p < 0.45 ? lerp(0.72, 0.44, t1) : lerp(0.44, 0.56, t2),
            ndcY: p < 0.45 ? lerp(0.44, 0.22, t1) : lerp(0.22, -0.36, t2),
            z: 0.08,
            fingerDir: [-0.92, -0.2, -0.32],
            dorsalDir: [-0.18, 0.45, 0.87],
            poseA: p < 0.45 ? "typing" : "openHold",
            poseB: "press",
            poseBlend: smoothstep(0.6, 0.84, p),
            typingPhase: p * 14,
          },
        },
        env
      );
    }
  }
}
