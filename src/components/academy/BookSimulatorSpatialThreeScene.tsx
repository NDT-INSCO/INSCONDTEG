import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { Language } from '../../types';
import {
  BookSpatialArchetype,
  BookSpatialConfig,
  BookSpatialLiveContext,
} from '../../data/bookSimulatorsSpatialEngine';

export type SpatialCameraPreset = 'iso' | 'section' | 'top';
export type SpatialBackdropMode = 'camera' | 'pipe' | 'field' | 'studio3d';

export interface BookSimulatorSpatialThreeSceneProps {
  language: Language;
  config: BookSpatialConfig;
  timeProgress01: number;
  cutawayPct: number;
  cameraPreset: SpatialCameraPreset;
  backdropMode: SpatialBackdropMode;
  arScalePct: number;
  arRotationDeg: number;
  liveContext: BookSpatialLiveContext;
  onCanvasReady?: (canvas: HTMLCanvasElement | null) => void;
}

interface DynamicRigState {
  timeProgress01: number;
  cutawayPct: number;
  arScalePct: number;
  arRotationDeg: number;
  intensity01: number;
  angleDeg: number;
  backdropMode: SpatialBackdropMode;
}

interface BuiltBookRig {
  group: THREE.Group;
  update: (elapsed: number, s: DynamicRigState) => void;
}

function detectSoftwareWebGL(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
  } catch {
    return true;
  }
}

function disposeSceneTree(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => m.dispose());
    } else if (mat) {
      mat.dispose();
    }
  });
}

function createPulseWaveMaterial(primaryHex: string, secondaryHex: string): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0.5 },
      uIntensity: { value: 1.0 },
      uPrimary: { value: new THREE.Color(primaryHex) },
      uSecondary: { value: new THREE.Color(secondaryHex) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uProgress;
      uniform float uIntensity;
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        float axial = clamp(1.0 - vUv.y, 0.0, 1.0);
        float front = clamp(0.18 + uProgress * 0.92, 0.15, 1.0);
        float mask = 1.0 - smoothstep(front - 0.16, front + 0.05, axial);
        float stripes = pow(0.5 + 0.5 * cos((axial * 7.0 - uTime * 2.6) * 6.283185), 2.2);
        vec3 n = normalize(vNormal);
        vec3 v = normalize(vViewPos);
        float fresnel = pow(1.0 - abs(dot(n, v)), 1.3);
        vec3 col = mix(uSecondary, uPrimary, clamp(stripes * 0.75 + fresnel * 0.35, 0.0, 1.0));
        float alpha = clamp((0.18 + 0.65 * stripes) * mask * (0.55 + 0.45 * fresnel) * uIntensity, 0.04, 0.9);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

function buildArchetypeAssembly(
  archetype: BookSpatialArchetype,
  config: BookSpatialConfig,
  envMap: THREE.Texture | null
): BuiltBookRig {
  const group = new THREE.Group();

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.85,
    roughness: 0.28,
    envMap,
    envMapIntensity: 1.15,
  });

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.75,
    roughness: 0.35,
    envMap,
  });

  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.88,
    roughness: 0.24,
    envMap,
  });

  const cutawayShellMat = new THREE.MeshPhysicalMaterial({
    color: 0x475569,
    metalness: 0.48,
    roughness: 0.2,
    transparent: true,
    opacity: 0.58,
    transmission: 0.25,
    envMap,
  });

  const accentColor = new THREE.Color(config.accentHex);
  const secondaryColor = new THREE.Color(config.secondaryHex);

  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 0.44,
    metalness: 0.35,
    roughness: 0.28,
    envMap,
  });

  const secondaryMat = new THREE.MeshStandardMaterial({
    color: secondaryColor,
    emissive: secondaryColor,
    emissiveIntensity: 0.4,
    metalness: 0.35,
    roughness: 0.28,
    envMap,
  });

  const flawMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xe11d48,
    emissiveIntensity: 0.85,
    metalness: 0.2,
    roughness: 0.3,
  });

  const emeraldMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.5,
    metalness: 0.3,
    roughness: 0.3,
  });

  const waveShader = createPulseWaveMaterial(config.accentHex, config.secondaryHex);

  // Calibrated AR Ground Ring + Crosshair Datum
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.78, 1.88, 64),
    new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -0.84;
  group.add(ring);

  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(1.15, 1.19, 48),
    new THREE.MeshBasicMaterial({
      color: secondaryColor,
      transparent: true,
      opacity: 0.38,
      side: THREE.DoubleSide,
    })
  );
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = -0.83;
  group.add(innerRing);

  const updaters: Array<(elapsed: number, s: DynamicRigState) => void> = [];

  if (archetype === 'ut_snell') {
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.55, 1.35), darkMetalMat);
    basePlate.position.y = -0.52;
    group.add(basePlate);

    const upperShell = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.48, 1.35), cutawayShellMat);
    upperShell.position.y = 0.02;
    group.add(upperShell);

    const weldCrown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.26, 1.38, 16, 1, false, 0, Math.PI),
      steelMat
    );
    weldCrown.rotation.x = Math.PI / 2;
    weldCrown.rotation.z = Math.PI / 2;
    weldCrown.position.set(0.35, 0.27, 0);
    group.add(weldCrown);

    const defect = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 1), flawMat);
    defect.position.set(0.35, -0.22, 0);
    group.add(defect);

    const probeGroup = new THREE.Group();
    const wedge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.34), accentMat);
    const cableNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.32, 12), steelMat);
    cableNeck.position.set(-0.08, 0.24, 0);
    probeGroup.add(wedge, cableNeck);
    probeGroup.position.set(-0.75, 0.4, 0);
    group.add(probeGroup);

    const leg1Cone = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.15, 24, 1, true), waveShader);
    leg1Cone.position.set(-0.15, -0.15, 0);
    leg1Cone.rotation.z = 0.72;
    group.add(leg1Cone);

    const skipLegCone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.05, 24, 1, true), waveShader);
    skipLegCone.position.set(0.55, -0.22, 0);
    skipLegCone.rotation.z = -0.72;
    group.add(skipLegCone);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      upperShell.position.y = 0.02 + cut * 0.65;
      cutawayShellMat.opacity = Math.max(0.14, 0.72 - cut * 0.55);
      probeGroup.position.x = -0.75 + (s.timeProgress01 - 0.5) * 0.75;
      probeGroup.position.y = 0.4 + cut * 0.65;
      const radAngle = ((s.angleDeg || 45) * Math.PI) / 180;
      const tilt = Math.min(1.18, Math.max(0.28, radAngle * 0.78));
      leg1Cone.rotation.z = tilt;
      leg1Cone.position.x = probeGroup.position.x + Math.sin(tilt) * 0.58;
      skipLegCone.rotation.z = -tilt;
      skipLegCone.position.x = leg1Cone.position.x + Math.sin(tilt) * 0.72;
      defect.scale.setScalar(1 + 0.16 * Math.sin(elapsed * 4.5));
    });
  } else if (archetype === 'paut_array') {
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.52, 1.35), darkMetalMat);
    basePlate.position.y = -0.52;
    group.add(basePlate);

    const upperShell = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.48, 1.35), cutawayShellMat);
    upperShell.position.y = 0.02;
    group.add(upperShell);

    const weldCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.17, 0.28, 1.38, 16, 1, false, 0, Math.PI),
      steelMat
    );
    weldCap.rotation.x = Math.PI / 2;
    weldCap.rotation.z = Math.PI / 2;
    weldCap.position.set(0.4, 0.27, 0);
    group.add(weldCap);

    const arrayHousing = new THREE.Group();
    const housingBody = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.26, 0.42), darkMetalMat);
    arrayHousing.add(housingBody);

    const piezoChips: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const chipMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.6,
      });
      const chip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.34), chipMat);
      chip.position.set(-0.35 + i * 0.1, -0.14, 0);
      arrayHousing.add(chip);
      piezoChips.push(chip);
    }
    arrayHousing.position.set(-0.52, 0.44, 0);
    group.add(arrayHousing);

    // Sweeping Sectorial S-Scan Fan Cones
    const fanRays = [-0.24, 0, 0.24].map((offset) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.3, 20, 1, true), waveShader);
      cone.position.set(-0.1, -0.16, 0);
      cone.rotation.z = 0.65 + offset;
      group.add(cone);
      return { cone, offset };
    });

    const focalOrb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), flawMat);
    focalOrb.position.set(0.38, -0.24, 0);
    group.add(focalOrb);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      upperShell.position.y = 0.02 + cut * 0.65;
      cutawayShellMat.opacity = Math.max(0.14, 0.7 - cut * 0.54);
      arrayHousing.position.y = 0.44 + cut * 0.65;
      const sweep = Math.sin(s.timeProgress01 * Math.PI * 2) * 0.28;
      fanRays.forEach(({ cone, offset }) => {
        cone.rotation.z = 0.68 + offset + sweep;
        cone.position.x = arrayHousing.position.x + Math.sin(cone.rotation.z) * 0.56;
      });
      piezoChips.forEach((chip, idx) => {
        const wave = 0.5 + 0.5 * Math.sin(elapsed * 7 - idx * 0.65 + sweep * 6);
        (chip.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.25 + wave * 0.95;
      });
      focalOrb.position.x = 0.32 + Math.sin(sweep) * 0.25;
      focalOrb.scale.setScalar(0.9 + 0.22 * Math.sin(elapsed * 5));
    });
  } else if (archetype === 'tofd_diffraction') {
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.55, 1.35), darkMetalMat);
    basePlate.position.y = -0.52;
    group.add(basePlate);

    const upperShell = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.48, 1.35), cutawayShellMat);
    upperShell.position.y = 0.02;
    group.add(upperShell);

    const txProbe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.34), accentMat);
    txProbe.position.set(-0.92, 0.4, 0);
    const rxProbe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.34), secondaryMat);
    rxProbe.position.set(0.92, 0.4, 0);
    group.add(txProbe, rxProbe);

    // Lateral surface wave bridge
    const lateralWave = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.84, 12), secondaryMat);
    lateralWave.rotation.z = Math.PI / 2;
    lateralWave.position.set(0, 0.24, 0);
    group.add(lateralWave);

    // Upper & lower crack tip diffraction spheres + vertical crack bar
    const crackShaft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.22), flawMat);
    crackShaft.position.set(0, -0.22, 0);
    const tipUpper = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), accentMat);
    tipUpper.position.set(0, 0.02, 0);
    const tipLower = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), flawMat);
    tipLower.position.set(0, -0.44, 0);
    const tipRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 10, 32), accentMat);
    tipRing.position.set(0, -0.18, 0);
    group.add(crackShaft, tipUpper, tipLower, tipRing);

    const leftCone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.0, 20, 1, true), waveShader);
    leftCone.position.set(-0.46, 0.05, 0);
    leftCone.rotation.z = 0.88;
    const rightCone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.0, 20, 1, true), waveShader);
    rightCone.position.set(0.46, 0.05, 0);
    rightCone.rotation.z = -0.88;
    group.add(leftCone, rightCone);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      upperShell.position.y = 0.02 + cut * 0.65;
      cutawayShellMat.opacity = Math.max(0.14, 0.72 - cut * 0.55);
      const pcsShift = (s.timeProgress01 - 0.5) * 0.42;
      txProbe.position.x = -0.92 - pcsShift;
      rxProbe.position.x = 0.92 + pcsShift;
      txProbe.position.y = 0.4 + cut * 0.65;
      rxProbe.position.y = 0.4 + cut * 0.65;
      tipRing.scale.setScalar(0.55 + ((elapsed * 0.8 + s.timeProgress01) % 1) * 1.15);
    });
  } else if (archetype === 'acoustic_interface') {
    const mediumBottom = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.62, 1.35), steelMat);
    mediumBottom.position.y = -0.48;
    const couplantFilm = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.06, 1.35), secondaryMat);
    couplantFilm.position.y = -0.14;
    const mediumTop = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.46, 1.35), cutawayShellMat);
    mediumTop.position.y = 0.14;
    group.add(mediumBottom, couplantFilm, mediumTop);

    const transducer = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.36, 24), accentMat);
    transducer.position.y = 0.55;
    group.add(transducer);

    // Near-field Fresnel interference rings + Transmitted & Reflected beams
    const nfRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.025, 12, 32), secondaryMat);
    nfRing.rotation.x = Math.PI / 2;
    nfRing.position.y = -0.12;
    const transmittedCone = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.95, 24, 1, true), waveShader);
    transmittedCone.position.y = -0.45;
    const reflectedCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.58, 24, 1, true), waveShader);
    reflectedCone.rotation.z = Math.PI;
    reflectedCone.position.y = 0.12;
    group.add(nfRing, transmittedCone, reflectedCone);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      mediumTop.position.y = 0.14 + cut * 0.55;
      transducer.position.y = 0.55 + cut * 0.55;
      cutawayShellMat.opacity = Math.max(0.15, 0.68 - cut * 0.5);
      const transRatio = Math.max(0.2, s.intensity01);
      transmittedCone.scale.set(transRatio, 1, transRatio);
      reflectedCone.scale.set(1.2 - transRatio * 0.6, 1, 1.2 - transRatio * 0.6);
      nfRing.scale.setScalar(0.7 + 0.35 * Math.sin(elapsed * 4.2 + s.timeProgress01 * 6));
    });
  } else if (archetype === 'pt_capillary') {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.65, 1.4), steelMat);
    slab.position.y = -0.46;
    group.add(slab);

    const upperCoat = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.16, 1.4), cutawayShellMat);
    upperCoat.position.y = -0.02;
    group.add(upperCoat);

    // V-Crack slot + Capillary Dye Meniscus rising inside + Developer Bleed halo
    const crackCavity = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.92), darkMetalMat);
    crackCavity.position.set(0, -0.25, 0);
    const dyeMeniscus = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.38, 0.88), flawMat);
    dyeMeniscus.position.set(0, -0.26, 0);
    const bleedBloom = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 12, 32), flawMat);
    bleedBloom.rotation.x = Math.PI / 2;
    bleedBloom.position.set(0, -0.04, 0);
    group.add(crackCavity, dyeMeniscus, bleedBloom);

    const uvLamp = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.36, 20), accentMat);
    uvLamp.position.set(0, 0.62, 0);
    const uvCone = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.84, 24, 1, true), waveShader);
    uvCone.position.set(0, 0.18, 0);
    group.add(uvLamp, uvCone);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      upperCoat.position.y = -0.02 + cut * 0.56;
      cutawayShellMat.opacity = Math.max(0.14, 0.64 - cut * 0.45);
      uvLamp.position.x = Math.sin(s.timeProgress01 * Math.PI * 2) * 0.42;
      uvLamp.position.y = 0.62 + cut * 0.35;
      uvCone.position.x = uvLamp.position.x;
      const capFill = Math.min(1.25, 0.25 + s.timeProgress01 * 1.0);
      dyeMeniscus.scale.y = capFill;
      const bleedBoost = s.timeProgress01 >= 0.7 ? 0.8 + (s.timeProgress01 - 0.7) * 2.5 : 0.35;
      bleedBloom.scale.setScalar(bleedBoost + 0.08 * Math.sin(elapsed * 5));
    });
  } else if (archetype === 'mt_flux') {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.64, 1.4), steelMat);
    slab.position.y = -0.46;
    group.add(slab);

    const upperFilm = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.14, 1.4), cutawayShellMat);
    upperFilm.position.y = -0.04;
    group.add(upperFilm);

    const crackLine = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.38, 0.86), flawMat);
    crackLine.position.set(0, -0.18, 0);
    group.add(crackLine);

    // Articulated Electromagnetic Yoke
    const yokeGroup = new THREE.Group();
    const yokeCross = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.18, 0.28), darkMetalMat);
    yokeCross.position.y = 0.56;
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.48, 0.28), accentMat);
    legL.position.set(-0.52, 0.32, 0);
    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.48, 0.28), accentMat);
    legR.position.set(0.52, 0.32, 0);
    yokeGroup.add(yokeCross, legL, legR);
    group.add(yokeGroup);

    // 3D Magnetic Flux Loops bridging poles
    const fluxLoops = [-0.28, 0, 0.28].map((zOff) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.024, 10, 32, Math.PI), secondaryMat);
      loop.rotation.z = Math.PI;
      loop.position.set(0, -0.05, zOff);
      group.add(loop);
      return loop;
    });

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      upperFilm.position.y = -0.04 + cut * 0.55;
      cutawayShellMat.opacity = Math.max(0.15, 0.62 - cut * 0.42);
      const yaw = (((s.angleDeg || 90) - 90) * Math.PI) / 180;
      yokeGroup.rotation.y = yaw * 0.55;
      yokeGroup.position.y = cut * 0.35;
      const fluxStrength = Math.abs(Math.sin(((s.angleDeg || 90) * Math.PI) / 180));
      crackLine.scale.y = 0.55 + fluxStrength * 0.75;
      fluxLoops.forEach((loop, idx) => {
        loop.scale.setScalar(0.85 + 0.16 * Math.sin(elapsed * 4.5 + idx + s.timeProgress01 * 5));
      });
    });
  } else if (archetype === 'vt_optics') {
    const plateL = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.58, 1.35), steelMat);
    plateL.position.set(-0.7, -0.45, 0);
    const plateR = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.58, 1.35), steelMat);
    plateR.position.set(0.7, -0.42, 0);
    const weldCap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 1.36, 18, 1, false, 0, Math.PI), darkMetalMat);
    weldCap.rotation.x = Math.PI / 2;
    weldCap.position.set(0, -0.14, 0);
    group.add(plateL, plateR, weldCap);

    // Optical Borescope + Bridge Cam Gauge head
    const opticalHead = new THREE.Group();
    const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.42, 20), accentMat);
    const camGauge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.08), cutawayShellMat);
    camGauge.position.set(0, -0.25, 0.25);
    opticalHead.add(lensBarrel, camGauge);
    opticalHead.position.set(0, 0.64, 0);
    group.add(opticalHead);

    const luxCone = new THREE.Mesh(new THREE.ConeGeometry(0.66, 0.92, 28, 1, true), waveShader);
    luxCone.position.y = 0.16;
    group.add(luxCone);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      const rad = Math.min(1.2, Math.max(0.35, ((s.angleDeg || 45) * Math.PI) / 180));
      opticalHead.position.x = Math.cos(rad) * 0.72 + (s.timeProgress01 - 0.5) * 0.4;
      opticalHead.position.y = 0.3 + Math.sin(rad) * 0.55 + cut * 0.3;
      opticalHead.lookAt(0, -0.14, 0);
      luxCone.position.copy(opticalHead.position).multiplyScalar(0.42);
      luxCone.lookAt(0, -0.18, 0);
      luxCone.rotateX(-Math.PI / 2);
      camGauge.scale.y = 0.9 + 0.15 * Math.sin(elapsed * 3);
    });
  } else if (archetype === 'weld_flaw') {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.62, 1.35), darkMetalMat);
    slab.position.y = -0.45;
    const upperCap = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.22, 1.35), cutawayShellMat);
    upperCap.position.y = 0.02;
    const weldCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 1.38, 18, 1, false, 0, Math.PI), steelMat);
    weldCrown.rotation.x = Math.PI / 2;
    weldCrown.position.set(0, 0.14, 0);
    group.add(slab, upperCap, weldCrown);

    // Composite Flaws: Planar Crack + Slag Cylinder + Porosity Spheres
    const planarFlaw = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.72), flawMat);
    planarFlaw.position.set(0, -0.2, 0);
    const porosityA = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 14), accentMat);
    porosityA.position.set(-0.22, -0.18, 0.26);
    const porosityB = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 14), accentMat);
    porosityB.position.set(0.24, -0.24, -0.22);
    group.add(planarFlaw, porosityA, porosityB);

    const codeFrame = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.03, 12, 32), emeraldMat);
    codeFrame.rotation.x = Math.PI / 2;
    codeFrame.position.y = 0.22;
    group.add(codeFrame);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      upperCap.position.y = 0.02 + cut * 0.56;
      weldCrown.position.y = 0.14 + cut * 0.56;
      cutawayShellMat.opacity = Math.max(0.14, 0.65 - cut * 0.48);
      const grow = 0.65 + s.timeProgress01 * 0.7;
      planarFlaw.scale.set(1, grow, grow);
      porosityA.scale.setScalar(0.85 + 0.2 * Math.sin(elapsed * 4));
      codeFrame.material.color.setHex(s.intensity01 > 0.7 ? 0xf43f5e : 0x10b981);
    });
  } else if (archetype === 'rt_shielding' || archetype === 'safety_alara') {
    const projector = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.75, 24), darkMetalMat);
    projector.rotation.z = Math.PI / 2;
    projector.position.set(-1.18, 0.12, 0);
    group.add(projector);

    const capsule = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 20), flawMat);
    capsule.position.set(-0.72, 0.12, 0);
    group.add(capsule);

    const shieldWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.3, 1.4), cutawayShellMat);
    shieldWall.position.set(0.02, -0.06, 0);
    group.add(shieldWall);

    const filmCassette = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.08, 1.18), accentMat);
    filmCassette.position.set(1.08, -0.06, 0);
    group.add(filmCassette);

    const rayCone = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.8, 28, 1, true), waveShader);
    rayCone.rotation.z = -Math.PI / 2;
    rayCone.position.set(0.18, 0.12, 0);
    group.add(rayCone);

    let cordonDome: THREE.Mesh | null = null;
    if (archetype === 'safety_alara') {
      cordonDome = new THREE.Mesh(
        new THREE.TorusGeometry(1.35, 0.032, 12, 48),
        new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.6 })
      );
      cordonDome.rotation.x = Math.PI / 2;
      cordonDome.position.y = -0.68;
      group.add(cordonDome);
    }

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      shieldWall.position.z = cut * 0.85;
      cutawayShellMat.opacity = Math.max(0.18, 0.65 - cut * 0.4);
      capsule.position.x = -0.82 + Math.min(0.65, s.timeProgress01 * 0.85);
      capsule.scale.setScalar(1 + 0.22 * Math.sin(elapsed * 5));
      ring.scale.setScalar(0.85 + s.intensity01 * 0.35);
      if (cordonDome) {
        cordonDome.scale.setScalar(0.7 + s.intensity01 * 0.55);
      }
    });
  } else if (archetype === 'et_coil') {
    const conductorPlate = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.45, 1.35), cutawayShellMat);
    conductorPlate.position.y = -0.45;
    group.add(conductorPlate);

    const eddyRings = [0.28, 0.52, 0.78].map((radius, idx) => {
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.028, 12, 36),
        new THREE.MeshStandardMaterial({
          color: idx === 0 ? accentColor : secondaryColor,
          emissive: idx === 0 ? accentColor : secondaryColor,
          emissiveIntensity: 0.72 - idx * 0.16,
        })
      );
      torus.rotation.x = Math.PI / 2;
      torus.position.y = -0.22 - idx * 0.11;
      group.add(torus);
      return torus;
    });

    const coilBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.62, 24), darkMetalMat);
    coilBody.position.y = 0.32;
    const coilWindings = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.045, 14, 32), copperMat);
    coilWindings.rotation.x = Math.PI / 2;
    coilWindings.position.y = 0.08;
    const crackBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.25, 0.82), flawMat);
    crackBar.position.set(0.35, -0.35, 0);
    group.add(coilBody, coilWindings, crackBar);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      cutawayShellMat.opacity = Math.max(0.14, 0.68 - cut * 0.52);
      const liftOff = 0.08 + cut * 0.55;
      coilBody.position.y = 0.32 + liftOff;
      coilWindings.position.y = liftOff;
      const scanX = (s.timeProgress01 - 0.5) * 1.4;
      coilBody.position.x = scanX;
      coilWindings.position.x = scanX;
      eddyRings.forEach((ringMesh, i) => {
        ringMesh.position.x = scanX;
        ringMesh.scale.setScalar(0.85 + 0.18 * Math.sin(elapsed * 4 - i * 0.8));
      });
    });
  } else if (archetype === 'materials_lattice') {
    // True 3D Crystal Unit Cell (BCC -> FCC Atomic Cage)
    const cageGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.15, 1.15, 1.15));
    const cageLines = new THREE.LineSegments(
      cageGeo,
      new THREE.LineBasicMaterial({ color: accentColor, transparent: true, opacity: 0.72 })
    );
    group.add(cageLines);

    const enclosure = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.35, 1.65), cutawayShellMat);
    group.add(enclosure);

    const corners: THREE.Mesh[] = [];
    for (const x of [-0.55, 0.55]) {
      for (const y of [-0.55, 0.55]) {
        for (const z of [-0.55, 0.55]) {
          const atom = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), steelMat);
          atom.position.set(x, y, z);
          group.add(atom);
          corners.push(atom);
        }
      }
    }
    const centerAtom = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), flawMat);
    const carbonOrb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), accentMat);
    carbonOrb.position.set(0.28, 0, 0);
    group.add(centerAtom, carbonOrb);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      cutawayShellMat.opacity = Math.max(0.08, 0.45 - cut * 0.35);
      enclosure.scale.setScalar(1 + cut * 0.22);
      const expansion = 1 + s.timeProgress01 * 0.14;
      cageLines.scale.setScalar(expansion);
      corners.forEach((c, idx) => {
        const vib = 0.025 * Math.sin(elapsed * 6 + idx);
        c.scale.setScalar(1 + vib);
      });
      centerAtom.material.emissive.setHSL(0.95 - s.timeProgress01 * 0.65, 0.85, 0.48);
      carbonOrb.position.set(
        Math.cos(elapsed * 2.2) * 0.32,
        Math.sin(elapsed * 1.8) * 0.25,
        Math.sin(elapsed * 2.2) * 0.32
      );
    });
  } else if (archetype === 'pwht_thermal') {
    const unitPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 2.3, 28, 1, true), cutawayShellMat);
    unitPipe.rotation.z = Math.PI / 2;
    unitPipe.position.y = -0.06;
    group.add(unitPipe);

    const innerWeldBand = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.09, 14, 32), flawMat);
    innerWeldBand.rotation.y = Math.PI / 2;
    innerWeldBand.position.y = -0.06;
    group.add(innerWeldBand);

    // Ceramic FCP Heating Pad Collar + Thermocouple Sensors
    const heaterPad = new THREE.Mesh(new THREE.CylinderGeometry(0.73, 0.73, 0.72, 24, 1, true), copperMat);
    heaterPad.rotation.z = Math.PI / 2;
    heaterPad.position.y = -0.06;
    const tcProbes = [-0.55, 0.55].map((xPos) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.45, 10), secondaryMat);
      p.position.set(xPos, 0.78, 0);
      group.add(p);
      return p;
    });
    group.add(heaterPad);

    const soakGlow = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.04, 12, 32), accentMat);
    soakGlow.rotation.y = Math.PI / 2;
    soakGlow.position.y = -0.06;
    group.add(soakGlow);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      heaterPad.position.y = -0.06 + cut * 0.55;
      cutawayShellMat.opacity = Math.max(0.14, 0.65 - cut * 0.48);
      // Crimson (as-welded) -> Amber (soak) -> Emerald (relieved)
      const hue = s.timeProgress01 < 0.7 ? 0.02 + s.timeProgress01 * 0.1 : 0.35;
      innerWeldBand.material.emissive.setHSL(hue, 0.9, 0.48);
      soakGlow.scale.setScalar(0.92 + 0.14 * Math.sin(elapsed * 3.8));
      tcProbes.forEach((p, idx) => {
        p.position.y = 0.78 + cut * 0.42 + 0.03 * Math.sin(elapsed * 4 + idx);
      });
    });
  } else if (archetype === 'welding_wps') {
    const plateL = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.52, 1.4), darkMetalMat);
    plateL.position.set(-0.72, -0.45, 0);
    const plateR = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.52, 1.4), darkMetalMat);
    plateR.position.set(0.72, -0.45, 0);
    const weldPool = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 1.42, 16, 1, false, 0, Math.PI), flawMat);
    weldPool.rotation.x = Math.PI / 2;
    weldPool.position.set(0, -0.18, 0);
    group.add(plateL, plateR, weldPool);

    const hazBandL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.54, 1.38), copperMat);
    hazBandL.position.set(-0.24, -0.44, 0);
    const hazBandR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.54, 1.38), copperMat);
    hazBandR.position.set(0.24, -0.44, 0);
    group.add(hazBandL, hazBandR);

    const torchGroup = new THREE.Group();
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.08, 0.55, 18), copperMat);
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 8), accentMat);
    wire.position.y = -0.35;
    torchGroup.add(nozzle, wire);
    torchGroup.position.set(0, 0.46, 0);
    torchGroup.rotation.z = -0.2;
    group.add(torchGroup);

    const arcCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.56, 20, 1, true), waveShader);
    arcCone.position.set(0, 0.06, 0);
    group.add(arcCone);

    updaters.push((elapsed, s) => {
      const zTravel = (s.timeProgress01 - 0.5) * 1.1;
      torchGroup.position.z = zTravel;
      arcCone.position.z = zTravel;
      const hiScale = 0.75 + s.intensity01 * 0.75;
      hazBandL.scale.x = hiScale;
      hazBandR.scale.x = hiScale;
      weldPool.material.emissiveIntensity = 0.7 + 0.35 * Math.sin(elapsed * 6);
    });
  } else if (archetype === 'ae_vessel') {
    const vesselBody = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 2.25, 32, 1, false), cutawayShellMat);
    vesselBody.rotation.z = Math.PI / 2;
    vesselBody.position.y = -0.08;
    const saddleL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.35, 1.15), darkMetalMat);
    saddleL.position.set(-0.75, -0.62, 0);
    const saddleR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.35, 1.15), darkMetalMat);
    saddleR.position.set(0.75, -0.62, 0);
    group.add(vesselBody, saddleL, saddleR);

    const crackCore = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), flawMat);
    crackCore.position.set(0.15, -0.06, 0.58);
    group.add(crackCore);

    // 4 Piezo AE Transducer Pucks around vessel
    const aeSensors = [-0.85, -0.25, 0.35, 0.85].map((xPos, i) => {
      const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 16), accentMat);
      puck.position.set(xPos, 0.58, i % 2 === 0 ? 0.18 : -0.18);
      group.add(puck);
      return puck;
    });

    const aeRippleA = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.025, 12, 32), secondaryMat);
    aeRippleA.position.copy(crackCore.position);
    const aeRippleB = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.02, 12, 32), accentMat);
    aeRippleB.position.copy(crackCore.position);
    group.add(aeRippleA, aeRippleB);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      cutawayShellMat.opacity = Math.max(0.14, 0.65 - cut * 0.5);
      vesselBody.position.y = -0.08 + cut * 0.35;
      crackCore.scale.setScalar(0.85 + s.timeProgress01 * 0.55 + 0.15 * Math.sin(elapsed * 5));
      const p1 = (elapsed * 0.75) % 1;
      const p2 = (elapsed * 0.75 + 0.5) % 1;
      aeRippleA.scale.setScalar(0.4 + p1 * 1.4);
      aeRippleB.scale.setScalar(0.4 + p2 * 1.4);
      aeSensors.forEach((p, idx) => {
        p.position.y = 0.58 + cut * 0.35 + 0.02 * Math.sin(elapsed * 6 + idx);
      });
    });
  } else if (archetype === 'lt_vacuum') {
    const manifoldPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 2.2, 24, 1, false), cutawayShellMat);
    manifoldPipe.rotation.z = Math.PI / 2;
    manifoldPipe.position.y = -0.12;
    const flangeL = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.14, 24), steelMat);
    flangeL.rotation.z = Math.PI / 2;
    flangeL.position.set(-1.1, -0.12, 0);
    const massSpec = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.85, 20), darkMetalMat);
    massSpec.position.set(0.75, 0.42, 0);
    const heNozzle = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.48, 16), emeraldMat);
    heNozzle.rotation.z = Math.PI;
    heNozzle.position.set(-0.35, 0.56, 0);
    group.add(manifoldPipe, flangeL, massSpec, heNozzle);

    // Stream of Helium tracer atoms entering micro-orifice
    const heliumAtoms = [0, 1, 2, 3].map((i) => {
      const atom = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), accentMat);
      atom.position.set(-0.35 + i * 0.25, -0.1, 0);
      group.add(atom);
      return atom;
    });

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      cutawayShellMat.opacity = Math.max(0.16, 0.65 - cut * 0.48);
      heNozzle.position.y = 0.56 + cut * 0.28;
      heliumAtoms.forEach((atom, i) => {
        const flow = (elapsed * 0.8 + i * 0.25 + s.timeProgress01) % 1;
        atom.position.x = -0.35 + flow * 1.15;
        atom.position.y = -0.1 + Math.sin(flow * Math.PI * 2 + i) * 0.16;
      });
    });
  } else if (archetype === 'corrosion_pipe') {
    const pipeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 2.35, 28, 1, true), cutawayShellMat);
    pipeBody.rotation.z = Math.PI / 2;
    pipeBody.position.y = -0.05;
    group.add(pipeBody);

    // 4 UT TML Transducer Grid Nodes on top of pipe
    const tmlPucks = [-0.65, -0.22, 0.22, 0.65].map((xPos) => {
      const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.14, 14), secondaryMat);
      puck.position.set(xPos, 0.7, 0);
      group.add(puck);
      return puck;
    });

    // Eroding internal wall pit craters
    const pits = [-0.25, 0.2].map((xPos, i) => {
      const pit = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), flawMat);
      pit.position.set(xPos, -0.58, i === 0 ? 0.15 : -0.15);
      group.add(pit);
      return pit;
    });

    const tReqRing = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.028, 12, 32), emeraldMat);
    tReqRing.rotation.y = Math.PI / 2;
    tReqRing.position.y = -0.05;
    group.add(tReqRing);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      pipeBody.position.y = -0.05 + cut * 0.45;
      cutawayShellMat.opacity = Math.max(0.14, 0.66 - cut * 0.5);
      pits.forEach((pit, idx) => {
        pit.scale.setScalar(0.6 + s.timeProgress01 * 0.85 + 0.08 * Math.sin(elapsed * 4 + idx));
      });
      tmlPucks.forEach((p, idx) => {
        p.position.y = 0.7 + cut * 0.45;
        p.scale.y = 1 + 0.15 * Math.sin(elapsed * 5 + idx);
      });
    });
  } else if (archetype === 'coating_dewpoint') {
    const steelSubstrate = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.44, 1.35), steelMat);
    steelSubstrate.position.y = -0.56;
    const primerLayer = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.14, 1.35), copperMat);
    primerLayer.position.y = -0.26;
    const topcoatLayer = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.16, 1.35), cutawayShellMat);
    topcoatLayer.position.y = -0.1;
    group.add(steelSubstrate, primerLayer, topcoatLayer);

    // Pinhole Holiday Spark & Brass Wand Brush
    const pinhole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.25, 16), flawMat);
    pinhole.position.set(0.25, -0.16, 0);
    const sparkWand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.48, 0.92), accentMat);
    sparkWand.position.set(-0.4, 0.36, 0);
    const sparkHalo = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.032, 12, 24), flawMat);
    sparkHalo.rotation.x = Math.PI / 2;
    sparkHalo.position.set(0.25, -0.01, 0);
    group.add(pinhole, sparkWand, sparkHalo);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      primerLayer.position.y = -0.26 + cut * 0.22;
      topcoatLayer.position.y = -0.1 + cut * 0.55;
      cutawayShellMat.opacity = Math.max(0.15, 0.68 - cut * 0.48);
      sparkWand.position.x = (s.timeProgress01 - 0.5) * 1.8;
      sparkWand.position.y = 0.36 + cut * 0.55;
      const sparkNear = Math.abs(sparkWand.position.x - 0.25) < 0.38;
      sparkHalo.scale.setScalar(sparkNear ? 1.25 + 0.35 * Math.sin(elapsed * 18) : 0.45);
    });
  } else if (archetype === 'rbi_ffs') {
    const basePlatform = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.24, 2.1), darkMetalMat);
    basePlatform.position.y = -0.66;
    group.add(basePlatform);

    // 5x5 Volumetric Risk Tower Array
    const cells: Array<{ mesh: THREE.Mesh; score: number }> = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const sVal = (r + 1) * (c + 1);
        const barH = 0.22 + (sVal / 25) * 0.95;
        const hex =
          sVal >= 16 ? 0xf43f5e : sVal >= 10 ? 0xf97316 : sVal >= 5 ? 0xf59e0b : 0x10b981;
        const cellMat = new THREE.MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: 0.35,
          metalness: 0.3,
          roughness: 0.35,
        });
        const cell = new THREE.Mesh(new THREE.BoxGeometry(0.34, barH, 0.32), cellMat);
        cell.position.set(-0.84 + c * 0.42, -0.54 + barH / 2, -0.72 + r * 0.36);
        group.add(cell);
        cells.push({ mesh: cell, score: sVal });
      }
    }

    const rsfBeacon = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 12, 32), secondaryMat);
    rsfBeacon.rotation.x = Math.PI / 2;
    rsfBeacon.position.set(0.42, 0.55, 0.36);
    group.add(rsfBeacon);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      const activeIdx = Math.min(24, Math.floor(s.timeProgress01 * 25));
      cells.forEach((cell, idx) => {
        const mat = cell.mesh.material as THREE.MeshStandardMaterial;
        const isActive = idx === activeIdx;
        mat.emissiveIntensity = isActive ? 0.95 + 0.3 * Math.sin(elapsed * 8) : 0.28;
        cell.mesh.scale.y = isActive ? 1.25 + cut * 0.3 : 1.0;
      });
      rsfBeacon.position.y = 0.55 + cut * 0.42;
      rsfBeacon.scale.setScalar(0.85 + 0.16 * Math.sin(elapsed * 4));
    });
  } else if (archetype === 'irt_thermal') {
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.35, 1.45), darkMetalMat);
    rackBase.position.y = -0.54;
    group.add(rackBase);

    // L1, L2, L3 Copper Busbars + Bolted Lug Hotspot on L2
    const busbars = [-0.72, 0, 0.72].map((xPos, idx) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.24, 1.25),
        idx === 1 ? flawMat : copperMat
      );
      bar.position.set(xPos, -0.22, 0);
      group.add(bar);
      return bar;
    });

    const lwirCamera = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.32, 0.45), darkMetalMat);
    lwirCamera.position.set(0, 0.72, 0);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.16, 20), accentMat);
    lens.position.set(0, 0.52, 0);
    const irFrustum = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.85, 4, 1, true), waveShader);
    irFrustum.rotation.y = Math.PI / 4;
    irFrustum.position.set(0, 0.12, 0);
    group.add(lwirCamera, lens, irFrustum);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      lwirCamera.position.y = 0.72 + cut * 0.42;
      lens.position.y = 0.52 + cut * 0.42;
      const scanX = (s.timeProgress01 - 0.5) * 1.3;
      lwirCamera.position.x = scanX;
      lens.position.x = scanX;
      irFrustum.position.x = scanX;
      busbars[1].material.emissiveIntensity = 0.55 + s.intensity01 * 0.6 + 0.18 * Math.sin(elapsed * 5);
    });
  } else if (archetype === 'measurement_cal') {
    // 5-Step Calibration Block + Scanning Thickness Probe + Guard Band Caliper
    const baseBlock = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.25, 1.25), darkMetalMat);
    baseBlock.position.y = -0.58;
    group.add(baseBlock);

    const steps = [0.22, 0.4, 0.58, 0.78, 0.98].map((h, idx) => {
      const step = new THREE.Mesh(new THREE.BoxGeometry(0.46, h, 0.92), steelMat);
      step.position.set(-0.96 + idx * 0.48, -0.45 + h / 2, 0);
      group.add(step);
      return step;
    });

    const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.42, 20), accentMat);
    probe.position.set(0, 0.65, 0);
    const guardFrame = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.026, 10, 32), secondaryMat);
    guardFrame.rotation.x = Math.PI / 2;
    guardFrame.position.y = 0.58;
    group.add(probe, guardFrame);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      const stepIdx = Math.min(4, Math.floor(s.timeProgress01 * 5));
      const targetH = [0.22, 0.4, 0.58, 0.78, 0.98][stepIdx];
      probe.position.x = -0.96 + stepIdx * 0.48;
      probe.position.y = -0.45 + targetH + 0.28 + cut * 0.38;
      guardFrame.position.x = probe.position.x;
      guardFrame.position.y = probe.position.y - 0.16;
      steps.forEach((st, i) => {
        st.scale.y = i === stepIdx ? 1.04 + 0.04 * Math.sin(elapsed * 5) : 1.0;
      });
    });
  } else {
    // qaqc_itp: 4-Gate Pipeline + Interlocking HOLD Barrier Arm + MDR Vault
    const conveyorRail = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.26, 1.1), darkMetalMat);
    conveyorRail.position.y = -0.54;
    group.add(conveyorRail);

    const gates = [-0.95, -0.32, 0.32, 0.95].map((xPos, idx) => {
      const arch = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.78, 1.02),
        idx === 2 ? flawMat : emeraldMat
      );
      arch.position.set(xPos, -0.06, 0);
      group.add(arch);
      return arch;
    });

    const holdArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.75, 0.12), accentMat);
    holdArm.position.set(0.32, 0.36, 0.48);
    group.add(holdArm);

    const partCarrier = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 0.48), secondaryMat);
    partCarrier.position.set(-0.95, -0.26, 0);
    group.add(partCarrier);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      partCarrier.position.x = -0.95 + s.timeProgress01 * 1.9;
      const released = s.timeProgress01 >= 0.72;
      holdArm.rotation.z = released ? -1.15 : 0;
      gates[2].material.color.setHex(released ? 0x10b981 : 0xf43f5e);
      partCarrier.position.y = -0.26 + cut * 0.25 + 0.02 * Math.sin(elapsed * 4);
    });
  }

  return {
    group,
    update: (elapsed, s) => {
      waveShader.uniforms.uTime.value = elapsed;
      waveShader.uniforms.uProgress.value = s.timeProgress01;
      waveShader.uniforms.uIntensity.value = 0.7 + s.intensity01 * 0.5;
      for (const fn of updaters) {
        fn(elapsed, s);
      }
    },
  };
}

function renderArchetypeFallbackSvg(
  config: BookSpatialConfig,
  pct: number,
  liftY: number,
  timeProgress01: number
): React.ReactNode {
  const { archetype, accentHex, secondaryHex } = config;

  if (
    archetype === 'ut_snell' ||
    archetype === 'paut_array' ||
    archetype === 'tofd_diffraction' ||
    archetype === 'acoustic_interface'
  ) {
    const probeX = 110 + pct * 1.75;
    return (
      <>
        <polygon points="88,154 230,114 372,154 230,194" fill="#0f172a" stroke={accentHex} strokeWidth="1.5" />
        <polygon
          points={`94,${120 - liftY} 230,${80 - liftY} 366,${120 - liftY} 230,${160 - liftY}`}
          fill={`url(#holo-${config.id})`}
          stroke={accentHex}
          strokeOpacity="0.72"
          strokeWidth="1.3"
        />
        {archetype === 'paut_array' ? (
          <g transform={`translate(${160 + pct * 0.7}, ${74 - liftY * 0.6})`}>
            <rect x="-26" y="-12" width="52" height="16" rx="3" fill={accentHex} stroke="#ffffff" strokeWidth="1" />
            <polygon points="-12,4 12,4 48,74 -6,74" fill={secondaryHex} fillOpacity="0.28" stroke={secondaryHex} strokeWidth="1.2" />
          </g>
        ) : archetype === 'tofd_diffraction' ? (
          <>
            <rect x={118 - pct * 0.25} y={76 - liftY * 0.6} width="28" height="16" rx="3" fill={accentHex} stroke="#fff" strokeWidth="1" />
            <rect x={314 + pct * 0.25} y={76 - liftY * 0.6} width="28" height="16" rx="3" fill={secondaryHex} stroke="#fff" strokeWidth="1" />
            <line x1={132 - pct * 0.25} y1={92 - liftY * 0.6} x2={328 + pct * 0.25} y2={92 - liftY * 0.6} stroke={secondaryHex} strokeDasharray="4 3" strokeWidth="2" />
            <line x1={132 - pct * 0.25} y1={92 - liftY * 0.6} x2="230" y2="146" stroke="#fbbf24" strokeWidth="1.8" />
            <line x1="230" y1="146" x2={328 + pct * 0.25} y2={92 - liftY * 0.6} stroke="#fbbf24" strokeWidth="1.8" />
          </>
        ) : (
          <g transform={`translate(${probeX}, ${74 - liftY * 0.6})`}>
            <rect x="-18" y="-11" width="36" height="18" rx="4" fill={accentHex} stroke="#fff" strokeWidth="1" />
            <line x1="0" y1="7" x2="36" y2="74" stroke={secondaryHex} strokeWidth="2.4" strokeDasharray="5 3" />
            <line x1="36" y1="74" x2="72" y2="16" stroke={accentHex} strokeWidth="2" strokeDasharray="4 3" />
          </g>
        )}
        <circle cx="235" cy="146" r={6 + timeProgress01 * 4} fill="#f43f5e" stroke="#fda4af" strokeWidth="1.4" />
      </>
    );
  }

  if (
    archetype === 'pt_capillary' ||
    archetype === 'mt_flux' ||
    archetype === 'vt_optics' ||
    archetype === 'weld_flaw'
  ) {
    const cx = 165 + Math.sin(timeProgress01 * Math.PI * 2) * 52;
    return (
      <>
        <polygon points="90,152 230,116 370,152 230,188" fill="#1e293b" stroke={accentHex} strokeWidth="1.5" />
        <polygon points={`95,${118 - liftY} 230,${84 - liftY} 365,${118 - liftY} 230,${154 - liftY}`} fill={`url(#holo-${config.id})`} stroke={accentHex} strokeWidth="1.2" />
        {/* Weld Crack & Flux/Dye Pool */}
        <polygon points="222,126 238,126 230,164" fill="#f43f5e" />
        <ellipse cx="230" cy="138" rx={14 + timeProgress01 * 22} ry={5 + timeProgress01 * 7} fill="none" stroke={secondaryHex} strokeWidth="2" />
        {archetype === 'mt_flux' ? (
          <g transform={`translate(${cx}, ${70 - liftY * 0.55})`}>
            <rect x="-34" y="-10" width="68" height="12" rx="3" fill="#334155" stroke="#fff" strokeWidth="1" />
            <rect x="-34" y="2" width="14" height="28" rx="2" fill={accentHex} />
            <rect x="20" y="2" width="14" height="28" rx="2" fill={accentHex} />
          </g>
        ) : (
          <g transform={`translate(${cx}, ${68 - liftY * 0.55})`}>
            <polygon points="-14,-10 14,-10 22,10 -22,10" fill={accentHex} stroke="#fff" strokeWidth="1" />
            <polygon points="-18,10 18,10 42,64 -42,64" fill={secondaryHex} fillOpacity="0.22" />
          </g>
        )}
      </>
    );
  }

  if (archetype === 'rt_shielding' || archetype === 'safety_alara') {
    const srcX = 95 + Math.min(48, pct * 0.55);
    return (
      <>
        <rect x="64" y="106" width="52" height="32" rx="6" fill="#334155" stroke={accentHex} strokeWidth="1.5" />
        <polygon points={`${srcX},122 360,${82 - liftY * 0.3} 360,${166 + liftY * 0.3}`} fill={`url(#holo-${config.id})`} />
        <circle cx={srcX} cy="122" r={7 + timeProgress01 * 4} fill="#f43f5e" stroke="#fecdd3" strokeWidth="1.5" />
        {/* Shielding Wall */}
        <rect x="218" y={78 - liftY * 0.45} width="24" height="92" rx="4" fill="#64748b" stroke={secondaryHex} strokeWidth="1.5" />
        {/* Film / Alara Cordon */}
        <rect x="356" y="84" width="14" height="80" rx="3" fill={accentHex} />
        {archetype === 'safety_alara' && (
          <ellipse cx="230" cy="148" rx={105 + pct * 0.55} ry={28 + pct * 0.15} fill="none" stroke="#f43f5e" strokeDasharray="6 4" strokeWidth="1.8" />
        )}
      </>
    );
  }

  if (archetype === 'et_coil') {
    const coilX = 135 + pct * 1.8;
    return (
      <>
        <polygon points="88,154 230,118 372,154 230,190" fill="#0f172a" stroke={accentHex} strokeWidth="1.5" />
        <g transform={`translate(${coilX}, ${78 - liftY * 0.7})`}>
          <rect x="-16" y="-22" width="32" height="34" rx="4" fill="#334155" stroke={accentHex} strokeWidth="1.5" />
          <ellipse cx="0" cy="18" rx="22" ry="7" fill="none" stroke="#f59e0b" strokeWidth="2.4" />
        </g>
        <ellipse cx={coilX} cy="146" rx="42" ry="12" fill="none" stroke={secondaryHex} strokeWidth="2" strokeDasharray="4 3" />
        <ellipse cx={coilX} cy="154" rx="26" ry="8" fill="none" stroke={accentHex} strokeWidth="1.8" />
      </>
    );
  }

  if (archetype === 'materials_lattice' || archetype === 'pwht_thermal' || archetype === 'welding_wps') {
    return (
      <>
        {archetype === 'materials_lattice' ? (
          <>
            <rect x="150" y={62 - liftY * 0.4} width="160" height="106" fill={`url(#holo-${config.id})`} stroke={accentHex} strokeWidth="1.6" />
            {[160, 230, 300].map((cx) =>
              [72, 115, 158].map((cy) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy - liftY * 0.25} r={7 + timeProgress01 * 3} fill={secondaryHex} stroke="#fff" strokeWidth="1" />
              ))
            )}
            <circle cx="230" cy={115 - liftY * 0.25} r="10" fill="#f43f5e" />
          </>
        ) : (
          <>
            <rect x="92" y="96" width="276" height="68" rx="24" fill="#0f172a" stroke={accentHex} strokeWidth="1.6" />
            <rect x="196" y={88 - liftY * 0.3} width="68" height="84" rx="6" fill={secondaryHex} fillOpacity="0.45" stroke={secondaryHex} strokeWidth="1.8" />
            <circle cx={125 + pct * 2.1} cy="82" r="10" fill="#f59e0b" />
          </>
        )}
      </>
    );
  }

  if (
    archetype === 'ae_vessel' ||
    archetype === 'lt_vacuum' ||
    archetype === 'corrosion_pipe' ||
    archetype === 'coating_dewpoint' ||
    archetype === 'rbi_ffs'
  ) {
    if (archetype === 'rbi_ffs') {
      return (
        <>
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 5 }).map((__, c) => {
              const s = (r + 1) * (c + 1);
              const fill = s >= 16 ? '#f43f5e' : s >= 10 ? '#f97316' : s >= 5 ? '#f59e0b' : '#10b981';
              const active = r * 5 + c === Math.min(24, Math.floor(timeProgress01 * 25));
              return (
                <rect
                  key={`${r}-${c}`}
                  x={135 + c * 38}
                  y={52 + r * 24}
                  width="32"
                  height="18"
                  rx="3"
                  fill={fill}
                  fillOpacity={active ? 0.95 : 0.4}
                  stroke={active ? '#ffffff' : '#0f172a'}
                  strokeWidth={active ? 2 : 1}
                />
              );
            })
          )}
        </>
      );
    }

    return (
      <>
        <rect x="96" y={92 - liftY * 0.3} width="268" height="72" rx="30" fill={`url(#holo-${config.id})`} stroke={accentHex} strokeWidth="1.6" />
        <circle cx="235" cy="130" r={8 + timeProgress01 * 8} fill="#f43f5e" fillOpacity="0.72" />
        <circle cx="235" cy="130" r={22 + timeProgress01 * 26} fill="none" stroke={secondaryHex} strokeWidth="1.8" strokeDasharray="4 3" />
        <rect x={120 + pct * 2.0} y={70 - liftY * 0.45} width="32" height="18" rx="4" fill={accentHex} stroke="#fff" strokeWidth="1" />
      </>
    );
  }

  // irt_thermal, measurement_cal, qaqc_itp
  return (
    <>
      <rect x="92" y="148" width="276" height="24" rx="4" fill="#0f172a" stroke={accentHex} strokeWidth="1.4" />
      {[0, 1, 2, 3].map((idx) => (
        <rect
          key={idx}
          x={112 + idx * 62}
          y={148 - (28 + idx * 14)}
          width="42"
          height={28 + idx * 14}
          rx="3"
          fill={idx === 2 ? '#f43f5e' : idx === 3 ? '#10b981' : secondaryHex}
          fillOpacity="0.68"
        />
      ))}
      <g transform={`translate(${120 + pct * 2.1}, ${68 - liftY * 0.5})`}>
        <rect x="-18" y="-11" width="36" height="20" rx="4" fill={accentHex} stroke="#fff" strokeWidth="1" />
        <line x1="0" y1="9" x2="0" y2="54" stroke={secondaryHex} strokeWidth="2.2" strokeDasharray="4 3" />
      </g>
    </>
  );
}

export const BookSimulatorSpatialThreeScene: React.FC<BookSimulatorSpatialThreeSceneProps> = ({
  language,
  config,
  timeProgress01,
  cutawayPct,
  cameraPreset,
  backdropMode,
  arScalePct,
  arRotationDeg,
  liveContext,
  onCanvasReady,
}) => {
  const isAr = language === 'ar';
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const dynamicRef = useRef<DynamicRigState>({
    timeProgress01,
    cutawayPct,
    arScalePct,
    arRotationDeg,
    intensity01: liveContext.intensity01 ?? 0.75,
    angleDeg: liveContext.angleDeg ?? 45,
    backdropMode,
  });
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  useEffect(() => {
    dynamicRef.current = {
      timeProgress01,
      cutawayPct,
      arScalePct,
      arRotationDeg,
      intensity01: liveContext.intensity01 ?? 0.75,
      angleDeg: liveContext.angleDeg ?? 45,
      backdropMode,
    };
  }, [
    timeProgress01,
    cutawayPct,
    arScalePct,
    arRotationDeg,
    liveContext.intensity01,
    liveContext.angleDeg,
    backdropMode,
  ]);

  useEffect(() => {
    const cam = cameraRef.current;
    const controls = controlsRef.current;
    if (!cam || !controls) return;
    if (cameraPreset === 'section') {
      cam.position.set(0, 0.35, 3.8);
    } else if (cameraPreset === 'top') {
      cam.position.set(0, 3.9, 0.1);
    } else {
      cam.position.set(2.8, 2.0, 3.2);
    }
    controls.target.set(0, 0, 0);
    controls.update();
  }, [cameraPreset]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !detectSoftwareWebGL(),
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      onCanvasReady?.(null);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const width = Math.max(320, host.clientWidth || 640);
    const height = Math.max(240, host.clientHeight || 320);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    host.appendChild(renderer.domElement);
    onCanvasReady?.(renderer.domElement);
    setWebglReady(true);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 45);
    camera.position.set(2.8, 2.0, 3.2);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.8;
    controls.maxDistance = 8.5;
    controls.target.set(0, 0, 0);
    controlsRef.current = controls;

    const keyLight = new THREE.DirectionalLight(0xfef3c7, 1.35);
    keyLight.position.set(3.5, 4.8, 3.2);
    const rimLight = new THREE.DirectionalLight(new THREE.Color(config.accentHex), 0.95);
    rimLight.position.set(-3.2, 2.4, -3.5);
    const fillLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.65);
    scene.add(keyLight, rimLight, fillLight);

    const rootPivot = new THREE.Group();
    const rig = buildArchetypeAssembly(config.archetype, config, envTarget.texture);
    rootPivot.add(rig.group);
    scene.add(rootPivot);

    // Smoothly damped state values for responsive Three.js transitions
    const damped: DynamicRigState = { ...dynamicRef.current };

    let rafId = 0;
    let lastTime = performance.now();
    const glCtx = renderer.getContext() as WebGL2RenderingContext;
    let pendingFence: WebGLSync | null = null;
    const minFrameMs = isSoftwareGl ? 33 : 16;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (isSoftwareGl && pendingFence && typeof glCtx.clientWaitSync === 'function') {
        const res = glCtx.clientWaitSync(pendingFence, 0, 0);
        if (res === glCtx.TIMEOUT_EXPIRED) return;
        glCtx.deleteSync(pendingFence);
        pendingFence = null;
      }
      if (now - lastTime < minFrameMs) return;
      const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const target = dynamicRef.current;
      damped.timeProgress01 = THREE.MathUtils.damp(damped.timeProgress01, target.timeProgress01, 8, dt);
      damped.cutawayPct = THREE.MathUtils.damp(damped.cutawayPct, target.cutawayPct, 8, dt);
      damped.arScalePct = THREE.MathUtils.damp(damped.arScalePct, target.arScalePct, 8, dt);
      damped.arRotationDeg = THREE.MathUtils.damp(damped.arRotationDeg, target.arRotationDeg, 8, dt);
      damped.intensity01 = THREE.MathUtils.damp(damped.intensity01, target.intensity01, 6, dt);
      damped.angleDeg = THREE.MathUtils.damp(damped.angleDeg, target.angleDeg, 8, dt);
      damped.backdropMode = target.backdropMode;

      renderer?.setClearColor(0x050816, damped.backdropMode === 'camera' ? 0 : 0.85);
      const scaleVal = (damped.arScalePct || 100) / 100;
      rootPivot.scale.setScalar(scaleVal);
      rootPivot.rotation.y = ((damped.arRotationDeg || 0) * Math.PI) / 180;
      rig.update(now * 0.001, damped);
      controls.update();
      renderer?.render(scene, camera);

      if (isSoftwareGl && typeof glCtx.fenceSync === 'function') {
        pendingFence = glCtx.fenceSync(glCtx.SYNC_GPU_COMMANDS_COMPLETE, 0);
      }
    };
    rafId = requestAnimationFrame(animate);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (!host || !renderer) return;
            const w = Math.max(320, host.clientWidth || 640);
            const h = Math.max(240, host.clientHeight || 320);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
          })
        : null;
    resizeObserver?.observe(host);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      if (pendingFence && typeof glCtx.deleteSync === 'function') {
        glCtx.deleteSync(pendingFence);
      }
      controls.dispose();
      disposeSceneTree(rootPivot);
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      cameraRef.current = null;
      controlsRef.current = null;
      onCanvasReady?.(null);
    };
  }, [config.id, config.archetype, config.accentHex, config.secondaryHex, onCanvasReady]);

  if (!webglReady) {
    // Interactive 3D Isometric / Cutaway Hologram Fallback tailored to each of the 22 archetypes
    const pct = Math.round(timeProgress01 * 100);
    const liftY = Math.round((cutawayPct / 100) * 26);
    const scaleFactor = (arScalePct / 100).toFixed(2);
    return (
      <div
        data-testid="book-sim-3d-fallback"
        data-archetype={config.archetype}
        className="w-full h-full flex items-center justify-center p-4 select-none"
      >
        <svg
          viewBox="0 0 460 240"
          className="w-full h-full max-h-64"
          style={{
            transform: `scale(${scaleFactor}) rotate(${arRotationDeg * 0.15}deg)`,
          }}
          role="img"
          aria-label={
            isAr
              ? `مجسم ثلاثي الأبعاد تفاعلي لمحاكاة ${config.disciplineCode}`
              : `Interactive 3D cutaway spatial hologram for ${config.disciplineCode}`
          }
        >
          <defs>
            <linearGradient id={`holo-${config.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={config.accentHex} stopOpacity="0.45" />
              <stop offset="100%" stopColor={config.secondaryHex} stopOpacity="0.18" />
            </linearGradient>
          </defs>
          {/* Perspective Calibration Grid */}
          <ellipse cx="230" cy="188" rx="160" ry="30" fill="none" stroke={config.accentHex} strokeOpacity="0.35" strokeDasharray="5 4" />
          <ellipse cx="230" cy="188" rx="95" ry="18" fill="none" stroke={config.secondaryHex} strokeOpacity="0.4" />
          {renderArchetypeFallbackSvg(config, pct, liftY, timeProgress01)}
          <text x="230" y="222" fill="#cbd5e1" fontSize="11" fontFamily="monospace" textAnchor="middle">
            {config.disciplineCode} · 3D/4D T={pct}% · Cutaway {cutawayPct}% · Cam:{cameraPreset}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      data-testid={`book-sim-3d-canvas-${config.id}`}
      className="w-full h-full min-h-[260px]"
    />
  );
};
