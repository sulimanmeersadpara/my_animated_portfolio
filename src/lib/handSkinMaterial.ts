import * as THREE from "three";

interface SkinTextureSet {
  albedoMap: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

let cachedSkinTextures: SkinTextureSet | null = null;

function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < 4; i++) {
    val += amp * smoothNoise(x * freq, y * freq);
    freq *= 2.07;
    amp *= 0.5;
  }
  return val;
}

/**
 * Generates realistic 512x512 procedural human skin albedo, micro-pore normal,
 * and matte-satin dermal roughness maps once and caches them for both hands.
 */
export function getHumanSkinTextures(): SkinTextureSet {
  if (cachedSkinTextures) return cachedSkinTextures;

  const size = 512;

  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext("2d")!;
  const aImg = aCtx.createImageData(size, size);

  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = size;
  normalCanvas.height = size;
  const nCtx = normalCanvas.getContext("2d")!;
  const nImg = nCtx.createImageData(size, size);

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d")!;
  const rImg = rCtx.createImageData(size, size);

  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = y * size + x;
      const u = x / size;
      const v = y / size;

      const macro = fbm(u * 10.5, v * 10.5);
      const meso = fbm(u * 34.0 + 4.1, v * 34.0 + 7.3);
      const pore = hash2D(x * 1.13, y * 1.37);
      const fineLine =
        Math.sin(u * 155 + macro * 5.2) * Math.cos(v * 115 + meso * 3.8);

      const height = macro * 0.4 + meso * 0.34 + pore * 0.16 + fineLine * 0.1;
      heights[idx] = height;

      // Natural warm medium-light skin tone with realistic melanin/capillary micro-variation
      const warmth = macro - 0.5;
      const microTone = (meso - 0.5) * 16 + (pore - 0.5) * 6;
      const r = Math.min(255, Math.max(0, 210 + warmth * 20 + microTone));
      const g = Math.min(255, Math.max(0, 156 + warmth * 13 + microTone * 0.85));
      const b = Math.min(255, Math.max(0, 128 + warmth * 9 + microTone * 0.7));

      const p = idx * 4;
      aImg.data[p] = r;
      aImg.data[p + 1] = g;
      aImg.data[p + 2] = b;
      aImg.data[p + 3] = 255;

      // Natural dermal roughness (0.64 - 0.82) avoids plastic glare
      const roughVal = Math.min(
        235,
        Math.max(155, 184 + (0.5 - pore) * 28 + (macro - 0.5) * 24)
      );
      rImg.data[p] = roughVal;
      rImg.data[p + 1] = roughVal;
      rImg.data[p + 2] = roughVal;
      rImg.data[p + 3] = 255;
    }
  }

  const strength = 3.8;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const ym = (y - 1 + size) % size;
      const yp = (y + 1) % size;

      const dx = (heights[y * size + xp] - heights[y * size + xm]) * strength;
      const dy = (heights[yp * size + x] - heights[ym * size + x]) * strength;

      const nx = -dx;
      const ny = -dy;
      const nz = 1.0;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);

      const p = (y * size + x) * 4;
      nImg.data[p] = Math.round((nx * invLen * 0.5 + 0.5) * 255);
      nImg.data[p + 1] = Math.round((ny * invLen * 0.5 + 0.5) * 255);
      nImg.data[p + 2] = Math.round((nz * invLen * 0.5 + 0.5) * 255);
      nImg.data[p + 3] = 255;
    }
  }

  aCtx.putImageData(aImg, 0, 0);
  nCtx.putImageData(nImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.wrapS = THREE.RepeatWrapping;
  albedoMap.wrapT = THREE.RepeatWrapping;
  albedoMap.repeat.set(2.5, 2.5);

  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(3.5, 3.5);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3.5, 3.5);

  cachedSkinTextures = { albedoMap, normalMap, roughnessMap };
  return cachedSkinTextures;
}

/**
 * Adds anatomical vertex color variation onto the skinned hand mesh:
 * - Warm rose undertones on palm, finger pads, and knuckles
 * - Visible keratin nail beds + subtle ivory tips on dorsal distal phalanges
 * - Natural shadow depth across inter-finger webs and wrist transition
 */
export function applyAnatomicalVertexColors(
  geometry: THREE.BufferGeometry,
  jointNames: string[],
  side: "left" | "right"
): void {
  const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
  const normAttr = geometry.getAttribute("normal") as THREE.BufferAttribute;
  const skinIndexAttr = geometry.getAttribute("skinIndex") as
    | THREE.BufferAttribute
    | undefined;
  const skinWeightAttr = geometry.getAttribute("skinWeight") as
    | THREE.BufferAttribute
    | undefined;

  if (!posAttr || !normAttr) return;

  const count = posAttr.count;
  const colors = new Float32Array(count * 3);
  const dorsalSign = side === "left" ? -1 : 1;

  for (let i = 0; i < count; i++) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    const nx = normAttr.getX(i);
    const ny = normAttr.getY(i);
    const nz = normAttr.getZ(i);

    let r = 0.97;
    let g = 0.92;
    let b = 0.89;

    let dominantJoint = "";
    if (skinIndexAttr && skinWeightAttr) {
      const j0 = skinIndexAttr.getX(i);
      const w0 = skinWeightAttr.getX(i);
      if (w0 > 0.35 && jointNames[j0]) {
        dominantJoint = jointNames[j0];
      }
    }

    const dorsalFacing = nx * dorsalSign; // > 0 back of hand, < 0 palm

    if (dorsalFacing < -0.2) {
      // Palm / finger pads: warmer capillary pink-peach
      const palmStrength = Math.min(1, (-dorsalFacing - 0.2) * 1.25);
      r = 1.01;
      g = 0.89 - palmStrength * 0.06;
      b = 0.85 - palmStrength * 0.07;
    } else if (dorsalFacing > 0.3) {
      // Dorsal skin: subtle natural tan depth
      r = 0.96;
      g = 0.91;
      b = 0.87;
    }

    // Knuckle blush & crease contrast on proximal / intermediate dorsal joints
    if (
      (dominantJoint.includes("phalanx-proximal") ||
        dominantJoint.includes("phalanx-intermediate")) &&
      dorsalFacing > 0.42
    ) {
      r = 1.0;
      g -= 0.06;
      b -= 0.065;
    }

    // Distinct anatomical fingernail beds on dorsal distal & tip phalanges
    const isDistalOrTip =
      dominantJoint.includes("phalanx-distal") || dominantJoint.includes("-tip");
    if (isDistalOrTip) {
      const isThumb = dominantJoint.includes("thumb");
      const nailFacing = isThumb
        ? ny * 0.65 - nz * 0.65 + dorsalFacing * 0.35
        : dorsalFacing;

      if (nailFacing > 0.48 && py < -0.022) {
        const nailBlend = Math.min(1, (nailFacing - 0.48) * 3.0);
        const isFreeTip = dominantJoint.includes("-tip") && ny < -0.15;
        const nailR = isFreeTip ? 1.08 : 1.04;
        const nailG = isFreeTip ? 1.04 : 0.94;
        const nailB = isFreeTip ? 1.0 : 0.91;
        r = r * (1 - nailBlend) + nailR * nailBlend;
        g = g * (1 - nailBlend) + nailG * nailBlend;
        b = b * (1 - nailBlend) + nailB * nailBlend;
      }
    }

    // Natural wrist crease transition
    if (py > 0.05) {
      const wristFade = Math.min(0.16, (py - 0.05) * 4.5);
      r -= wristFade * 0.4;
      g -= wristFade * 0.42;
      b -= wristFade * 0.42;
    }

    // Subtle palm hollow depth
    if (Math.abs(px) < 0.015 && py > -0.03 && py < 0.035 && dorsalFacing < 0) {
      r *= 0.93;
      g *= 0.9;
      b *= 0.89;
    }

    colors[i * 3] = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
}

export function createHumanSkinMaterial(): THREE.MeshPhysicalMaterial {
  const { albedoMap, normalMap, roughnessMap } = getHumanSkinTextures();

  return new THREE.MeshPhysicalMaterial({
    map: albedoMap,
    normalMap,
    normalScale: new THREE.Vector2(0.46, 0.46),
    roughnessMap,
    roughness: 0.74,
    metalness: 0.0,
    vertexColors: true,
    sheen: 0.36,
    sheenRoughness: 0.68,
    sheenColor: new THREE.Color("#eaa68c"),
    clearcoat: 0.03,
    clearcoatRoughness: 0.65,
    ior: 1.38,
    emissive: new THREE.Color("#45180c"),
    emissiveIntensity: 0.16,
    envMapIntensity: 0.48,
  });
}

/**
 * Builds a seamless forearm + tailored dress cuff + dark charcoal blazer sleeve
 * positioned directly in Armature space anchored cleanly over the wrist joint
 * (where wrist sits around y=+0.056 and the arm extends straight along +Y).
 */
export function createSeamlessArmSleeve(
  side: "left" | "right",
  wristPos: THREE.Vector3
): THREE.Group {
  const group = new THREE.Group();
  const { albedoMap, normalMap, roughnessMap } = getHumanSkinTextures();

  // Overlap cleanly into the wrist opening; match skin tone + place crisp shirt cuff right at wrist
  const baseX = wristPos.x + (side === "left" ? -0.002 : 0.002);
  const baseY = wristPos.y;
  const baseZ = wristPos.z;

  // Tapered organic wrist-to-forearm bridge matched to wrist vertex skin tone
  const forearmGeo = new THREE.CylinderGeometry(0.025, 0.0215, 0.045, 28);
  forearmGeo.scale(0.82, 1, 1.15);
  const forearmMat = new THREE.MeshPhysicalMaterial({
    map: albedoMap,
    normalMap,
    normalScale: new THREE.Vector2(0.46, 0.46),
    roughnessMap,
    color: new THREE.Color("#f0d3c3"),
    roughness: 0.74,
    sheen: 0.36,
    sheenRoughness: 0.68,
    sheenColor: new THREE.Color("#eaa68c"),
    emissive: new THREE.Color("#45180c"),
    emissiveIntensity: 0.16,
    envMapIntensity: 0.48,
  });
  const forearmMesh = new THREE.Mesh(forearmGeo, forearmMat);
  forearmMesh.position.set(baseX, baseY + 0.004, baseZ);
  forearmMesh.castShadow = true;
  forearmMesh.receiveShadow = true;
  group.add(forearmMesh);

  // Crisp tailored dress-shirt cuff seated naturally at the wrist bone
  const shirtGeo = new THREE.CylinderGeometry(0.03, 0.0265, 0.028, 28);
  shirtGeo.scale(0.84, 1, 1.18);
  const shirtMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#d5cfc4"),
    roughness: 0.85,
    metalness: 0.02,
  });
  const shirtMesh = new THREE.Mesh(shirtGeo, shirtMat);
  shirtMesh.position.set(baseX, baseY + 0.028, baseZ);
  group.add(shirtMesh);

  // Tailored matte charcoal architectural blazer sleeve extending smoothly off-screen
  const sleeveGeo = new THREE.CylinderGeometry(0.044, 0.033, 0.48, 28);
  sleeveGeo.scale(0.88, 1, 1.2);
  const sleeveMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#16181f"),
    roughness: 0.9,
    metalness: 0.04,
  });
  const sleeveMesh = new THREE.Mesh(sleeveGeo, sleeveMat);
  sleeveMesh.position.set(baseX, baseY + 0.27, baseZ);
  sleeveMesh.castShadow = true;
  group.add(sleeveMesh);

  return group;
}
