import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Box,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Layers,
  RotateCcw,
  Ruler,
  Scissors,
  Sliders,
} from 'lucide-react';
import { Language } from '../../../types';
import {
  ComprehensiveDefectSpec,
  UltrasonicWaveMode,
} from '../../../data/utWeldDefectsCatalog';

export interface WeldFlaw3DOrientationViewerProps {
  language: Language;
  specimenGeometry: 'flat' | 'curved';
  pipeOuterDiameterMm: number;
  plateThicknessMm: number;
  capWidthMm: number;
  flaw: ComprehensiveDefectSpec;
  flawDepthMm: number;
  flawLengthMm: number;
  flawHeightMm: number;
  probeIndexXmm: number;
  probeSeamYmm: number;
  beamAngleDeg: number;
  waveMode: UltrasonicWaveMode;
  isHit: boolean;
  activeLeg: number;
  codeLabel: string;
  isCodeReject: boolean;
  onSyncDefaultSizing?: (widthMm: number, volumeMm3: number) => void;
}

type CameraPreset = 'iso' | 'cross_section' | 'top' | 'end';
type SectionMode = 'full' | 'cutaway' | 'xray';

function getDefaultWidthMm(flaw: ComprehensiveDefectSpec, heightMm: number): number {
  if (flaw.category === 'Volumetric') {
    if (flaw.id === 'isolated_pore') return Math.max(0.8, Number((heightMm * 0.95).toFixed(1)));
    if (flaw.id === 'tungsten_inclusion') return Math.max(0.8, Number((heightMm * 0.9).toFixed(1)));
    if (flaw.id === 'porosity_cluster') return Math.max(2.0, Number((heightMm * 1.15).toFixed(1)));
    return Math.max(1.2, Number((heightMm * 0.85).toFixed(1)));
  }
  if (flaw.id === 'base_lamination') return Math.max(4.0, Number((flaw.lengthMm * 0.65).toFixed(1)));
  if (flaw.id === 'toe_undercut' || flaw.id === 'root_concavity') return 2.2;
  if (flaw.id === 'incomplete_penetration' || flaw.id === 'lack_of_fusion' || flaw.id === 'interpass_lof' || flaw.id === 'root_lof') {
    return 0.8;
  }
  return 0.4; // Planar cracks
}

function getDefaultTiltDeg(flaw: ComprehensiveDefectSpec): number {
  switch (flaw.id) {
    case 'lack_of_fusion':
    case 'interpass_lof':
      return 30;
    case 'haz_underbead_crack':
      return 22;
    case 'toe_undercut':
      return 12;
    case 'base_lamination':
    case 'root_concavity':
      return 90;
    case 'root_crack':
      return 4;
    case 'incomplete_penetration':
    case 'root_lof':
      return 0;
    default:
      return flaw.category === 'Planar' ? 10 : 0;
  }
}

function getFlawColorHex(flaw: ComprehensiveDefectSpec, isHit: boolean): number {
  if (isHit) return 0xf43f5e; // Vivid crimson when actively detected
  if (flaw.family === 'cracks') return 0xef4444;
  if (flaw.family === 'fusion_penetration') return 0xf59e0b;
  if (flaw.family === 'volumetric') return 0x38bdf8;
  return 0xa855f7;
}

function getFlawAccentCss(flaw: ComprehensiveDefectSpec, isHit: boolean): string {
  if (isHit) return '#fb7185';
  if (flaw.family === 'cracks') return '#f87171';
  if (flaw.family === 'fusion_penetration') return '#fbbf24';
  if (flaw.family === 'volumetric') return '#38bdf8';
  return '#c084fc';
}

function detectSoftwareWebGL(renderer: THREE.WebGLRenderer): boolean {
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) {
      const str = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? '');
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(str);
    }
  } catch {
    // Ignore extension lookup errors
  }
  return false;
}

function createBrushedSteelTexture(maxAnisotropy: number, darkTone: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = darkTone ? '#475569' : '#7b8a9e';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const alpha = 0.04 + ((y * 17) % 10) * 0.008;
      ctx.fillStyle = y % 4 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(15,23,42,${alpha * 1.4})`;
      ctx.fillRect(0, y, 256, 1);
    }
    for (let i = 0; i < 180; i++) {
      const x = (i * 73) % 256;
      const y = (i * 41) % 256;
      const w = 18 + (i % 45);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(226,232,240,0.06)' : 'rgba(15,23,42,0.09)';
      ctx.fillRect(x, y, w, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.max(1, maxAnisotropy);
  return tex;
}

function createCalloutSprite(
  label: string,
  sublabel: string,
  accentCss: string,
  maxAnisotropy: number,
  disposables: Array<{ dispose: () => void }>
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 104;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.92)';
    ctx.strokeStyle = accentCss;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(6, 6, canvas.width - 12, canvas.height - 12, 14);
    } else {
      ctx.rect(6, 6, canvas.width - 12, canvas.height - 12);
    }
    ctx.fill();
    ctx.stroke();

    ctx.font = '700 32px "JetBrains Mono", "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillStyle = '#f8fafc';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 22, sublabel ? 38 : 52);

    if (sublabel) {
      ctx.font = '600 22px "JetBrains Mono", "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillStyle = accentCss;
      ctx.fillText(sublabel, 22, 72);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.max(1, maxAnisotropy);
  tex.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.35, 0.64, 1);
  sprite.renderOrder = 999;
  disposables.push(tex, mat);
  return sprite;
}

function buildCurvedAnnularSectorGeometry(
  outerR: number,
  innerR: number,
  angleStart: number,
  angleEnd: number,
  zMin: number,
  zMax: number,
  bevelTopHalfX: number,
  bevelBotHalfX: number,
  side: 'left' | 'right' | 'weld',
  arcSegments = 28
): THREE.BufferGeometry {
  // Parametric sector in the XY plane extruded along Z (weld seam axis).
  // For 'left' (theta < 0), 'right' (theta > 0), and 'weld' fill (groove centered at theta = 0).
  const shape = new THREE.Shape();
  const safeOuter = Math.max(outerR, innerR + 0.15);

  const thetaForArcX = (xMm: number, radius: number) => Math.max(-0.92, Math.min(0.92, xMm / Math.max(1, radius)));

  if (side === 'weld') {
    const tTopL = -thetaForArcX(bevelTopHalfX, safeOuter);
    const tTopR = thetaForArcX(bevelTopHalfX, safeOuter);
    const tBotL = -thetaForArcX(bevelBotHalfX, innerR);
    const tBotR = thetaForArcX(bevelBotHalfX, innerR);
    const crownBump = (safeOuter - innerR) * 0.08;
    const rootBump = (safeOuter - innerR) * 0.04;

    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const th = tTopL + (tTopR - tTopL) * f;
      const r = safeOuter + Math.sin(f * Math.PI) * crownBump;
      const x = Math.sin(th) * r;
      const y = Math.cos(th) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const f = i / steps;
      const th = tBotL + (tBotR - tBotL) * f;
      const r = innerR - Math.sin(f * Math.PI) * rootBump;
      shape.lineTo(Math.sin(th) * r, Math.cos(th) * r);
    }
    shape.closePath();
  } else if (side === 'left') {
    const tTopEdge = -thetaForArcX(bevelTopHalfX, safeOuter);
    const tBotEdge = -thetaForArcX(bevelBotHalfX, innerR);
    for (let i = 0; i <= arcSegments; i++) {
      const th = angleStart + (tTopEdge - angleStart) * (i / arcSegments);
      const x = Math.sin(th) * safeOuter;
      const y = Math.cos(th) * safeOuter;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    for (let i = arcSegments; i >= 0; i--) {
      const th = angleStart + (tBotEdge - angleStart) * (i / arcSegments);
      shape.lineTo(Math.sin(th) * innerR, Math.cos(th) * innerR);
    }
    shape.closePath();
  } else {
    const tTopEdge = thetaForArcX(bevelTopHalfX, safeOuter);
    const tBotEdge = thetaForArcX(bevelBotHalfX, innerR);
    for (let i = 0; i <= arcSegments; i++) {
      const th = tTopEdge + (angleEnd - tTopEdge) * (i / arcSegments);
      const x = Math.sin(th) * safeOuter;
      const y = Math.cos(th) * safeOuter;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    for (let i = arcSegments; i >= 0; i--) {
      const th = tBotEdge + (angleEnd - tBotEdge) * (i / arcSegments);
      shape.lineTo(Math.sin(th) * innerR, Math.cos(th) * innerR);
    }
    shape.closePath();
  }

  const depth = Math.max(0.2, zMax - zMin);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 16,
  });
  geom.translate(0, 0, zMin);
  geom.computeVertexNormals();
  return geom;
}

function buildFlatPlateSectionGeometry(
  plateHalfWidth: number,
  thickness: number,
  bevelTopHalf: number,
  bevelBotHalf: number,
  zMin: number,
  zMax: number,
  side: 'left' | 'right' | 'weld'
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const topY = thickness / 2;
  const botY = -thickness / 2;
  const crown = thickness * 0.085;
  const root = thickness * 0.04;

  if (side === 'left') {
    shape.moveTo(-plateHalfWidth, topY);
    shape.lineTo(-bevelTopHalf, topY);
    shape.lineTo(-bevelBotHalf, botY);
    shape.lineTo(-plateHalfWidth, botY);
    shape.closePath();
  } else if (side === 'right') {
    shape.moveTo(bevelTopHalf, topY);
    shape.lineTo(plateHalfWidth, topY);
    shape.lineTo(plateHalfWidth, botY);
    shape.lineTo(bevelBotHalf, botY);
    shape.closePath();
  } else {
    shape.moveTo(-bevelTopHalf, topY);
    shape.quadraticCurveTo(0, topY + crown * 2, bevelTopHalf, topY);
    shape.lineTo(bevelBotHalf, botY);
    shape.quadraticCurveTo(0, botY - root * 2, -bevelBotHalf, botY);
    shape.closePath();
  }

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.2, zMax - zMin),
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  geom.translate(0, 0, zMin);
  geom.computeVertexNormals();
  return geom;
}

function buildFlawMeshGroup(
  flaw: ComprehensiveDefectSpec,
  lenScene: number,
  heightScene: number,
  widthScene: number,
  colorHex: number,
  disposables: Array<{ dispose: () => void }>
): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.42,
    metalness: flaw.id === 'tungsten_inclusion' ? 0.92 : flaw.category === 'Volumetric' ? 0.28 : 0.45,
    roughness: flaw.id === 'porosity_cluster' || flaw.id === 'isolated_pore' ? 0.25 : 0.42,
    side: THREE.DoubleSide,
  });
  disposables.push(mat);

  if (flaw.id === 'porosity_cluster' || flaw.id === 'wormhole_porosity') {
    const count = flaw.id === 'porosity_cluster' ? 9 : 6;
    const baseSphere = new THREE.SphereGeometry(Math.max(0.055, Math.min(heightScene, widthScene) * 0.28), 14, 12);
    disposables.push(baseSphere);
    for (let i = 0; i < count; i++) {
      const f = i / Math.max(1, count - 1) - 0.5;
      const m = new THREE.Mesh(baseSphere, mat);
      if (flaw.id === 'wormhole_porosity') {
        m.position.set(
          Math.sin(i * 1.4) * widthScene * 0.12,
          f * heightScene * 0.72,
          Math.cos(i * 1.1) * lenScene * 0.18
        );
        m.scale.set(0.85, 1.45, 0.85);
      } else {
        m.position.set(
          Math.sin(i * 2.1) * widthScene * 0.36,
          Math.cos(i * 1.7) * heightScene * 0.32,
          f * lenScene * 0.78
        );
        const s = 0.65 + (i % 3) * 0.28;
        m.scale.setScalar(s);
      }
      group.add(m);
    }
    return group;
  }

  if (flaw.id === 'isolated_pore' || flaw.id === 'tungsten_inclusion') {
    const geom =
      flaw.id === 'tungsten_inclusion'
        ? new THREE.OctahedronGeometry(0.5, 1)
        : new THREE.SphereGeometry(0.5, 20, 16);
    geom.scale(widthScene, heightScene, lenScene);
    const mesh = new THREE.Mesh(geom, mat);
    disposables.push(geom);
    group.add(mesh);
    return group;
  }

  if (flaw.id === 'slag_inclusion') {
    const geom = new THREE.DodecahedronGeometry(0.5, 0);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const jitter = 0.82 + 0.34 * Math.abs(Math.sin(vx * 7 + vy * 5 + vz * 3));
      pos.setXYZ(i, vx * widthScene * jitter, vy * heightScene * jitter, vz * lenScene * jitter);
    }
    geom.computeVertexNormals();
    const mesh = new THREE.Mesh(geom, mat);
    disposables.push(geom);
    group.add(mesh);
    return group;
  }

  if (flaw.family === 'cracks') {
    // Jagged branched planar fissure ribbon
    const shape = new THREE.Shape();
    const halfH = Math.max(0.08, heightScene / 2);
    const halfL = Math.max(0.14, lenScene / 2);
    const teeth = 8;
    for (let i = 0; i <= teeth; i++) {
      const f = i / teeth;
      const z = -halfL + f * lenScene;
      const y = halfH * (0.68 + 0.32 * Math.sin(f * Math.PI) + (i % 2 === 0 ? 0.14 : -0.14));
      if (i === 0) shape.moveTo(z, y);
      else shape.lineTo(z, y);
    }
    for (let i = teeth; i >= 0; i--) {
      const f = i / teeth;
      const z = -halfL + f * lenScene;
      const y = -halfH * (0.68 + 0.32 * Math.sin(f * Math.PI) + (i % 2 === 1 ? 0.14 : -0.1));
      shape.lineTo(z, y);
    }
    shape.closePath();

    const crackThick = Math.max(0.03, Math.min(0.12, widthScene));
    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: crackThick,
      bevelEnabled: false,
    });
    geom.translate(0, 0, -crackThick / 2);
    geom.rotateY(Math.PI / 2); // Align fissure plane along Z (weld seam)
    geom.computeVertexNormals();
    const mesh = new THREE.Mesh(geom, mat);
    disposables.push(geom);
    group.add(mesh);

    // Highlighted tip diffraction ridge line
    const tipGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, halfH * 0.9, -halfL * 0.92),
      new THREE.Vector3(0, halfH * 0.98, 0),
      new THREE.Vector3(0, halfH * 0.88, halfL * 0.92),
    ]);
    const tipMat = new THREE.LineBasicMaterial({ color: 0xfef08a });
    disposables.push(tipGeo, tipMat);
    group.add(new THREE.Line(tipGeo, tipMat));
    return group;
  }

  // Planar Lack of Fusion / Incomplete Penetration / Lamination / Undercut
  const geom = new THREE.BoxGeometry(
    Math.max(0.04, widthScene),
    Math.max(0.05, heightScene),
    Math.max(0.12, lenScene)
  );
  const mesh = new THREE.Mesh(geom, mat);
  disposables.push(geom);
  group.add(mesh);
  return group;
}

function disposeObjectTree(root: THREE.Object3D, extraDisposables: Array<{ dispose: () => void }>) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.LineSegments) {
      if (obj.geometry) obj.geometry.dispose();
      const mat = obj.material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else if (mat) mat.dispose();
    } else if (obj instanceof THREE.Sprite) {
      if (obj.material.map) obj.material.map.dispose();
      obj.material.dispose();
    }
  });
  for (const d of extraDisposables) {
    try {
      d.dispose();
    } catch {
      // Ignore already disposed resources
    }
  }
  extraDisposables.length = 0;
}

export const WeldFlaw3DOrientationViewer: React.FC<WeldFlaw3DOrientationViewerProps> = ({
  language,
  specimenGeometry,
  pipeOuterDiameterMm,
  plateThicknessMm,
  capWidthMm,
  flaw,
  flawDepthMm,
  flawLengthMm,
  flawHeightMm,
  probeIndexXmm,
  probeSeamYmm,
  beamAngleDeg,
  waveMode,
  isHit,
  activeLeg,
  codeLabel,
  isCodeReject,
}) => {
  const isAr = language === 'ar';
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const specimenGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const clippingPlaneRef = useRef<THREE.Plane>(new THREE.Plane(new THREE.Vector3(0, 0, -1), 100));
  const disposablesRef = useRef<Array<{ dispose: () => void }>>([]);
  const isSoftwareGlRef = useRef<boolean>(false);
  const reducedMotionRef = useRef<boolean>(false);
  const cameraGoalRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3; active: boolean }>({
    pos: new THREE.Vector3(6.8, 4.6, 8.6),
    target: new THREE.Vector3(0, 0.2, 0),
    active: false,
  });

  // Live orientation & cutaway interpolation goals (zero geometry rebuild on slider drag!)
  const orientationRef = useRef<{
    currentTiltRad: number;
    targetTiltRad: number;
    currentYawRad: number;
    targetYawRad: number;
    isAnimating: boolean;
  }>({
    currentTiltRad: (getDefaultTiltDeg(flaw) * Math.PI) / 180,
    targetTiltRad: (getDefaultTiltDeg(flaw) * Math.PI) / 180,
    currentYawRad: ((flaw.recommendedSkewDeg || 0) * Math.PI) / 180,
    targetYawRad: ((flaw.recommendedSkewDeg || 0) * Math.PI) / 180,
    isAnimating: false,
  });

  const cutawayRef = useRef<{
    currentZ: number;
    targetZ: number;
    zHalf: number;
  }>({
    currentZ: -2.9 + (58 / 100) * 5.8,
    targetZ: -2.9 + (58 / 100) * 5.8,
    zHalf: 2.9,
  });

  // References to animated scene objects mutated in place at 60fps inside renderLoop
  const animObjectsRef = useRef<{
    flawAnchor: THREE.Group | null;
    echoArrow: THREE.ArrowHelper | null;
    normalArrow: THREE.ArrowHelper | null;
    beamUnit: THREE.Vector3;
    beamLen: number;
    isHit: boolean;
    isVolumetric: boolean;
    sectionMode: SectionMode;
    cutPlane: THREE.Mesh | null;
    cutFrame: THREE.Line | null;
    cageLine: THREE.LineSegments | null;
    accentColorHex: number;
  }>({
    flawAnchor: null,
    echoArrow: null,
    normalArrow: null,
    beamUnit: new THREE.Vector3(-0.7, -0.7, 0).normalize(),
    beamLen: 3.0,
    isHit: false,
    isVolumetric: false,
    sectionMode: 'cutaway',
    cutPlane: null,
    cutFrame: null,
    cageLine: null,
    accentColorHex: 0x67e8f9,
  });

  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [controlsOpen, setControlsOpen] = useState<boolean>(false);
  const [showVolumetricOverlay, setShowVolumetricOverlay] = useState<boolean>(true);
  const [showBeamVector, setShowBeamVector] = useState<boolean>(true);
  const [sectionMode, setSectionMode] = useState<SectionMode>('cutaway');
  const [cutawayPct, setCutawayPct] = useState<number>(58);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('iso');

  // Interactive flaw orientation & volumetric width state
  const [tiltDeg, setTiltDeg] = useState<number>(() => getDefaultTiltDeg(flaw));
  const [yawDeg, setYawDeg] = useState<number>(() => flaw.recommendedSkewDeg || 0);
  const [flawWidthMm, setFlawWidthMm] = useState<number>(() => getDefaultWidthMm(flaw, flawHeightMm));

  // Keep reduced-motion preference synced
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      reducedMotionRef.current = mq.matches;
      const onChange = (ev: MediaQueryListEvent) => {
        reducedMotionRef.current = ev.matches;
      };
      mq.addEventListener?.('change', onChange);
      return () => mq.removeEventListener?.('change', onChange);
    }
  }, []);

  // Push target tilt/yaw angles smoothly without rebuilding meshes
  useEffect(() => {
    orientationRef.current.targetTiltRad = (tiltDeg * Math.PI) / 180;
    orientationRef.current.targetYawRad = (yawDeg * Math.PI) / 180;
    orientationRef.current.isAnimating = true;
    if (reducedMotionRef.current) {
      orientationRef.current.currentTiltRad = orientationRef.current.targetTiltRad;
      orientationRef.current.currentYawRad = orientationRef.current.targetYawRad;
      orientationRef.current.isAnimating = false;
    }
  }, [tiltDeg, yawDeg]);

  // Push target cutaway Z position smoothly without rebuilding meshes
  useEffect(() => {
    const zHalf = cutawayRef.current.zHalf;
    cutawayRef.current.targetZ = sectionMode === 'cutaway' ? -zHalf + (cutawayPct / 100) * (zHalf * 2) : zHalf + 10;
    animObjectsRef.current.sectionMode = sectionMode;
    if (reducedMotionRef.current) {
      cutawayRef.current.currentZ = cutawayRef.current.targetZ;
    }
  }, [cutawayPct, sectionMode]);

  // Reset orientation defaults when defect type changes
  useEffect(() => {
    setTiltDeg(getDefaultTiltDeg(flaw));
    setYawDeg(flaw.recommendedSkewDeg || 0);
    setFlawWidthMm(getDefaultWidthMm(flaw, flaw.heightMm));
  }, [flaw.id, flaw.heightMm, flaw.recommendedSkewDeg, flaw]);

  // --- Exact Volumetric Defect Sizing & Acoustic Incidence Physics ---
  const volumetricStats = useMemo(() => {
    const L = Math.max(0.5, Number(flawLengthMm || flaw.lengthMm));
    const H = Math.max(0.3, Number(flawHeightMm || flaw.heightMm));
    const W = Math.max(0.2, Number(flawWidthMm));
    const isVolumetric = flaw.category === 'Volumetric';

    // Volumetric flaws modeled as triaxial ellipsoid (π/6 * L * W * H), planar as prismatic fissure envelope
    const volumeMm3 = isVolumetric ? (Math.PI / 6) * L * W * H : L * W * H;
    const eqSphereDiaMm = Math.cbrt((6 * volumeMm3) / Math.PI);

    const tiltRad = (tiltDeg * Math.PI) / 180;
    const yawRad = (yawDeg * Math.PI) / 180;
    const effThroughWallH = Math.max(0.2, H * Math.abs(Math.cos(tiltRad)) + W * Math.abs(Math.sin(tiltRad)));
    const remainingLigamentMm = Math.max(0, plateThicknessMm - (flawDepthMm + effThroughWallH / 2));
    const wallLossPct = Math.min(100, (effThroughWallH / Math.max(1, plateThicknessMm)) * 100);

    // Beam direction vector vs oriented flaw surface normal vector
    const beamRad = (beamAngleDeg * Math.PI) / 180;
    const bX = -Math.sin(beamRad);
    const bY = activeLeg === 2 ? Math.cos(beamRad) : -Math.cos(beamRad);
    const bZ = 0;

    // Local flaw normal starts along +X (facing probe side) and rotates by tilt (Z) and yaw (Y)
    let nX = Math.cos(tiltRad) * Math.cos(yawRad);
    let nY = Math.sin(tiltRad);
    let nZ = -Math.cos(tiltRad) * Math.sin(yawRad);
    const nMag = Math.hypot(nX, nY, nZ) || 1;
    nX /= nMag;
    nY /= nMag;
    nZ /= nMag;

    // Acoustic normal incidence angle: 0° means beam hits flaw face dead perpendicular (peak specular echo)
    const dotAbs = Math.min(1, Math.abs(bX * nX + bY * nY + bZ * nZ));
    const incidenceAngleDeg = (Math.acos(dotAbs) * 180) / Math.PI;
    const reflectionEfficiencyPct = isVolumetric
      ? Math.round((0.68 + 0.32 * dotAbs) * 100)
      : Math.round(Math.pow(dotAbs, 2.2) * 100);

    const aspectRatio = L / Math.max(0.2, H);

    return {
      L,
      H,
      W,
      isVolumetric,
      volumeMm3,
      eqSphereDiaMm,
      effThroughWallH,
      remainingLigamentMm,
      wallLossPct,
      incidenceAngleDeg,
      reflectionEfficiencyPct,
      aspectRatio,
    };
  }, [flaw, flawLengthMm, flawHeightMm, flawWidthMm, tiltDeg, yawDeg, plateThicknessMm, flawDepthMm, beamAngleDeg, activeLeg]);

  const applyCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    const dist = specimenGeometry === 'curved' ? 11.4 : 10.2;
    const target = new THREE.Vector3(0, 0.1, 0);
    const pos =
      preset === 'cross_section'
        ? new THREE.Vector3(0.15, 0.55, dist * 0.92)
        : preset === 'top'
        ? new THREE.Vector3(0.1, dist * 0.98, 1.4)
        : preset === 'end'
        ? new THREE.Vector3(dist * 0.98, 1.2, 0.2)
        : new THREE.Vector3(dist * 0.62, dist * 0.44, dist * 0.78);
    cameraGoalRef.current = { pos, target, active: true };
  };

  // --- One-time Three.js Scene / Renderer / OrbitControls Setup ---
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Pre-flight check so headless / jsdom environments fall back cleanly without throwing
    const probeCanvas = document.createElement('canvas');
    const probeGl =
      probeCanvas.getContext('webgl2') ||
      probeCanvas.getContext('webgl') ||
      probeCanvas.getContext('experimental-webgl');
    if (!probeGl || typeof (probeGl as WebGLRenderingContext).getExtension !== 'function') {
      setWebglReady(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const isSw = detectSoftwareWebGL(renderer);
    isSoftwareGlRef.current = isSw;
    renderer.setPixelRatio(isSw ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.localClippingEnabled = true;
    renderer.shadowMap.enabled = !isSw;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x060b17, 1);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 360;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-label', isAr ? 'عارض التوجيه ثلاثي الأبعاد للعيوب' : '3D Weld Flaw Orientation Viewer');
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060b17);
    scene.fog = new THREE.Fog(0x060b17, 18, 38);
    sceneRef.current = scene;

    // RoomEnvironment procedural IBL for realistic brushed steel reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(40, width / Math.max(1, height), 0.1, 100);
    camera.position.set(6.8, 4.6, 8.6);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSw;
    controls.dampingFactor = 0.07;
    controls.minDistance = 3.2;
    controls.maxDistance = 24;
    controls.target.set(0, 0.1, 0);
    controls.addEventListener('start', () => {
      cameraGoalRef.current.active = false;
    });
    controlsRef.current = controls;

    // Lighting rig: warm key + cool fill hemisphere + subtle steel rim light
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.1);
    keyLight.position.set(7.5, 10.5, 8.5);
    if (!isSw) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 30;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.85);
    rimLight.position.set(-8, 4.5, -7);
    scene.add(rimLight);

    // Subtle machined workshop floor grid
    const grid = new THREE.GridHelper(22, 22, 0x1e3a5f, 0x0f1f38);
    grid.position.y = -2.45;
    scene.add(grid);

    // Dedicated specimen group rebuilt cleanly on state changes
    const specimenGroup = new THREE.Group();
    scene.add(specimenGroup);
    specimenGroupRef.current = specimenGroup;

    // Handle ResizeObserver for responsive container fitting
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(200, entry.contentRect.width);
      const h = Math.max(200, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    ro.observe(container);

    // Smooth animation loop with zero GC pressure (camera + flaw tilt/yaw + echo ray + cutaway slice)
    const scratchNormal = new THREE.Vector3();
    const scratchReflected = new THREE.Vector3();
    const scratchNegBeam = new THREE.Vector3();
    const scratchColorEmerald = new THREE.Color(0x34d399);
    const scratchColorAmber = new THREE.Color(0xf59e0b);
    const scratchColorRose = new THREE.Color(0xfb7185);
    const scratchColorCyan = new THREE.Color(0x67e8f9);
    const scratchColorActive = new THREE.Color(0xfde047);

    let rafId = 0;
    let lastTime = performance.now();
    const renderLoop = (now: number) => {
      rafId = requestAnimationFrame(renderLoop);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (cameraGoalRef.current.active) {
        const lambda = isSw ? 12 : 6;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, cameraGoalRef.current.pos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, cameraGoalRef.current.pos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, cameraGoalRef.current.pos.z, lambda, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, cameraGoalRef.current.target.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, cameraGoalRef.current.target.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, cameraGoalRef.current.target.z, lambda, dt);
        if (camera.position.distanceTo(cameraGoalRef.current.pos) < 0.04) {
          cameraGoalRef.current.active = false;
        }
      }

      // Smoothly damp flaw through-wall tilt (Z) & weld-axis skew/yaw (Y)
      const orient = orientationRef.current;
      const animObjs = animObjectsRef.current;
      if (animObjs.flawAnchor) {
        const angLambda = reducedMotionRef.current ? 1000 : isSw ? 14 : 8.5;
        orient.currentTiltRad = THREE.MathUtils.damp(orient.currentTiltRad, orient.targetTiltRad, angLambda, dt);
        orient.currentYawRad = THREE.MathUtils.damp(orient.currentYawRad, orient.targetYawRad, angLambda, dt);

        const dTilt = Math.abs(orient.currentTiltRad - orient.targetTiltRad);
        const dYaw = Math.abs(orient.currentYawRad - orient.targetYawRad);
        const stillMoving = dTilt > 0.0012 || dYaw > 0.0012;
        if (!stillMoving) {
          orient.currentTiltRad = orient.targetTiltRad;
          orient.currentYawRad = orient.targetYawRad;
        }
        orient.isAnimating = stillMoving;

        animObjs.flawAnchor.rotation.order = 'YXZ';
        animObjs.flawAnchor.rotation.z = orient.currentTiltRad;
        animObjs.flawAnchor.rotation.y = -orient.currentYawRad;

        // Subtle angular motion highlight on bounding wireframe while actively orienting
        if (animObjs.cageLine && animObjs.cageLine.material instanceof THREE.LineBasicMaterial) {
          const motionFactor = Math.min(1, (dTilt + dYaw) * 2.5);
          animObjs.cageLine.material.color.lerpColors(scratchColorCyan, scratchColorActive, motionFactor * 0.65);
        }

        // Real-time reflected acoustic echo ray sweeps smoothly with instantaneous flaw normal
        if (animObjs.echoArrow) {
          scratchNormal.set(1, 0, 0).applyEuler(animObjs.flawAnchor.rotation).normalize();
          const inc = animObjs.beamUnit;
          const dot = inc.dot(scratchNormal);
          const dotAbs = Math.min(1, Math.abs(dot));
          const eff = animObjs.isVolumetric ? 0.68 + 0.32 * dotAbs : Math.pow(dotAbs, 2.2);

          if (animObjs.isHit && eff >= 0.55) {
            scratchNegBeam.copy(inc).negate();
            animObjs.echoArrow.setDirection(scratchNegBeam);
          } else {
            scratchReflected.copy(inc).addScaledVector(scratchNormal, -2 * dot).normalize();
            if (scratchReflected.y < -0.5) scratchReflected.y = -scratchReflected.y;
            animObjs.echoArrow.setDirection(scratchReflected);
          }

          const arrowLen = Math.max(0.85, Math.min(3.2, animObjs.beamLen * (0.35 + eff * 0.42)));
          animObjs.echoArrow.setLength(arrowLen, 0.26, 0.16);
          animObjs.echoArrow.setColor(
            eff >= 0.55 ? scratchColorEmerald : eff >= 0.28 ? scratchColorAmber : scratchColorRose
          );
        }
      }

      // Smoothly damp cutaway cross-section plane Z slice
      const cut = cutawayRef.current;
      if (animObjs.sectionMode === 'cutaway') {
        const cutLambda = reducedMotionRef.current ? 1000 : isSw ? 16 : 10;
        cut.currentZ = THREE.MathUtils.damp(cut.currentZ, cut.targetZ, cutLambda, dt);
        if (Math.abs(cut.currentZ - cut.targetZ) < 0.004) cut.currentZ = cut.targetZ;
        clippingPlaneRef.current.constant = cut.currentZ;
        if (animObjs.cutPlane) animObjs.cutPlane.position.z = cut.currentZ;
        if (animObjs.cutFrame) animObjs.cutFrame.position.z = cut.currentZ;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(renderLoop);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeObjectTree(specimenGroup, disposablesRef.current);
      controls.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- Rebuild Procedural Specimen, Oriented Flaw, Volumetric Cage & Beam Overlay ---
  useEffect(() => {
    const group = specimenGroupRef.current;
    const renderer = rendererRef.current;
    if (!group || !renderer) return;

    disposeObjectTree(group, disposablesRef.current);
    const disposables = disposablesRef.current;
    const maxAniso = renderer.capabilities.getMaxAnisotropy?.() || 1;

    // Unified world scale (mm -> scene units)
    const scale = 0.088;
    const tScene = Math.max(1.25, plateThicknessMm * scale);
    const zHalf = 2.9; // Specimen weld length shown (~66 mm)
    const bevelTopHalfMm = capWidthMm / 2;
    const bevelBotHalfMm = Math.max(1.4, capWidthMm * 0.14);

    // Cutaway plane along weld seam Z axis (damped smoothly inside renderLoop)
    cutawayRef.current.zHalf = zHalf;
    const cutTargetZ = sectionMode === 'cutaway' ? -zHalf + (cutawayPct / 100) * (zHalf * 2) : zHalf + 10;
    cutawayRef.current.targetZ = cutTargetZ;
    if (sectionMode !== 'cutaway') cutawayRef.current.currentZ = cutTargetZ;
    const cutZ = sectionMode === 'cutaway' ? cutawayRef.current.currentZ : cutTargetZ;
    clippingPlaneRef.current.set(new THREE.Vector3(0, 0, -1), cutZ);
    const activeClips = sectionMode === 'cutaway' ? [clippingPlaneRef.current] : [];

    const steelTex = createBrushedSteelTexture(maxAniso, false);
    const weldTex = createBrushedSteelTexture(maxAniso, true);
    disposables.push(steelTex, weldTex);

    const isXray = sectionMode === 'xray';
    const plateMat = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      map: steelTex,
      metalness: isXray ? 0.25 : 0.78,
      roughness: isXray ? 0.2 : 0.34,
      clearcoat: 0.18,
      transparent: isXray,
      opacity: isXray ? 0.24 : 0.94,
      depthWrite: !isXray,
      clippingPlanes: activeClips,
      clipShadows: !isSoftwareGlRef.current,
      side: THREE.DoubleSide,
    });
    const weldMat = new THREE.MeshPhysicalMaterial({
      color: 0x526378,
      map: weldTex,
      metalness: isXray ? 0.2 : 0.66,
      roughness: isXray ? 0.25 : 0.48,
      transparent: isXray,
      opacity: isXray ? 0.18 : 0.88,
      depthWrite: !isXray,
      clippingPlanes: activeClips,
      side: THREE.DoubleSide,
    });
    const hazMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: isXray ? 0.16 : 0.26,
      depthWrite: false,
      clippingPlanes: activeClips,
      side: THREE.DoubleSide,
    });
    disposables.push(plateMat, weldMat, hazMat);

    // Coordinate mapping helper (xMm from weld center, depthMm from OD/top surface, seamOffsetMm along Z)
    let surfaceTopYAtWeld = tScene / 2;
    const outerRadiusMm = Math.max(40, pipeOuterDiameterMm / 2);
    const innerRadiusMm = Math.max(18, outerRadiusMm - plateThicknessMm);
    const pipeRScale = Math.min(0.068, 4.6 / outerRadiusMm); // Keep curved pipes comfortably framed

    const toScenePoint = (xMm: number, depthMm: number, zMm: number): THREE.Vector3 => {
      if (specimenGeometry === 'curved') {
        const theta = Math.max(-0.85, Math.min(0.85, xMm / outerRadiusMm));
        const rScene = (outerRadiusMm - depthMm) * pipeRScale;
        const centerOffsetY = -outerRadiusMm * pipeRScale + tScene * 0.15;
        return new THREE.Vector3(Math.sin(theta) * rScene, Math.cos(theta) * rScene + centerOffsetY, zMm * scale);
      }
      return new THREE.Vector3(xMm * scale, tScene / 2 - depthMm * scale, zMm * scale);
    };

    if (specimenGeometry === 'flat') {
      const plateHalfW = 4.9;
      const bTop = bevelTopHalfMm * scale;
      const bBot = bevelBotHalfMm * scale;
      const leftGeo = buildFlatPlateSectionGeometry(plateHalfW, tScene, bTop, bBot, -zHalf, zHalf, 'left');
      const rightGeo = buildFlatPlateSectionGeometry(plateHalfW, tScene, bTop, bBot, -zHalf, zHalf, 'right');
      const weldGeo = buildFlatPlateSectionGeometry(plateHalfW, tScene, bTop, bBot, -zHalf, zHalf, 'weld');
      disposables.push(leftGeo, rightGeo, weldGeo);

      const leftPlate = new THREE.Mesh(leftGeo, plateMat);
      const rightPlate = new THREE.Mesh(rightGeo, plateMat);
      const weldMesh = new THREE.Mesh(weldGeo, weldMat);
      leftPlate.castShadow = rightPlate.castShadow = !isSoftwareGlRef.current && !isXray;
      leftPlate.receiveShadow = rightPlate.receiveShadow = true;
      group.add(leftPlate, rightPlate, weldMesh);

      // Subtle HAZ boundary ribbons along both fusion lines
      const bevelLen = Math.hypot(bTop - bBot, tScene);
      const bevelAngle = Math.atan2(bTop - bBot, tScene);
      const hazGeo = new THREE.BoxGeometry(0.18, bevelLen, zHalf * 2);
      disposables.push(hazGeo);
      const hazL = new THREE.Mesh(hazGeo, hazMat);
      hazL.position.set(-(bTop + bBot) / 2 - 0.08, 0, 0);
      hazL.rotation.z = -bevelAngle;
      const hazR = new THREE.Mesh(hazGeo, hazMat);
      hazR.position.set((bTop + bBot) / 2 + 0.08, 0, 0);
      hazR.rotation.z = bevelAngle;
      group.add(hazL, hazR);
      surfaceTopYAtWeld = tScene / 2;
    } else {
      const outerS = outerRadiusMm * pipeRScale;
      const innerS = Math.max(outerS - tScene, innerRadiusMm * pipeRScale);
      const centerOffsetY = -outerS + tScene * 0.15;
      const halfArc = 0.66;
      const bTopMm = bevelTopHalfMm;
      const bBotMm = bevelBotHalfMm;

      const leftFixed = buildCurvedAnnularSectorGeometry(outerS, innerS, -halfArc, halfArc, -zHalf, zHalf, bTopMm * pipeRScale, bBotMm * pipeRScale, 'left');
      const rightFixed = buildCurvedAnnularSectorGeometry(outerS, innerS, -halfArc, halfArc, -zHalf, zHalf, bTopMm * pipeRScale, bBotMm * pipeRScale, 'right');
      const weldFixed = buildCurvedAnnularSectorGeometry(outerS, innerS, -halfArc, halfArc, -zHalf, zHalf, bTopMm * pipeRScale, bBotMm * pipeRScale, 'weld');
      disposables.push(leftFixed, rightFixed, weldFixed);

      const pipeGroup = new THREE.Group();
      pipeGroup.position.y = centerOffsetY;
      pipeGroup.add(new THREE.Mesh(leftFixed, plateMat), new THREE.Mesh(rightFixed, plateMat), new THREE.Mesh(weldFixed, weldMat));

      // Circumferential ID/OD reference guide lines
      const odArcPts: THREE.Vector3[] = [];
      const idArcPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 40; i++) {
        const th = -halfArc + (halfArc * 2 * i) / 40;
        odArcPts.push(new THREE.Vector3(Math.sin(th) * outerS, Math.cos(th) * outerS, zHalf + 0.03));
        idArcPts.push(new THREE.Vector3(Math.sin(th) * innerS, Math.cos(th) * innerS, zHalf + 0.03));
      }
      const arcLineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 });
      const odGeo = new THREE.BufferGeometry().setFromPoints(odArcPts);
      const idGeo = new THREE.BufferGeometry().setFromPoints(idArcPts);
      disposables.push(arcLineMat, odGeo, idGeo);
      pipeGroup.add(new THREE.Line(odGeo, arcLineMat), new THREE.Line(idGeo, arcLineMat));
      group.add(pipeGroup);
      surfaceTopYAtWeld = tScene * 0.15;
    }

    // Crisp glowing cyan cutaway plane outline frame when cutaway slice is active
    let cutFrameLine: THREE.Line | null = null;
    let cutPlaneMesh: THREE.Mesh | null = null;
    if (sectionMode === 'cutaway') {
      const frameW = specimenGeometry === 'curved' ? 9.2 : 10.1;
      const frameH = tScene + 0.9;
      // Built at local z=0 so renderLoop can translate position.z smoothly with zero rebuild
      const framePts = [
        new THREE.Vector3(-frameW / 2, surfaceTopYAtWeld + 0.35, 0),
        new THREE.Vector3(frameW / 2, surfaceTopYAtWeld + 0.35, 0),
        new THREE.Vector3(frameW / 2, surfaceTopYAtWeld - frameH, 0),
        new THREE.Vector3(-frameW / 2, surfaceTopYAtWeld - frameH, 0),
        new THREE.Vector3(-frameW / 2, surfaceTopYAtWeld + 0.35, 0),
      ];
      const cutFrameGeo = new THREE.BufferGeometry().setFromPoints(framePts);
      const cutFrameMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.78 });
      cutFrameLine = new THREE.Line(cutFrameGeo, cutFrameMat);
      cutFrameLine.position.z = cutZ;
      const cutPlaneGeo = new THREE.PlaneGeometry(frameW, frameH);
      const cutPlaneMat = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.06,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      cutPlaneMesh = new THREE.Mesh(cutPlaneGeo, cutPlaneMat);
      cutPlaneMesh.position.set(0, surfaceTopYAtWeld + 0.35 - frameH / 2, cutZ);
      disposables.push(cutFrameGeo, cutFrameMat, cutPlaneGeo, cutPlaneMat);
      group.add(cutFrameLine, cutPlaneMesh);
    }

    // --- Oriented 3D Defect Mesh & Volumetric Sizing Overlay ---
    const flawXmm = flaw.distanceFromWeldCenterMm;
    const flawZmm = Math.max(-24, Math.min(24, probeSeamYmm - 50));
    const flawCenter = toScenePoint(flawXmm, flawDepthMm, 0);
    // Keep flaw centered around seam Z=0 for clear framing relative to cutaway, shifted subtly for realism
    const seamOffsetZ = (flaw.centerYmm - 50) * 0.025;
    flawCenter.z = seamOffsetZ;

    const flawL = Math.max(0.5, Number(flawLengthMm || flaw.lengthMm));
    const flawH = Math.max(0.3, Number(flawHeightMm || flaw.heightMm));
    const flawW = Math.max(0.2, Number(flawWidthMm));
    const isVolumetricFlaw = flaw.category === 'Volumetric';
    const flawVolMm3 = isVolumetricFlaw ? (Math.PI / 6) * flawL * flawW * flawH : flawL * flawW * flawH;
    const flawEqDiaMm = Math.cbrt((6 * flawVolMm3) / Math.PI);
    const nomLigamentMm = Math.max(0, plateThicknessMm - (flawDepthMm + flawH / 2));

    const lenScene = Math.max(0.45, Math.min(4.8, flawL * scale * 1.15));
    const heightScene = Math.max(0.24, Math.min(tScene * 0.88, flawH * scale * 1.2));
    const widthScene = Math.max(0.08, Math.min(2.6, flawW * scale * 1.2));
    const flawHex = getFlawColorHex(flaw, isHit);
    const accentCss = getFlawAccentCss(flaw, isHit);

    const flawAnchor = new THREE.Group();
    flawAnchor.position.copy(flawCenter);
    flawAnchor.rotation.order = 'YXZ';
    // Start from interpolated angle so rapid rebuilds never snap or jerk
    flawAnchor.rotation.y = -orientationRef.current.currentYawRad;
    flawAnchor.rotation.z = orientationRef.current.currentTiltRad;

    const flawMeshGroup = buildFlawMeshGroup(flaw, lenScene, heightScene, widthScene, flawHex, disposables);
    flawAnchor.add(flawMeshGroup);

    // Volumetric Defect Sizing Overlay (3D bounding cage + translucent envelope + orthogonal dimension lines + badges)
    let cageLineRef: THREE.LineSegments | null = null;
    if (showVolumetricOverlay) {
      // 1. Translucent volumetric envelope
      const envGeo = isVolumetricFlaw
        ? new THREE.SphereGeometry(0.5, 22, 16)
        : new THREE.BoxGeometry(1, 1, 1);
      envGeo.scale(widthScene * 1.08, heightScene * 1.08, lenScene * 1.04);
      const envMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      });
      disposables.push(envGeo, envMat);
      flawAnchor.add(new THREE.Mesh(envGeo, envMat));

      // 2. Wireframe bounding box cage
      const boxRef = new THREE.BoxGeometry(widthScene * 1.14, heightScene * 1.14, lenScene * 1.08);
      const edgesGeo = new THREE.EdgesGeometry(boxRef);
      const edgesMat = new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.92 });
      boxRef.dispose();
      disposables.push(edgesGeo, edgesMat);
      cageLineRef = new THREE.LineSegments(edgesGeo, edgesMat);
      flawAnchor.add(cageLineRef);

      // 3. Orthogonal sizing bars (L emerald, Δh amber, W cyan)
      const hx = (widthScene * 1.14) / 2 + 0.18;
      const hy = (heightScene * 1.14) / 2 + 0.16;
      const hz = (lenScene * 1.08) / 2 + 0.16;

      const addDimAxis = (a: THREE.Vector3, b: THREE.Vector3, color: number) => {
        const g = new THREE.BufferGeometry().setFromPoints([a, b]);
        const m = new THREE.LineBasicMaterial({ color });
        disposables.push(g, m);
        flawAnchor.add(new THREE.Line(g, m));
      };

      // Length L along local Z
      addDimAxis(new THREE.Vector3(hx, hy, -lenScene / 2), new THREE.Vector3(hx, hy, lenScene / 2), 0x34d399);
      // Height Δh along local Y
      addDimAxis(new THREE.Vector3(hx, -heightScene / 2, hz), new THREE.Vector3(hx, heightScene / 2, hz), 0xfbbf24);
      // Width W along local X
      addDimAxis(new THREE.Vector3(-widthScene / 2, -hy, hz), new THREE.Vector3(widthScene / 2, -hy, hz), 0x38bdf8);

      // Callout badges floating clearly beside the bounding cage
      const volBadge = createCalloutSprite(
        `V=${flawVolMm3.toFixed(1)} mm³`,
        `D_eq=${flawEqDiaMm.toFixed(1)}mm · Lig=${nomLigamentMm.toFixed(1)}mm`,
        accentCss,
        maxAniso,
        disposables
      );
      volBadge.position.set(0, hy + 0.56, 0);
      flawAnchor.add(volBadge);

      const lenBadge = createCalloutSprite(
        `L=${flawL.toFixed(1)}mm`,
        `Δh=${flawH.toFixed(1)}mm · W=${flawW.toFixed(1)}mm`,
        '#67e8f9',
        maxAniso,
        disposables
      );
      lenBadge.position.set(hx + 1.08, 0, hz * 0.6);
      lenBadge.scale.set(2.05, 0.56, 1);
      flawAnchor.add(lenBadge);
    }

    // Flaw surface normal arrow (shows how tilt/skew rotates the specular reflection plane!)
    let normalArrowRef: THREE.ArrowHelper | null = null;
    if (showBeamVector) {
      normalArrowRef = new THREE.ArrowHelper(
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(0, 0, 0),
        1.25,
        0xfde047,
        0.24,
        0.15
      );
      flawAnchor.add(normalArrowRef);
    }

    group.add(flawAnchor);

    // --- Ultrasonic Probe + Translucent Perspex Wedge + Live Beam Vector ---
    const probePoint = toScenePoint(probeIndexXmm, 0, Math.max(-22, Math.min(22, flawZmm * 0.45)));
    probePoint.z = seamOffsetZ;
    const probeGroup = new THREE.Group();
    probeGroup.position.copy(probePoint);
    if (specimenGeometry === 'curved') {
      const theta = Math.max(-0.85, Math.min(0.85, probeIndexXmm / outerRadiusMm));
      probeGroup.rotation.z = -theta;
    }

    const wedgeGeo = new THREE.BoxGeometry(1.15, 0.52, 0.72);
    const wedgeMat = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.58,
      roughness: 0.16,
      metalness: 0.05,
      clearcoat: 0.85,
    });
    const wedgeMesh = new THREE.Mesh(wedgeGeo, wedgeMat);
    wedgeMesh.position.set(0.08, 0.26, 0);
    probeGroup.add(wedgeMesh);

    const bodyGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.78, 18);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.72, roughness: 0.3 });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.position.set(0.22, 0.64, 0);
    bodyMesh.rotation.z = -0.35;
    probeGroup.add(bodyMesh);

    const collarGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.25, 14);
    const collarMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, metalness: 0.85, roughness: 0.25 });
    const collarMesh = new THREE.Mesh(collarGeo, collarMat);
    collarMesh.position.set(0.38, 1.0, 0);
    collarMesh.rotation.z = -0.35;
    probeGroup.add(collarMesh);

    disposables.push(wedgeGeo, wedgeMat, bodyGeo, bodyMat, collarGeo, collarMat);
    group.add(probeGroup);

    let echoArrowRef: THREE.ArrowHelper | null = null;
    const beamUnitRef = new THREE.Vector3(-0.7, -0.7, 0).normalize();
    let beamLenRef = 3.0;

    if (showBeamVector) {
      const beamDir = new THREE.Vector3(flawCenter.x - probePoint.x, flawCenter.y - probePoint.y, flawCenter.z - probePoint.z);
      beamLenRef = Math.max(0.8, beamDir.length());
      beamUnitRef.copy(beamDir).normalize();

      // Translucent acoustic beam cone aimed from probe entry point toward the oriented flaw
      const coneGeo = new THREE.ConeGeometry(isHit ? 0.68 : 0.54, beamLenRef, 22, 1, true);
      coneGeo.translate(0, -beamLenRef / 2, 0);
      const coneMat = new THREE.MeshBasicMaterial({
        color: isHit ? 0x22d3ee : waveMode === 'longitudinal' ? 0x34d399 : 0x38bdf8,
        transparent: true,
        opacity: isHit ? 0.18 : 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const coneMesh = new THREE.Mesh(coneGeo, coneMat);
      coneMesh.position.copy(probePoint);
      coneMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), beamUnitRef);
      disposables.push(coneGeo, coneMat);
      group.add(coneMesh);

      // Centerline incident ray
      const rayGeo = new THREE.BufferGeometry().setFromPoints([probePoint.clone(), flawCenter.clone()]);
      const rayMat = new THREE.LineBasicMaterial({ color: isHit ? 0x67e8f9 : 0x38bdf8 });
      disposables.push(rayGeo, rayMat);
      group.add(new THREE.Line(rayGeo, rayMat));

      // Reflected echo arrow updated dynamically at 60fps in renderLoop as flaw tilts & yaws
      const flawNormalWorld = new THREE.Vector3(1, 0, 0).applyEuler(flawAnchor.rotation).normalize();
      const dot = beamUnitRef.dot(flawNormalWorld);
      const dotAbs = Math.min(1, Math.abs(dot));
      const effInit = isVolumetricFlaw ? 0.68 + 0.32 * dotAbs : Math.pow(dotAbs, 2.2);
      const reflectedDir = beamUnitRef.clone().sub(flawNormalWorld.clone().multiplyScalar(2 * dot)).normalize();
      if (reflectedDir.y < -0.5) reflectedDir.y = -reflectedDir.y;

      echoArrowRef = new THREE.ArrowHelper(
        isHit && effInit >= 0.55 ? beamUnitRef.clone().negate() : reflectedDir,
        flawCenter.clone(),
        Math.max(0.85, Math.min(3.2, beamLenRef * (0.35 + effInit * 0.42))),
        effInit >= 0.55 ? 0x34d399 : effInit >= 0.28 ? 0xf59e0b : 0xfb7185,
        0.26,
        0.16
      );
      group.add(echoArrowRef);
    }

    // Bind animated object refs for zero-rebuild 60fps damping in renderLoop
    animObjectsRef.current = {
      flawAnchor,
      echoArrow: echoArrowRef,
      normalArrow: normalArrowRef,
      beamUnit: beamUnitRef.clone(),
      beamLen: beamLenRef,
      isHit,
      isVolumetric: isVolumetricFlaw,
      sectionMode,
      cutPlane: cutPlaneMesh,
      cutFrame: cutFrameLine,
      cageLine: cageLineRef,
      accentColorHex: flawHex,
    };
  }, [
    specimenGeometry,
    pipeOuterDiameterMm,
    plateThicknessMm,
    capWidthMm,
    flaw,
    flawDepthMm,
    flawLengthMm,
    flawHeightMm,
    flawWidthMm,
    probeIndexXmm,
    probeSeamYmm,
    waveMode,
    isHit,
    sectionMode,
    showVolumetricOverlay,
    showBeamVector,
  ]);

  const statusTone = isCodeReject ? 'text-rose-400' : 'text-emerald-400';

  return (
    <section
      data-testid="weld-flaw-3d-orientation-viewer"
      dir={isAr ? 'rtl' : 'ltr'}
      className="rounded-2xl border border-cyan-500/40 bg-slate-950 overflow-hidden shadow-2xl"
    >
      {/* Clean Single Header Bar (Zero pulsing dots, crisp tabular telemetry) */}
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-900/90 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Box className="w-4 h-4 text-cyan-400 shrink-0" />
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-white leading-tight">
              {isAr
                ? 'عارض المقطع العرضي والتوجيه ثلاثي الأبعاد للعيوب مع قياس الحجم'
                : '3D Flaw Orientation Cross-Section & Volumetric Defect Sizing Overlay'}
            </h3>
            <p className="text-[10.5px] font-mono text-slate-400 tabular-nums">
              {specimenGeometry === 'curved'
                ? isAr
                  ? `أنبوب منحني OD=${pipeOuterDiameterMm}mm · t=${plateThicknessMm}mm · ${flaw.codeSymbol}`
                  : `CURVED PIPE OD=${pipeOuterDiameterMm}mm · t=${plateThicknessMm}mm · ${flaw.codeSymbol}`
                : isAr
                ? `لوح مسطح t=${plateThicknessMm}mm · زاوية=${beamAngleDeg}° · ${flaw.codeSymbol}`
                : `FLAT PLATE t=${plateThicknessMm}mm · BEAM=${beamAngleDeg}° · ${flaw.codeSymbol}`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono tabular-nums">
          <button
            type="button"
            aria-pressed={showVolumetricOverlay}
            onClick={() => setShowVolumetricOverlay((v) => !v)}
            className={`px-2.5 py-1 rounded-lg border text-[10.5px] font-bold transition cursor-pointer flex items-center gap-1 ${
              showVolumetricOverlay
                ? 'bg-cyan-950 text-cyan-300 border-cyan-500/60'
                : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            <Ruler className="w-3 h-3" />
            <span>{isAr ? 'شبكة التحجيم الحجمي' : 'Volumetric Overlay'}</span>
          </button>
          <span className={`font-black text-[11px] px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 ${statusTone}`}>
            {codeLabel}: {isCodeReject ? (isAr ? 'مرفوض' : 'REJECT') : isAr ? 'مقبول' : 'ACCEPT'}
          </span>
        </div>
      </div>

      {/* Volumetric Defect Sizing Telemetry Strip (Always crisp, non-overlapping) */}
      <div
        data-testid="volumetric-sizing-readout"
        className="px-4 py-2.5 border-b border-slate-800/80 bg-slate-950 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 font-mono text-[11px] tabular-nums"
      >
        <div>
          <span className="text-[9.5px] text-slate-400 block">
            {isAr ? 'الأبعاد (L × Δh × W)' : 'Envelope (L × Δh × W)'}
          </span>
          <span className="text-white font-bold">
            {volumetricStats.L.toFixed(1)}×{volumetricStats.H.toFixed(1)}×{volumetricStats.W.toFixed(1)} mm
          </span>
        </div>
        <div>
          <span className="text-[9.5px] text-slate-400 block">
            {isAr ? 'حجم العيب (Volume)' : 'Defect Volume'}
          </span>
          <span className="text-cyan-300 font-black">{volumetricStats.volumeMm3.toFixed(1)} mm³</span>
        </div>
        <div>
          <span className="text-[9.5px] text-slate-400 block">
            {isAr ? 'القطر المكافئ (D_eq)' : 'Equiv. Sphere (D_eq)'}
          </span>
          <span className="text-sky-300 font-bold">{volumetricStats.eqSphereDiaMm.toFixed(2)} mm</span>
        </div>
        <div>
          <span className="text-[9.5px] text-slate-400 block">
            {isAr ? 'السماكة المتبقية (Ligament)' : 'Remaining Ligament'}
          </span>
          <span
            className={`font-bold ${
              volumetricStats.remainingLigamentMm < plateThicknessMm * 0.25 ? 'text-rose-400' : 'text-emerald-300'
            }`}
          >
            {volumetricStats.remainingLigamentMm.toFixed(1)} mm ({(100 - volumetricStats.wallLossPct).toFixed(0)}%)
          </span>
        </div>
        <div>
          <span className="text-[9.5px] text-slate-400 block">
            {isAr ? 'زاوية السقوط على السطح' : 'Beam-Normal Incidence'}
          </span>
          <span className="text-amber-300 font-bold">{volumetricStats.incidenceAngleDeg.toFixed(1)}°</span>
        </div>
        <div>
          <span className="text-[9.5px] text-slate-400 block">
            {isAr ? 'كفاءة الارتداد الصوتي' : 'Acoustic Echo Factor'}
          </span>
          <span
            className={`font-black ${
              volumetricStats.reflectionEfficiencyPct >= 60
                ? 'text-emerald-400'
                : volumetricStats.reflectionEfficiencyPct >= 30
                ? 'text-amber-400'
                : 'text-rose-400'
            }`}
          >
            {volumetricStats.reflectionEfficiencyPct}%
          </span>
        </div>
      </div>

      {/* Dedicated Unobscured 3D Viewport Container */}
      <div className="relative bg-[#060b17] h-[300px] sm:h-[340px]">
        {webglReady ? (
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
        ) : (
          /* Graceful accessible fallback with smooth CSS-animated orientation gimbal */
          <div
            data-testid="weld-3d-fallback"
            className="w-full h-full flex flex-col items-center justify-center p-4 text-center font-mono text-xs text-slate-300 gap-3"
          >
            <div className="relative w-32 h-20 flex items-center justify-center border border-slate-800 rounded-xl bg-slate-900/50">
              <div
                data-testid="weld-3d-gimbal-flaw"
                style={{
                  transform: `perspective(240px) rotateY(${-yawDeg}deg) rotateZ(${tiltDeg}deg)`,
                }}
                className="w-12 h-8 border-2 border-cyan-400 bg-rose-500/30 rounded-sm transition-transform duration-300 ease-out flex items-center justify-center"
              >
                <Compass className="w-4 h-4 text-cyan-200" />
              </div>
            </div>
            <div className="font-bold text-white">
              {specimenGeometry === 'curved'
                ? isAr
                  ? `مقطع ثلاثي الأبعاد لأنبوب منحني (OD ${pipeOuterDiameterMm} مم × سمك ${plateThicknessMm} مم)`
                  : `Curved Pipe 3D Cross-Section (OD ${pipeOuterDiameterMm} mm × t ${plateThicknessMm} mm)`
                : isAr
                ? `مقطع ثلاثي الأبعاد للوح مسطح (سمك ${plateThicknessMm} مم)`
                : `Flat Plate 3D Cross-Section (t ${plateThicknessMm} mm)`}
            </div>
            <div className="text-[11px] text-cyan-300 tabular-nums">
              {flaw.name[language]} · Tilt {tiltDeg}° · Yaw {yawDeg}° · Cutaway {cutawayPct}% ·{' '}
              {volumetricStats.volumeMm3.toFixed(1)} mm³
            </div>
          </div>
        )}

        {/* Single Minimal Corner Hint (No backdrop-blur over WebGL) */}
        <div className="pointer-events-none absolute top-2.5 left-3 text-[10px] font-mono text-slate-400 bg-[#060b17]/90 border border-slate-800 px-2 py-1 rounded">
          {isAr
            ? `اسحب للتدوير · α=${tiltDeg}° · β=${yawDeg}° · ${volumetricStats.isVolumetric ? 'حجمي' : 'مستوي'}`
            : `Drag to orbit · α=${tiltDeg}° · β=${yawDeg}° · ${volumetricStats.isVolumetric ? 'Volumetric' : 'Planar'}`}
        </div>
      </div>

      {/* Single Collapsible Bottom Control Dock (Clean, uncluttered default viewport) */}
      <div className="border-t border-slate-800 bg-slate-900/95">
        <button
          type="button"
          onClick={() => setControlsOpen((o) => !o)}
          aria-expanded={controlsOpen}
          className="w-full px-4 py-2 flex items-center justify-between text-[11px] font-mono font-bold text-slate-200 hover:bg-slate-800/70 transition cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              {controlsOpen
                ? isAr
                  ? 'إخفاء أدوات التوجيه والمقطع'
                  : 'Hide Orientation & Section Controls'
                : isAr
                ? 'إظهار أدوات التوجيه والمقطع (Tilt / Yaw / Cutaway / Cameras)'
                : 'Show Orientation & Section Controls (Tilt / Yaw / Cutaway / Cameras)'}
            </span>
          </span>
          {controlsOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {controlsOpen && (
          <div className="p-4 pt-3 border-t border-slate-800/80 space-y-3 text-[11px] font-mono">
            {/* Row 1: Camera Presets + Section Mode + Beam Toggle + Reset */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-slate-400 text-[10px] mr-1">{isAr ? 'الكاميرا:' : 'View:'}</span>
                {(
                  [
                    { id: 'iso', ar: 'منظوري', en: 'Iso' },
                    { id: 'cross_section', ar: 'مقطع عرضي', en: 'Cross-Section' },
                    { id: 'top', ar: 'علوي', en: 'Top' },
                    { id: 'end', ar: 'جانبي', en: 'End' },
                  ] as const
                ).map((cam) => (
                  <button
                    key={cam.id}
                    type="button"
                    aria-pressed={cameraPreset === cam.id}
                    onClick={() => applyCameraPreset(cam.id)}
                    className={`px-2 py-1 rounded border text-[10.5px] font-bold transition cursor-pointer ${
                      cameraPreset === cam.id
                        ? 'bg-cyan-600 text-white border-cyan-400'
                        : 'bg-slate-950 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    {isAr ? cam.ar : cam.en}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-slate-400 text-[10px] mr-1">{isAr ? 'القطع:' : 'Mode:'}</span>
                {(
                  [
                    { id: 'full', ar: 'كامل', en: 'Full', icon: Layers },
                    { id: 'cutaway', ar: 'مقطع', en: 'Cutaway', icon: Scissors },
                    { id: 'xray', ar: 'شفاف X-Ray', en: 'X-Ray', icon: Eye },
                  ] as const
                ).map((mode) => {
                  const Icon = mode.icon;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      aria-pressed={sectionMode === mode.id}
                      onClick={() => setSectionMode(mode.id)}
                      className={`px-2 py-1 rounded border text-[10.5px] font-bold transition cursor-pointer flex items-center gap-1 ${
                        sectionMode === mode.id
                          ? 'bg-amber-500 text-slate-950 border-amber-300'
                          : 'bg-slate-950 text-slate-300 border-slate-700 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                      <span>{isAr ? mode.ar : mode.en}</span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  aria-pressed={showBeamVector}
                  onClick={() => setShowBeamVector((v) => !v)}
                  className={`px-2 py-1 rounded border text-[10.5px] font-bold transition cursor-pointer ${
                    showBeamVector
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-500/60'
                      : 'bg-slate-950 text-slate-400 border-slate-700'
                  }`}
                >
                  {isAr ? 'متجه الشعاع' : 'Beam Vector'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setTiltDeg(getDefaultTiltDeg(flaw));
                    setYawDeg(flaw.recommendedSkewDeg || 0);
                    setFlawWidthMm(getDefaultWidthMm(flaw, flawHeightMm));
                    setCutawayPct(58);
                    setSectionMode('cutaway');
                    applyCameraPreset('iso');
                  }}
                  className="px-2 py-1 rounded border border-slate-700 bg-slate-950 text-slate-300 hover:text-white text-[10.5px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isAr ? 'إعادة ضبط' : 'Reset'}</span>
                </button>
              </div>
            </div>

            {/* Row 2: Flaw Tilt, Yaw/Skew, Width & Cutaway Slice Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              <label className="space-y-1 block">
                <span className="flex justify-between text-[10.5px] text-slate-300">
                  <span>{isAr ? 'زاوية الميل الرأسي (Tilt α):' : 'Through-Wall Tilt (α):'}</span>
                  <strong className="text-amber-300 tabular-nums">{tiltDeg}°</strong>
                </span>
                <input
                  type="range"
                  min="-60"
                  max="90"
                  step="1"
                  aria-label={isAr ? 'زاوية ميل العيب الرأسي' : 'Flaw Through-Wall Tilt Angle'}
                  value={tiltDeg}
                  onChange={(e) => setTiltDeg(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </label>

              <label className="space-y-1 block">
                <span className="flex justify-between text-[10.5px] text-slate-300">
                  <span>{isAr ? 'دوران محور اللحام (Yaw β):' : 'Weld-Axis Skew (β):'}</span>
                  <strong className="text-cyan-300 tabular-nums">{yawDeg}°</strong>
                </span>
                <input
                  type="range"
                  min="-90"
                  max="90"
                  step="1"
                  aria-label={isAr ? 'زاوية دوران العيب حول محور اللحام' : 'Flaw Weld-Axis Yaw Angle'}
                  value={yawDeg}
                  onChange={(e) => setYawDeg(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </label>

              <label className="space-y-1 block">
                <span className="flex justify-between text-[10.5px] text-slate-300">
                  <span>{isAr ? 'عرض العيب الحجمي (W mm):' : 'Volumetric Width (W mm):'}</span>
                  <strong className="text-sky-300 tabular-nums">{flawWidthMm.toFixed(1)} mm</strong>
                </span>
                <input
                  type="range"
                  min="0.2"
                  max="12"
                  step="0.1"
                  aria-label={isAr ? 'عرض العيب الحجمي بالمليمتر' : 'Defect Volumetric Width'}
                  value={flawWidthMm}
                  onChange={(e) => setFlawWidthMm(Number(e.target.value))}
                  className="w-full accent-sky-500 cursor-pointer"
                />
              </label>

              <label className="space-y-1 block">
                <span className="flex justify-between text-[10.5px] text-slate-300">
                  <span>{isAr ? 'موضع شريحة القطع (Cutaway):' : 'Cross-Section Cutaway:'}</span>
                  <strong className="text-emerald-300 tabular-nums">{cutawayPct}%</strong>
                </span>
                <input
                  type="range"
                  min="15"
                  max="95"
                  step="1"
                  disabled={sectionMode !== 'cutaway'}
                  aria-label={isAr ? 'موضع شريحة القطع العرضي' : 'Cross-Section Cutaway Slice Position'}
                  value={cutawayPct}
                  onChange={(e) => setCutawayPct(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer disabled:opacity-40"
                />
              </label>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
