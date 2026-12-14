"use client";

import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SkeletonUtils } from "three-stdlib";
import {
  applyAnatomicalVertexColors,
  createHumanSkinMaterial,
  createSeamlessArmSleeve,
} from "@/lib/handSkinMaterial";
import {
  applyHandPoseFK,
  blendFingerAngles,
  computeHandBasisQuaternion,
  type RestJointTransform,
} from "@/lib/handKinematics";
import { handChoreography } from "@/lib/handChoreography";

interface RiggedHandProps {
  side: "left" | "right";
}

const MODEL_PATHS = {
  left: "/models/left-hand.glb",
  right: "/models/right-hand.glb",
} as const;

export function RiggedHand({ side }: RiggedHandProps) {
  const gltf = useGLTF(MODEL_PATHS[side]);
  const rootRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const animState = useRef({
    x: side === "left" ? -3.2 : 3.2,
    y: -0.1,
    z: 0,
    idleFactor: 0,
    poseQuat: new THREE.Quaternion(),
    targetQuat: new THREE.Quaternion(),
    fingerDir: new THREE.Vector3(),
    dorsalDir: new THREE.Vector3(),
  });

  const { clonedScene, boneMap, restPoseMap } = useMemo(() => {
    const clone = SkeletonUtils.clone(gltf.scene);
    const bones = new Map<string, THREE.Object3D>();
    const rest = new Map<string, RestJointTransform>();
    const skinMaterial = createHumanSkinMaterial();
    let armatureObj: THREE.Object3D | null = null;

    clone.traverse((obj) => {
      if (obj.name) {
        bones.set(obj.name, obj);
        rest.set(obj.name, {
          position: obj.position.clone(),
          quaternion: obj.quaternion.clone(),
        });
        if (obj.name === "Armature") {
          armatureObj = obj;
        }
      }

      if ((obj as THREE.SkinnedMesh).isSkinnedMesh) {
        const skinned = obj as THREE.SkinnedMesh;
        skinned.frustumCulled = false;
        skinned.castShadow = true;
        skinned.receiveShadow = true;

        const jointNames = skinned.skeleton
          ? skinned.skeleton.bones.map((b) => b.name)
          : [];
        const geom = skinned.geometry.clone();
        geom.computeVertexNormals();
        applyAnatomicalVertexColors(geom, jointNames, side);
        skinned.geometry = geom;
        skinned.material = skinMaterial;
      }
    });

    // Attach seamless forearm + shirt cuff + charcoal sleeve in Armature space
    const wristRest = rest.get("wrist");
    if (wristRest) {
      const sleeve = createSeamlessArmSleeve(side, wristRest.position);
      (armatureObj ?? clone).add(sleeve);
    }

    return { clonedScene: clone, boneMap: bones, restPoseMap: rest };
  }, [gltf.scene, side]);

  useEffect(() => {
    return () => {
      clonedScene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
    };
  }, [clonedScene]);

  useFrame((_, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const dt = Math.min(0.05, delta);
    const state = animState.current;

    const dualTargets = handChoreography.getActiveChoreography();
    const target = side === "left" ? dualTargets.left : dualTargets.right;

    // Auto-retreat gently off-screen when visitor stops scrolling for > 1.15s
    const msSinceScroll = performance.now() - handChoreography.lastScrollAt;
    const isScrollIdle =
      handChoreography.lastScrollAt === 0 || msSinceScroll > 1150;
    const targetIdle = isScrollIdle || dualTargets.presence < 0.02 ? 1 : 0;
    const idleLerpRate = isScrollIdle ? 2.6 : 8.5;
    state.idleFactor = THREE.MathUtils.lerp(
      state.idleFactor,
      targetIdle,
      1 - Math.exp(-idleLerpRate * dt)
    );

    // Responsive scale & world bounds across mobile, tablet, and desktop
    const isNarrow = viewport.width < 0.85;
    const handScale = isNarrow
      ? Math.max(0.68, viewport.width * 1.45)
      : Math.min(2.0, viewport.width * 1.12);
    root.scale.setScalar(handScale);

    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;
    const offscreenWorldX = (side === "left" ? -1 : 1) * (halfW + 0.65);

    // Bring hands inward on narrow mobile viewports so fingers craft visibly without occluding text
    const reachScale = isNarrow ? 0.54 : 1.0;
    const activeWorldX = target.ndcX * reachScale * halfW;
    const activeWorldY = target.ndcY * halfH;
    const finalX = THREE.MathUtils.lerp(activeWorldX, offscreenWorldX, state.idleFactor);
    const finalY = THREE.MathUtils.lerp(activeWorldY, -halfH * 0.1, state.idleFactor);

    const moveSmooth = 1 - Math.exp(-11.5 * dt);
    state.x = THREE.MathUtils.lerp(state.x, finalX, moveSmooth);
    state.y = THREE.MathUtils.lerp(state.y, finalY, moveSmooth);
    state.z = THREE.MathUtils.lerp(state.z, target.z, moveSmooth);

    const isHiddenOffscreen = Math.abs(state.x) > halfW + 0.52;
    root.visible = !isHiddenOffscreen;
    root.position.set(state.x, state.y, state.z);
    if (isHiddenOffscreen) return;

    state.fingerDir.set(...target.fingerDir);
    state.dorsalDir.set(...target.dorsalDir);
    computeHandBasisQuaternion(side, state.fingerDir, state.dorsalDir, state.targetQuat);
    state.poseQuat.slerp(state.targetQuat, 1 - Math.exp(-9.5 * dt));
    root.quaternion.copy(state.poseQuat);

    const angles = blendFingerAngles(
      target.poseA,
      target.poseB,
      target.poseBlend,
      target.typingPhase
    );
    applyHandPoseFK(boneMap, restPoseMap, angles, side);
  });

  return (
    <group ref={rootRef} visible={false}>
      <primitive object={clonedScene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATHS.left);
useGLTF.preload(MODEL_PATHS.right);
