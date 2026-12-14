import * as THREE from "three";

export type HandPoseName =
  | "relaxed"
  | "pointing"
  | "typing"
  | "pinch"
  | "openHold"
  | "press";

export interface FingerJointAngles {
  /** [metacarpalCurl, proximalCurl, intermediateCurl, distalCurl] in radians */
  thumb: [number, number, number];
  index: [number, number, number, number];
  middle: [number, number, number, number];
  ring: [number, number, number, number];
  pinky: [number, number, number, number];
  /** Lateral finger spread around dorsal axis */
  splay: [number, number, number, number, number]; // thumb, index, middle, ring, pinky
  /** Thumb opposition inward toward palm */
  thumbOppose: number;
}

const POSE_LIBRARY: Record<HandPoseName, FingerJointAngles> = {
  relaxed: {
    thumb: [0.16, 0.22, 0.18],
    index: [0.02, 0.28, 0.24, 0.14],
    middle: [0.02, 0.34, 0.28, 0.16],
    ring: [0.03, 0.4, 0.32, 0.18],
    pinky: [0.04, 0.46, 0.36, 0.2],
    splay: [0.12, 0.04, 0.0, -0.04, -0.09],
    thumbOppose: 0.25,
  },
  pointing: {
    thumb: [0.22, 0.44, 0.35],
    index: [0.0, 0.06, 0.08, 0.05], // Cleanly extended index finger for drawing/pointing
    middle: [0.06, 0.92, 0.98, 0.58],
    ring: [0.08, 1.02, 1.06, 0.62],
    pinky: [0.1, 1.08, 1.1, 0.65],
    splay: [0.08, 0.02, 0.0, -0.02, -0.05],
    thumbOppose: 0.52,
  },
  typing: {
    thumb: [0.18, 0.24, 0.2],
    index: [0.02, 0.42, 0.48, 0.28],
    middle: [0.02, 0.38, 0.44, 0.25],
    ring: [0.04, 0.46, 0.5, 0.28],
    pinky: [0.06, 0.52, 0.54, 0.3],
    splay: [0.16, 0.07, 0.02, -0.03, -0.08],
    thumbOppose: 0.32,
  },
  pinch: {
    thumb: [0.28, 0.42, 0.48],
    index: [0.04, 0.56, 0.68, 0.45],
    middle: [0.04, 0.58, 0.66, 0.4],
    ring: [0.06, 0.85, 0.9, 0.5],
    pinky: [0.08, 0.94, 0.95, 0.55],
    splay: [0.04, -0.02, 0.0, -0.04, -0.08],
    thumbOppose: 0.72,
  },
  openHold: {
    thumb: [0.1, 0.14, 0.12],
    index: [0.0, 0.16, 0.16, 0.1],
    middle: [0.0, 0.18, 0.18, 0.1],
    ring: [0.02, 0.22, 0.2, 0.12],
    pinky: [0.02, 0.26, 0.24, 0.14],
    splay: [0.22, 0.09, 0.02, -0.05, -0.12],
    thumbOppose: 0.18,
  },
  press: {
    thumb: [0.12, 0.18, 0.15],
    index: [0.0, 0.12, 0.14, 0.08],
    middle: [0.0, 0.14, 0.16, 0.08],
    ring: [0.02, 0.2, 0.2, 0.1],
    pinky: [0.03, 0.25, 0.24, 0.12],
    splay: [0.15, 0.04, 0.0, -0.03, -0.07],
    thumbOppose: 0.22,
  },
};

export interface RestJointTransform {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
}

const FINGER_CHAINS: {
  key: "thumb" | "index" | "middle" | "ring" | "pinky";
  joints: string[];
}[] = [
  {
    key: "thumb",
    joints: [
      "thumb-metacarpal",
      "thumb-phalanx-proximal",
      "thumb-phalanx-distal",
      "thumb-tip",
    ],
  },
  {
    key: "index",
    joints: [
      "index-finger-metacarpal",
      "index-finger-phalanx-proximal",
      "index-finger-phalanx-intermediate",
      "index-finger-phalanx-distal",
      "index-finger-tip",
    ],
  },
  {
    key: "middle",
    joints: [
      "middle-finger-metacarpal",
      "middle-finger-phalanx-proximal",
      "middle-finger-phalanx-intermediate",
      "middle-finger-phalanx-distal",
      "middle-finger-tip",
    ],
  },
  {
    key: "ring",
    joints: [
      "ring-finger-metacarpal",
      "ring-finger-phalanx-proximal",
      "ring-finger-phalanx-intermediate",
      "ring-finger-phalanx-distal",
      "ring-finger-tip",
    ],
  },
  {
    key: "pinky",
    joints: [
      "pinky-finger-metacarpal",
      "pinky-finger-phalanx-proximal",
      "pinky-finger-phalanx-intermediate",
      "pinky-finger-phalanx-distal",
      "pinky-finger-tip",
    ],
  },
];

function lerpTuple<T extends number[]>(a: T, b: T, t: number): T {
  return a.map((v, i) => v + (b[i] - v) * t) as T;
}

export function blendFingerAngles(
  poseA: HandPoseName,
  poseB: HandPoseName,
  blend: number,
  typingPhase = 0
): FingerJointAngles {
  const a = POSE_LIBRARY[poseA];
  const b = POSE_LIBRARY[poseB];
  const t = Math.max(0, Math.min(1, blend));

  const out: FingerJointAngles = {
    thumb: lerpTuple(a.thumb, b.thumb, t),
    index: lerpTuple(a.index, b.index, t),
    middle: lerpTuple(a.middle, b.middle, t),
    ring: lerpTuple(a.ring, b.ring, t),
    pinky: lerpTuple(a.pinky, b.pinky, t),
    splay: lerpTuple(a.splay, b.splay, t),
    thumbOppose: a.thumbOppose + (b.thumbOppose - a.thumbOppose) * t,
  };

  // Add subtle rhythmic alternating finger keystroke motion when typing
  const typingWeight =
    (poseA === "typing" ? 1 - t : 0) + (poseB === "typing" ? t : 0);
  if (typingWeight > 0.01) {
    const tap = (offset: number) =>
      Math.max(0, Math.sin(typingPhase * 14 + offset)) * 0.28 * typingWeight;
    out.index[1] += tap(0.0);
    out.index[2] += tap(0.0) * 0.7;
    out.middle[1] += tap(1.7);
    out.middle[2] += tap(1.7) * 0.7;
    out.ring[1] += tap(3.3);
    out.ring[2] += tap(3.3) * 0.7;
    out.pinky[1] += tap(4.9);
    out.thumb[1] += tap(2.4) * 0.45;
  }

  return out;
}

// Reusable math scratch objects (zero allocations in 60fps loop)
const _xAxis = new THREE.Vector3(1, 0, 0);
const _yAxis = new THREE.Vector3(0, 1, 0);
const _zAxis = new THREE.Vector3(0, 0, 1);
const _localDelta = new THREE.Quaternion();
const _splayQ = new THREE.Quaternion();
const _opposeQ = new THREE.Quaternion();
const _parentWorldPos = new THREE.Vector3();
const _parentWorldQuat = new THREE.Quaternion();
const _relOffset = new THREE.Vector3();
const _relQuat = new THREE.Quaternion();
const _invParentRestQuat = new THREE.Quaternion();
const _childWorldPos = new THREE.Vector3();
const _childWorldQuat = new THREE.Quaternion();

/**
 * Applies smooth hierarchical Forward Kinematics (FK) across the flat 25-joint
 * WebXR generic-hand armature so fingers curl, splay, pinch, and tap around
 * their true anatomical knuckle pivots without stretching.
 */
export function applyHandPoseFK(
  bones: Map<string, THREE.Object3D>,
  restPose: Map<string, RestJointTransform>,
  angles: FingerJointAngles,
  side: "left" | "right"
): void {
  const wristBone = bones.get("wrist");
  const wristRest = restPose.get("wrist");
  if (wristBone && wristRest) {
    wristBone.position.copy(wristRest.position);
    wristBone.quaternion.copy(wristRest.quaternion);
  }

  const splaySign = side === "left" ? 1 : -1;

  FINGER_CHAINS.forEach((chain, chainIdx) => {
    const chainAngles =
      chain.key === "thumb"
        ? angles.thumb
        : chain.key === "index"
          ? angles.index
          : chain.key === "middle"
            ? angles.middle
            : chain.key === "ring"
              ? angles.ring
              : angles.pinky;

    const splayVal = angles.splay[chainIdx] * splaySign;

    // Seed parent world state from wrist (or root rest if wrist absent)
    if (wristRest) {
      _parentWorldPos.copy(wristRest.position);
      _parentWorldQuat.copy(wristRest.quaternion);
    }

    let prevRest: RestJointTransform | undefined = wristRest;

    for (let j = 0; j < chain.joints.length; j++) {
      const jointName = chain.joints[j];
      const bone = bones.get(jointName);
      const rest = restPose.get(jointName);
      if (!bone || !rest) continue;

      if (j === 0) {
        // Metacarpal relative to wrist
        if (prevRest) {
          _invParentRestQuat.copy(prevRest.quaternion).invert();
          _relOffset
            .copy(rest.position)
            .sub(prevRest.position)
            .applyQuaternion(_invParentRestQuat);
          _relQuat.copy(_invParentRestQuat).multiply(rest.quaternion);

          _childWorldPos
            .copy(_relOffset)
            .applyQuaternion(_parentWorldQuat)
            .add(_parentWorldPos);
          _childWorldQuat.copy(_parentWorldQuat).multiply(_relQuat);
        } else {
          _childWorldPos.copy(rest.position);
          _childWorldQuat.copy(rest.quaternion);
        }
      } else if (prevRest) {
        // Relative offset from previous joint in rest space
        _invParentRestQuat.copy(prevRest.quaternion).invert();
        _relOffset
          .copy(rest.position)
          .sub(prevRest.position)
          .applyQuaternion(_invParentRestQuat);
        _relQuat.copy(_invParentRestQuat).multiply(rest.quaternion);

        _childWorldPos
          .copy(_relOffset)
          .applyQuaternion(_parentWorldQuat)
          .add(_parentWorldPos);
        _childWorldQuat.copy(_parentWorldQuat).multiply(_relQuat);
      }

      // Apply local joint curl (negative X rotates -Z finger bone toward -Y palm)
      const curlAngle = j < chainAngles.length ? -chainAngles[j] : 0;
      if (curlAngle !== 0) {
        _localDelta.setFromAxisAngle(_xAxis, curlAngle);
        _childWorldQuat.multiply(_localDelta);
      }

      // Apply knuckle splay on proximal joint (or thumb metacarpal)
      if ((chain.key === "thumb" && j === 0) || (chain.key !== "thumb" && j === 1)) {
        if (splayVal !== 0) {
          _splayQ.setFromAxisAngle(_yAxis, splayVal);
          _childWorldQuat.multiply(_splayQ);
        }
      }

      // Apply thumb opposition around local Z on thumb metacarpal
      if (chain.key === "thumb" && j === 0 && angles.thumbOppose !== 0) {
        const oppSign = side === "left" ? 1 : -1;
        _opposeQ.setFromAxisAngle(_zAxis, angles.thumbOppose * oppSign * 0.45);
        _childWorldQuat.multiply(_opposeQ);
      }

      bone.position.copy(_childWorldPos);
      bone.quaternion.copy(_childWorldQuat);

      _parentWorldPos.copy(_childWorldPos);
      _parentWorldQuat.copy(_childWorldQuat);
      prevRest = rest;
    }
  });
}

/**
 * Computes an Armature orientation quaternion from anatomical basis directions:
 * - fingerDir: direction fingertips point in world space (e.g. +X for left hand reaching right)
 * - dorsalDir: direction back-of-hand (knuckles/nails) faces (e.g. +Z toward camera)
 */
const _palm = new THREE.Vector3();
const _wrist = new THREE.Vector3();
const _pinky = new THREE.Vector3();
const _basisMat = new THREE.Matrix4();

export function computeHandBasisQuaternion(
  side: "left" | "right",
  fingerDir: THREE.Vector3,
  dorsalDir: THREE.Vector3,
  target: THREE.Quaternion
): THREE.Quaternion {
  _wrist.copy(fingerDir).normalize().negate(); // rest +Y
  if (side === "left") {
    // Left rest: +X is palm (-dorsal), +Y is wrist, +Z is pinky
    _palm.copy(dorsalDir).normalize().negate();
    _pinky.crossVectors(_palm, _wrist).normalize();
    _palm.crossVectors(_wrist, _pinky).normalize();
    _basisMat.makeBasis(_palm, _wrist, _pinky);
  } else {
    // Right rest: +X is dorsal (+dorsal), +Y is wrist, +Z is pinky
    _palm.copy(dorsalDir).normalize();
    _pinky.crossVectors(_palm, _wrist).normalize();
    _palm.crossVectors(_wrist, _pinky).normalize();
    _basisMat.makeBasis(_palm, _wrist, _pinky);
  }
  return target.setFromRotationMatrix(_basisMat);
}
