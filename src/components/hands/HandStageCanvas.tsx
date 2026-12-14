"use client";

import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { RiggedHand } from "./RiggedHand";
import { handChoreography } from "@/lib/handChoreography";

/**
 * Full-viewport transparent WebGL overlay hosting the two realistic 3D human
 * hands. Stays pointer-events-none so visitors can always click buttons, links,
 * and forms directly while the hands craft & assemble sections around them.
 */
export function HandStageCanvas() {
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      const dir = currentY >= lastY ? 1 : -1;
      lastY = currentY;
      handChoreography.markScrollActivity(dir);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      <Canvas
        dpr={[1, 2]}
        shadows
        camera={{ position: [0, 0, 1.38], fov: 38, near: 0.1, far: 10 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
        style={{ background: "transparent", pointerEvents: "none" }}
      >
        {/* Studio 3-point lighting calibrated for natural matte-satin human skin */}
        <ambientLight intensity={0.48} color="#f8e3d4" />

        {/* Soft warm key light from upper-left studio softbox */}
        <directionalLight
          position={[-1.5, 2.0, 2.4]}
          intensity={1.55}
          color="#fff0e2"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0005}
        />

        {/* Subtle cool fill light from opposite side for natural contour */}
        <directionalLight
          position={[1.8, -0.7, 1.5]}
          intensity={0.62}
          color="#d5e2f7"
        />

        {/* Warm architectural back/rim light separating skin & cuffs from dark canvas */}
        <spotLight
          position={[0, 1.4, -1.6]}
          angle={0.75}
          penumbra={0.85}
          intensity={1.9}
          color="#e5caa0"
        />

        <Suspense fallback={null}>
          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#fff4e6"
              position={[-2, 2, 2]}
              scale={[3, 2, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={0.9}
              color="#cfe0ff"
              position={[2.5, -1, 1.5]}
              scale={[2.5, 2, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          <RiggedHand side="left" />
          <RiggedHand side="right" />
        </Suspense>
      </Canvas>
    </div>
  );
}
