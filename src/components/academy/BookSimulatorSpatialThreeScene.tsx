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

  const cutawayShellMat = new THREE.MeshPhysicalMaterial({
    color: 0x475569,
    metalness: 0.5,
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
    emissiveIntensity: 0.42,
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
  ring.position.y = -0.82;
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
  innerRing.position.y = -0.81;
  group.add(innerRing);

  const updaters: Array<(elapsed: number, s: DynamicRigState) => void> = [];

  if (archetype === 'ut_snell' || archetype === 'paut_array' || archetype === 'tofd_diffraction' || archetype === 'acoustic_interface') {
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.55, 1.35), darkMetalMat);
    basePlate.position.y = -0.52;
    group.add(basePlate);

    const upperShell = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.48, 1.35), cutawayShellMat);
    upperShell.position.y = 0.02;
    group.add(upperShell);

    const weldCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 1.38, 16, 1, false, 0, Math.PI), steelMat);
    weldCrown.rotation.x = Math.PI / 2;
    weldCrown.rotation.z = Math.PI / 2;
    weldCrown.position.set(0.35, 0.27, 0);
    group.add(weldCrown);

    const defect = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 1), flawMat);
    defect.position.set(0.35, -0.22, 0);
    group.add(defect);

    const probeGroup = new THREE.Group();
    const wedge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.34), accentMat);
    probeGroup.add(wedge);

    const cableNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.32, 12), steelMat);
    cableNeck.position.set(-0.08, 0.24, 0);
    probeGroup.add(cableNeck);

    probeGroup.position.set(-0.75, 0.4, 0);
    group.add(probeGroup);

    const beamCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.25, 24, 1, true), waveShader);
    beamCone.position.set(-0.12, -0.15, 0);
    beamCone.rotation.z = 0.72;
    group.add(beamCone);

    let rxProbe: THREE.Mesh | null = null;
    if (archetype === 'tofd_diffraction') {
      rxProbe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.25, 0.32), new THREE.MeshStandardMaterial({ color: secondaryColor, emissive: secondaryColor, emissiveIntensity: 0.4 }));
      rxProbe.position.set(0.95, 0.4, 0);
      group.add(rxProbe);
    }

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      upperShell.position.y = 0.02 + cut * 0.65;
      cutawayShellMat.opacity = Math.max(0.14, 0.72 - cut * 0.55);
      const scanOffset = (s.timeProgress01 - 0.5) * 0.75;
      probeGroup.position.x = -0.75 + scanOffset;
      probeGroup.position.y = 0.4 + cut * 0.65;
      const radAngle = ((s.angleDeg || 45) * Math.PI) / 180;
      beamCone.rotation.z = Math.min(1.18, Math.max(0.28, radAngle * 0.78));
      beamCone.position.x = probeGroup.position.x + Math.sin(beamCone.rotation.z) * 0.62;
      defect.scale.setScalar(1 + 0.16 * Math.sin(elapsed * 4.5));
      if (rxProbe) {
        rxProbe.position.y = 0.4 + cut * 0.65;
      }
    });
  } else if (archetype === 'pt_capillary' || archetype === 'mt_flux' || archetype === 'vt_optics' || archetype === 'weld_flaw') {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.65, 1.4), steelMat);
    slab.position.y = -0.45;
    group.add(slab);

    const upperOverlay = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.18, 1.4), cutawayShellMat);
    upperOverlay.position.y = -0.02;
    group.add(upperOverlay);

    const weldSeam = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 1.42, 14, 1, false, 0, Math.PI), darkMetalMat);
    weldSeam.rotation.x = Math.PI / 2;
    weldSeam.position.y = 0.08;
    group.add(weldSeam);

    const crackGlow = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.75), flawMat);
    crackGlow.position.set(0, -0.1, 0);
    group.add(crackGlow);

    const actuator = new THREE.Group();
    if (archetype === 'mt_flux') {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.18, 0.24), darkMetalMat);
      bar.position.y = 0.55;
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.45, 0.24), accentMat);
      legL.position.set(-0.48, 0.32, 0);
      const legR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.45, 0.24), accentMat);
      legR.position.set(0.48, 0.32, 0);
      actuator.add(bar, legL, legR);
    } else {
      const lampHead = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.38, 20), accentMat);
      lampHead.position.y = 0.58;
      actuator.add(lampHead);
    }
    group.add(actuator);

    const fieldCone = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.88, 28, 1, true), waveShader);
    fieldCone.position.y = 0.15;
    group.add(fieldCone);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      upperOverlay.position.y = -0.02 + cut * 0.58;
      cutawayShellMat.opacity = Math.max(0.15, 0.65 - cut * 0.45);
      actuator.position.x = Math.sin(s.timeProgress01 * Math.PI * 2) * 0.45;
      actuator.position.y = cut * 0.35;
      fieldCone.position.x = actuator.position.x;
      crackGlow.scale.y = 0.7 + s.timeProgress01 * 0.75;
      crackGlow.material.emissiveIntensity = 0.6 + 0.4 * Math.sin(elapsed * 4);
    });
  } else if (archetype === 'rt_shielding' || archetype === 'safety_alara') {
    const projector = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.75, 24), darkMetalMat);
    projector.rotation.z = Math.PI / 2;
    projector.position.set(-1.15, 0.15, 0);
    group.add(projector);

    const capsule = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 20), flawMat);
    capsule.position.set(-0.7, 0.15, 0);
    group.add(capsule);

    const shieldBarrier = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.35, 1.45), cutawayShellMat);
    shieldBarrier.position.set(0.05, -0.05, 0);
    group.add(shieldBarrier);

    const detectorFilm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.1, 1.2), accentMat);
    detectorFilm.position.set(1.05, -0.05, 0);
    group.add(detectorFilm);

    const rayCone = new THREE.Mesh(new THREE.ConeGeometry(0.64, 1.8, 28, 1, true), waveShader);
    rayCone.rotation.z = -Math.PI / 2;
    rayCone.position.set(0.18, 0.15, 0);
    group.add(rayCone);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      shieldBarrier.position.z = cut * 0.85;
      cutawayShellMat.opacity = Math.max(0.18, 0.65 - cut * 0.4);
      capsule.position.x = -0.82 + Math.min(0.65, s.timeProgress01 * 0.85);
      capsule.scale.setScalar(1 + 0.22 * Math.sin(elapsed * 5));
      ring.scale.setScalar(0.85 + s.intensity01 * 0.35);
    });
  } else if (archetype === 'et_coil') {
    const conductorPlate = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.45, 1.35), cutawayShellMat);
    conductorPlate.position.y = -0.45;
    group.add(conductorPlate);

    const eddyRings = [0.28, 0.52, 0.78].map((radius, idx) => {
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.028, 12, 36),
        new THREE.MeshStandardMaterial({
          color: idx === 0 ? accentColor : secondaryColor,
          emissive: idx === 0 ? accentColor : secondaryColor,
          emissiveIntensity: 0.7 - idx * 0.15,
        })
      );
      torus.rotation.x = Math.PI / 2;
      torus.position.y = -0.22 - idx * 0.12;
      group.add(torus);
      return torus;
    });

    const coilBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.62, 24), darkMetalMat);
    coilBody.position.y = 0.32;
    group.add(coilBody);

    const coilWindings = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.045, 14, 32), accentMat);
    coilWindings.rotation.x = Math.PI / 2;
    coilWindings.position.y = 0.08;
    group.add(coilWindings);

    const crackBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.25, 0.8), flawMat);
    crackBar.position.set(0.35, -0.35, 0);
    group.add(crackBar);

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
  } else if (archetype === 'materials_lattice' || archetype === 'pwht_thermal' || archetype === 'welding_wps') {
    const unitPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 2.2, 28, 1, true), cutawayShellMat);
    unitPipe.rotation.z = Math.PI / 2;
    unitPipe.position.y = -0.08;
    group.add(unitPipe);

    const innerWeldBand = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.08, 14, 32), flawMat);
    innerWeldBand.rotation.y = Math.PI / 2;
    innerWeldBand.position.y = -0.08;
    group.add(innerWeldBand);

    const latticeNodes: THREE.Mesh[] = [];
    for (let x = -0.4; x <= 0.4; x += 0.4) {
      for (let y = -0.4; y <= 0.4; y += 0.4) {
        const node = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), accentMat);
        node.position.set(x, y - 0.08, (x + y) * 0.25);
        group.add(node);
        latticeNodes.push(node);
      }
    }

    const thermalCone = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.3, 24, 1, true), waveShader);
    thermalCone.position.y = 0.15;
    group.add(thermalCone);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      unitPipe.position.y = -0.08 + cut * 0.55;
      cutawayShellMat.opacity = Math.max(0.15, 0.65 - cut * 0.48);
      innerWeldBand.material.emissive.setHSL(0.05 + s.timeProgress01 * 0.08, 0.9, 0.48);
      latticeNodes.forEach((n, idx) => {
        const vib = 0.03 * Math.sin(elapsed * 5 + idx);
        n.scale.setScalar(1 + 0.18 * s.timeProgress01 + vib);
      });
    });
  } else if (archetype === 'ae_vessel' || archetype === 'lt_vacuum' || archetype === 'corrosion_pipe' || archetype === 'coating_dewpoint' || archetype === 'rbi_ffs') {
    const vesselBody = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 2.3, 32, 1, false), cutawayShellMat);
    vesselBody.rotation.z = Math.PI / 2;
    vesselBody.position.y = -0.08;
    group.add(vesselBody);

    const saddleL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.35, 1.15), darkMetalMat);
    saddleL.position.set(-0.75, -0.62, 0);
    const saddleR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.35, 1.15), darkMetalMat);
    saddleR.position.set(0.75, -0.62, 0);
    group.add(saddleL, saddleR);

    const activeZone = new THREE.Mesh(new THREE.SphereGeometry(0.22, 22, 22), flawMat);
    activeZone.position.set(0.15, -0.1, 0);
    group.add(activeZone);

    const probeNode = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), accentMat);
    probeNode.position.set(-0.4, 0.65, 0);
    group.add(probeNode);

    const auraWave = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.03, 12, 32), accentMat);
    auraWave.position.set(0.15, -0.1, 0);
    group.add(auraWave);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      cutawayShellMat.opacity = Math.max(0.14, 0.65 - cut * 0.5);
      vesselBody.position.y = -0.08 + cut * 0.38;
      activeZone.scale.setScalar(0.85 + s.timeProgress01 * 0.65 + 0.1 * Math.sin(elapsed * 4));
      auraWave.scale.setScalar(0.8 + ((elapsed * 0.6 + s.timeProgress01) % 1) * 0.9);
      probeNode.position.x = (s.timeProgress01 - 0.5) * 1.4;
      probeNode.position.y = 0.65 + cut * 0.38;
    });
  } else {
    // irt_thermal, measurement_cal, qaqc_itp
    const baseBlock = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.42, 1.35), darkMetalMat);
    baseBlock.position.y = -0.5;
    group.add(baseBlock);

    const pillars = [-0.75, 0, 0.75].map((xPos, idx) => {
      const h = 0.45 + idx * 0.25;
      const p = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, h, 0.55),
        idx === 1 ? flawMat : idx === 2 ? accentMat : steelMat
      );
      p.position.set(xPos, -0.3 + h / 2, 0);
      group.add(p);
      return p;
    });

    const scannerHead = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.28, 0.42), cutawayShellMat);
    scannerHead.position.y = 0.78;
    group.add(scannerHead);

    const beam = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.95, 24, 1, true), waveShader);
    beam.position.y = 0.28;
    group.add(beam);

    updaters.push((elapsed, s) => {
      const cut = s.cutawayPct / 100;
      scannerHead.position.y = 0.78 + cut * 0.45;
      scannerHead.position.x = (s.timeProgress01 - 0.5) * 1.35;
      beam.position.x = scannerHead.position.x;
      pillars.forEach((p, idx) => {
        p.scale.y = 1 + (idx === 1 ? s.timeProgress01 * 0.35 : 0.08 * Math.sin(elapsed * 3 + idx));
      });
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
      lastTime = now;

      const s = dynamicRef.current;
      renderer?.setClearColor(0x050816, s.backdropMode === 'camera' ? 0 : 0.85);
      const scaleVal = (s.arScalePct || 100) / 100;
      rootPivot.scale.setScalar(scaleVal);
      rootPivot.rotation.y = ((s.arRotationDeg || 0) * Math.PI) / 180;
      rig.update(now * 0.001, s);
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
    // Interactive 3D Isometric / Cutaway Hologram Fallback for JSDOM & WebGL-restricted devices
    const pct = Math.round(timeProgress01 * 100);
    const liftY = Math.round((cutawayPct / 100) * 26);
    const scaleFactor = (arScalePct / 100).toFixed(2);
    return (
      <div
        data-testid="book-sim-3d-fallback"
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
          {/* Isometric Specimen Lower Slab */}
          <polygon
            points="90,145 230,105 370,145 230,185"
            fill="#0f172a"
            stroke={config.accentHex}
            strokeWidth="1.5"
          />
          {/* Cutaway Upper Exploded Shell */}
          <polygon
            points={`95,${115 - liftY} 230,${75 - liftY} 365,${115 - liftY} 230,${155 - liftY}`}
            fill={`url(#holo-${config.id})`}
            stroke={config.accentHex}
            strokeOpacity={0.75}
            strokeWidth="1.4"
          />
          {/* Moving Sensor / Source / Probe along 4D Timeline */}
          <g transform={`translate(${125 + pct * 2.1}, ${76 - liftY * 0.6})`}>
            <rect x="-18" y="-12" width="36" height="20" rx="5" fill={config.accentHex} fillOpacity="0.88" stroke="#ffffff" strokeWidth="1" />
            <line x1="0" y1="8" x2="18" y2="62" stroke={config.secondaryHex} strokeWidth="2.4" strokeDasharray="4 3" />
          </g>
          {/* Internal Defect / Energy Core */}
          <circle cx="235" cy="142" r={8 + timeProgress01 * 5} fill="#f43f5e" fillOpacity="0.72" stroke="#fda4af" strokeWidth="1.5" />
          <text x="230" y="218" fill="#cbd5e1" fontSize="11" fontFamily="monospace" textAnchor="middle">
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
