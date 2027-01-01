import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  AlertTriangle,
  Box,
  Camera,
  ChevronDown,
  Compass,
  Crosshair,
  Eye,
  FileSpreadsheet,
  FileText,
  Filter,
  GitCompare,
  Languages,
  Layers,
  Move3d,
  RotateCcw,
  Ruler,
  Scissors,
  ShieldCheck,
  Sliders,
  Table2,
} from 'lucide-react';
import { Language } from '../../../types';
import {
  ComprehensiveDefectSpec,
  getDefectCodeTolerance,
  INSPECTION_CODES_META,
  InspectionCodeId,
  UltrasonicWaveMode,
} from '../../../data/utWeldDefectsCatalog';
import {
  buildDefectSizingCsv,
  buildDefectSizingPdf,
  CodeVerdictCell,
  computeEchoDecaySample,
  evaluateDefectMultiCodeVerdicts,
  SizingExportMetadata,
  SizingExportRow,
  triggerCsvDownload,
} from '../../../utils/defectSizingExport';

export type WeldViewerGrooveType = 'single_v' | 'double_v' | 'j_groove';

export interface WeldFlawOrientationTelemetry {
  tiltDeg: number;
  yawDeg: number;
  widthMm: number;
  volumeMm3: number;
  eqSphereDiaMm: number;
  remainingLigamentMm: number;
  incidenceAngleDeg: number;
  reflectionEfficiencyPct: number;
  userAdjusted: boolean;
  depthMm?: number;
  attenuationDb?: number;
  decayedEchoPct?: number;
  userAdjustedDepth?: boolean;
}

export interface WeldFlawSnapshotPayload {
  specimenGeometry: 'flat' | 'curved';
  pipeOuterDiameterMm: number;
  plateThicknessMm: number;
  grooveType: WeldViewerGrooveType;
  flawId: string;
  flawCode: string;
  flawNameEn: string;
  flawNameAr: string;
  flawCategory: 'Planar' | 'Volumetric';
  lengthMm: number;
  heightMm: number;
  widthMm: number;
  volumeMm3: number;
  eqSphereDiaMm: number;
  remainingLigamentMm: number;
  tiltDeg: number;
  yawDeg: number;
  incidenceAngleDeg: number;
  echoFactorPct: number;
  beamAngleDeg: number;
}

export interface WeldFlaw3DOrientationViewerProps {
  language: Language;
  specimenGeometry: 'flat' | 'curved';
  pipeOuterDiameterMm: number;
  plateThicknessMm: number;
  capWidthMm: number;
  grooveType?: WeldViewerGrooveType;
  onGrooveTypeChange?: (groove: WeldViewerGrooveType) => void;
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
  activeCodeId?: InspectionCodeId;
  onActiveCodeChange?: (code: InspectionCodeId) => void;
  isCodeReject: boolean;
  echoAmplitudePct?: number;
  flatVsCurvedCompare?: {
    flatDepthMm: number;
    curvedDepthMm: number;
    flatHalfSkipMm: number;
    curvedHalfSkipMm: number;
  };
  onOrientationChange?: (telemetry: WeldFlawOrientationTelemetry) => void;
  onSaveSnapshot?: (payload: WeldFlawSnapshotPayload) => void;
  onSyncDefaultSizing?: (widthMm: number, volumeMm3: number) => void;
  syncedDepthMm?: number | null;
  onSyncedDepthChange?: (depthMm: number | null) => void;
  depthSyncSource?: 'idle' | '3d' | 'scan';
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

function sampleGrooveHalfWidth(
  fTopToBot: number,
  topHalf: number,
  botHalf: number,
  grooveType: WeldViewerGrooveType
): number {
  const f = Math.max(0, Math.min(1, fTopToBot));
  if (grooveType === 'double_v') {
    // Symmetric X-groove pinching down to a narrow root land at mid-thickness
    const waist = Math.max(botHalf * 0.72, topHalf * 0.14);
    if (f <= 0.5) {
      return topHalf + (waist - topHalf) * (f / 0.5);
    }
    const botCrown = topHalf * 0.88;
    return waist + (botCrown - waist) * ((f - 0.5) / 0.5);
  }
  if (grooveType === 'j_groove') {
    // Curved U/J profile wide near top tapering rapidly into rounded root
    return botHalf + (topHalf - botHalf) * Math.pow(1 - f, 0.58);
  }
  return topHalf + (botHalf - topHalf) * f;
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
  grooveType: WeldViewerGrooveType = 'single_v',
  arcSegments = 28
): THREE.BufferGeometry {
  // Parametric sector in the XY plane extruded along Z (weld seam axis).
  // Supports Single-V, Double-V (X), and U/J groove profiles seamlessly along radial depth.
  const shape = new THREE.Shape();
  const safeOuter = Math.max(outerR, innerR + 0.15);
  const thetaForArcX = (xMm: number, radius: number) => Math.max(-0.92, Math.min(0.92, xMm / Math.max(1, radius)));
  const grooveSteps = 12;

  if (side === 'weld') {
    const crownBump = (safeOuter - innerR) * 0.08;
    const rootBump = (safeOuter - innerR) * (grooveType === 'double_v' ? 0.075 : 0.04);
    const tTopL = -thetaForArcX(bevelTopHalfX, safeOuter);
    const tTopR = thetaForArcX(bevelTopHalfX, safeOuter);
    const botW = grooveType === 'double_v' ? bevelTopHalfX * 0.88 : bevelBotHalfX;
    const tBotL = -thetaForArcX(botW, innerR);
    const tBotR = thetaForArcX(botW, innerR);

    for (let i = 0; i <= 12; i++) {
      const f = i / 12;
      const th = tTopL + (tTopR - tTopL) * f;
      const r = safeOuter + Math.sin(f * Math.PI) * crownBump;
      const x = Math.sin(th) * r;
      const y = Math.cos(th) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    for (let i = 1; i <= grooveSteps; i++) {
      const f = i / grooveSteps;
      const r = safeOuter + (innerR - safeOuter) * f;
      const th = thetaForArcX(sampleGrooveHalfWidth(f, bevelTopHalfX, bevelBotHalfX, grooveType), r);
      shape.lineTo(Math.sin(th) * r, Math.cos(th) * r);
    }
    for (let i = 12; i >= 0; i--) {
      const f = i / 12;
      const th = tBotL + (tBotR - tBotL) * f;
      const r = innerR - Math.sin(f * Math.PI) * rootBump;
      shape.lineTo(Math.sin(th) * r, Math.cos(th) * r);
    }
    for (let i = grooveSteps - 1; i >= 0; i--) {
      const f = i / grooveSteps;
      const r = safeOuter + (innerR - safeOuter) * f;
      const th = -thetaForArcX(sampleGrooveHalfWidth(f, bevelTopHalfX, bevelBotHalfX, grooveType), r);
      shape.lineTo(Math.sin(th) * r, Math.cos(th) * r);
    }
    shape.closePath();
  } else if (side === 'left') {
    const tTopEdge = -thetaForArcX(bevelTopHalfX, safeOuter);
    for (let i = 0; i <= arcSegments; i++) {
      const th = angleStart + (tTopEdge - angleStart) * (i / arcSegments);
      const x = Math.sin(th) * safeOuter;
      const y = Math.cos(th) * safeOuter;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    for (let i = 1; i <= grooveSteps; i++) {
      const f = i / grooveSteps;
      const r = safeOuter + (innerR - safeOuter) * f;
      const th = -thetaForArcX(sampleGrooveHalfWidth(f, bevelTopHalfX, bevelBotHalfX, grooveType), r);
      shape.lineTo(Math.sin(th) * r, Math.cos(th) * r);
    }
    const botW = grooveType === 'double_v' ? bevelTopHalfX * 0.88 : bevelBotHalfX;
    const tBotEdge = -thetaForArcX(botW, innerR);
    for (let i = arcSegments - 1; i >= 0; i--) {
      const th = angleStart + (tBotEdge - angleStart) * (i / arcSegments);
      shape.lineTo(Math.sin(th) * innerR, Math.cos(th) * innerR);
    }
    shape.closePath();
  } else {
    const tTopEdge = thetaForArcX(bevelTopHalfX, safeOuter);
    for (let i = 0; i <= arcSegments; i++) {
      const th = tTopEdge + (angleEnd - tTopEdge) * (i / arcSegments);
      const x = Math.sin(th) * safeOuter;
      const y = Math.cos(th) * safeOuter;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    const botW = grooveType === 'double_v' ? bevelTopHalfX * 0.88 : bevelBotHalfX;
    const tBotEdge = thetaForArcX(botW, innerR);
    for (let i = arcSegments; i >= 0; i--) {
      const th = tBotEdge + (angleEnd - tBotEdge) * (i / arcSegments);
      shape.lineTo(Math.sin(th) * innerR, Math.cos(th) * innerR);
    }
    for (let i = grooveSteps - 1; i >= 0; i--) {
      const f = i / grooveSteps;
      const r = safeOuter + (innerR - safeOuter) * f;
      const th = thetaForArcX(sampleGrooveHalfWidth(f, bevelTopHalfX, bevelBotHalfX, grooveType), r);
      shape.lineTo(Math.sin(th) * r, Math.cos(th) * r);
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
  side: 'left' | 'right' | 'weld',
  grooveType: WeldViewerGrooveType = 'single_v'
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const topY = thickness / 2;
  const botY = -thickness / 2;
  const crown = thickness * 0.085;
  const root = thickness * (grooveType === 'double_v' ? 0.07 : 0.04);
  const steps = 12;

  if (side === 'left') {
    shape.moveTo(-plateHalfWidth, topY);
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const y = topY + (botY - topY) * f;
      shape.lineTo(-sampleGrooveHalfWidth(f, bevelTopHalf, bevelBotHalf, grooveType), y);
    }
    shape.lineTo(-plateHalfWidth, botY);
    shape.closePath();
  } else if (side === 'right') {
    shape.moveTo(bevelTopHalf, topY);
    shape.lineTo(plateHalfWidth, topY);
    shape.lineTo(plateHalfWidth, botY);
    for (let i = steps; i >= 0; i--) {
      const f = i / steps;
      const y = topY + (botY - topY) * f;
      shape.lineTo(sampleGrooveHalfWidth(f, bevelTopHalf, bevelBotHalf, grooveType), y);
    }
    shape.closePath();
  } else {
    const botW = grooveType === 'double_v' ? bevelTopHalf * 0.88 : bevelBotHalf;
    shape.moveTo(-bevelTopHalf, topY);
    shape.quadraticCurveTo(0, topY + crown * 2, bevelTopHalf, topY);
    for (let i = 1; i <= steps; i++) {
      const f = i / steps;
      const y = topY + (botY - topY) * f;
      shape.lineTo(sampleGrooveHalfWidth(f, bevelTopHalf, bevelBotHalf, grooveType), y);
    }
    shape.quadraticCurveTo(0, botY - root * 2, -botW, botY);
    for (let i = steps - 1; i >= 1; i--) {
      const f = i / steps;
      const y = topY + (botY - topY) * f;
      shape.lineTo(-sampleGrooveHalfWidth(f, bevelTopHalf, bevelBotHalf, grooveType), y);
    }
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
  grooveType: grooveTypeProp,
  onGrooveTypeChange,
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
  activeCodeId,
  onActiveCodeChange,
  isCodeReject,
  echoAmplitudePct,
  flatVsCurvedCompare,
  onOrientationChange,
  onSaveSnapshot,
  syncedDepthMm,
  onSyncedDepthChange,
  depthSyncSource = 'idle',
}) => {
  const inferCodeFromLabel = (label: string): InspectionCodeId => {
    const upper = label.toUpperCase();
    if (upper.includes('ISO')) return 'iso_11666';
    if (upper.includes('API')) return 'api_1104';
    if (upper.includes('AWS')) return 'aws_d1_1';
    if (upper.includes('B31.3')) return 'asme_b31_3';
    return 'asme_viii';
  };
  const [selectedStandardId, setSelectedStandardId] = useState<InspectionCodeId>(
    () => activeCodeId ?? inferCodeFromLabel(codeLabel),
  );
  const [badgeAnimSeq, setBadgeAnimSeq] = useState<number>(0);
  const [showStandardTooltip, setShowStandardTooltip] = useState<boolean>(false);
  const badgeKey = `${selectedStandardId}:${flaw.id}`;
  const prevBadgeKeyRef = useRef<string>(badgeKey);
  useEffect(() => {
    if (prevBadgeKeyRef.current !== badgeKey) {
      prevBadgeKeyRef.current = badgeKey;
      setBadgeAnimSeq((s) => s + 1);
    }
  }, [badgeKey]);
  useEffect(() => {
    if (activeCodeId) {
      setSelectedStandardId(activeCodeId);
    } else if (codeLabel) {
      setSelectedStandardId(inferCodeFromLabel(codeLabel));
    }
  }, [activeCodeId, codeLabel]);
  const [activeLanguage, setActiveLanguage] = useState<Language>(language);
  useEffect(() => {
    setActiveLanguage(language);
  }, [language]);
  const isAr = activeLanguage === 'ar';
  const [exportFlash, setExportFlash] = useState<'csv' | 'pdf' | null>(null);
  const exportTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (exportTimerRef.current) clearTimeout(exportTimerRef.current);
    };
  }, []);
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

  // Live orientation & cutaway interpolation goals with spring velocity (zero geometry rebuild on drag!)
  const orientationRef = useRef<{
    currentTiltRad: number;
    targetTiltRad: number;
    velTiltRad: number;
    currentYawRad: number;
    targetYawRad: number;
    velYawRad: number;
    springGlow: number;
    isAnimating: boolean;
  }>({
    currentTiltRad: (getDefaultTiltDeg(flaw) * Math.PI) / 180,
    targetTiltRad: (getDefaultTiltDeg(flaw) * Math.PI) / 180,
    velTiltRad: 0,
    currentYawRad: ((flaw.recommendedSkewDeg || 0) * Math.PI) / 180,
    targetYawRad: ((flaw.recommendedSkewDeg || 0) * Math.PI) / 180,
    velYawRad: 0,
    springGlow: 0,
    isAnimating: false,
  });

  const isDraggingFlawRef = useRef<boolean>(false);
  const axisLockRef = useRef<'free' | 'tilt' | 'yaw'>('free');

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
    manipulatorGroup: THREE.Group | null;
    axisHaloMats: THREE.MeshBasicMaterial[];
    gimbalTiltRing: THREE.Mesh | null;
    gimbalYawRing: THREE.Mesh | null;
    beamUnit: THREE.Vector3;
    beamLen: number;
    probePoint: THREE.Vector3;
    flawCenter: THREE.Vector3;
    waveRings: THREE.Mesh[];
    echoRing: THREE.Mesh | null;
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
    manipulatorGroup: null,
    axisHaloMats: [],
    gimbalTiltRing: null,
    gimbalYawRing: null,
    beamUnit: new THREE.Vector3(-0.7, -0.7, 0).normalize(),
    beamLen: 3.0,
    probePoint: new THREE.Vector3(),
    flawCenter: new THREE.Vector3(),
    waveRings: [],
    echoRing: null,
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
  const [overlayAnimKey, setOverlayAnimKey] = useState<number>(0);
  const [tableOpen, setTableOpen] = useState<boolean>(true);
  const [tableAnimKey, setTableAnimKey] = useState<number>(0);
  const [activeLegendKey, setActiveLegendKey] = useState<'critical' | 'moderate' | 'geometry' | 'safe' | null>(null);
  const [activeComplianceCode, setActiveComplianceCode] = useState<'asme_viii' | 'api_1104' | 'iso_11666' | null>(null);
  const [rowVerdictFlash, setRowVerdictFlash] = useState<Record<string, 'pass' | 'fail'>>({});
  const prevVerdictSigsRef = useRef<Record<string, string> | null>(null);
  const verdictFlashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [verdictFilter, setVerdictFilter] = useState<
    | 'all'
    | 'any_fail'
    | 'all_pass'
    | 'asme_fail'
    | 'asme_pass'
    | 'api_fail'
    | 'api_pass'
    | 'iso_fail'
    | 'iso_pass'
  >('all');
  const [showBeamVector, setShowBeamVector] = useState<boolean>(true);
  const [sectionMode, setSectionMode] = useState<SectionMode>('cutaway');
  const [cutawayPct, setCutawayPct] = useState<number>(58);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('iso');
  const [dragMode, setDragMode] = useState<'orbit' | 'flaw'>('orbit');
  const [axisLock, setAxisLock] = useState<'free' | 'tilt' | 'yaw'>('free');
  const [isDraggingFlaw, setIsDraggingFlaw] = useState<boolean>(false);
  const [internalGroove, setInternalGroove] = useState<WeldViewerGrooveType>('single_v');
  const activeGroove: WeldViewerGrooveType = grooveTypeProp ?? internalGroove;
  const setActiveGroove = (g: WeldViewerGrooveType) => {
    setInternalGroove(g);
    onGrooveTypeChange?.(g);
  };
  const [showCompareStrip, setShowCompareStrip] = useState<boolean>(false);
  const [snapshotSavedFlash, setSnapshotSavedFlash] = useState<boolean>(false);
  const [userAdjustedOrient, setUserAdjustedOrient] = useState<boolean>(false);
  const snapshotTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Interactive flaw orientation & volumetric width state
  const [tiltDeg, setTiltDeg] = useState<number>(() => getDefaultTiltDeg(flaw));
  const [yawDeg, setYawDeg] = useState<number>(() => flaw.recommendedSkewDeg || 0);
  const [flawWidthMm, setFlawWidthMm] = useState<number>(() => getDefaultWidthMm(flaw, flawHeightMm));
  const [simDepthMm, setSimDepthMm] = useState<number>(() =>
    typeof syncedDepthMm === 'number' ? syncedDepthMm : flawDepthMm,
  );
  const [userAdjustedDepth, setUserAdjustedDepth] = useState<boolean>(
    () => typeof syncedDepthMm === 'number',
  );
  useEffect(() => {
    setSimDepthMm(flawDepthMm);
    setUserAdjustedDepth(false);
  }, [flawDepthMm, flaw.id]);
  useEffect(() => {
    if (syncedDepthMm === undefined) return;
    if (syncedDepthMm === null) {
      setSimDepthMm((prev) => (Math.abs(prev - flawDepthMm) > 0.05 ? flawDepthMm : prev));
      setUserAdjustedDepth((prev) => (prev ? false : prev));
      return;
    }
    const maxD = Math.max(2, plateThicknessMm - 0.5);
    const clamped = Math.max(1, Math.min(maxD, Number(syncedDepthMm.toFixed(1))));
    setSimDepthMm((prev) => (Math.abs(prev - clamped) > 0.05 ? clamped : prev));
    setUserAdjustedDepth((prev) => (prev ? prev : true));
  }, [syncedDepthMm, flawDepthMm, plateThicknessMm]);
  const [decayAnimSeq, setDecayAnimSeq] = useState<number>(0);
  const prevDepthAnimRef = useRef<number>(simDepthMm);
  useEffect(() => {
    if (Math.abs(prevDepthAnimRef.current - simDepthMm) > 0.05) {
      prevDepthAnimRef.current = simDepthMm;
      setDecayAnimSeq((s) => s + 1);
    }
  }, [simDepthMm]);
  const [isOrienting, setIsOrienting] = useState<boolean>(false);
  const orientTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirstOrientationRef = useRef<boolean>(true);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    lastTimeMs: number;
    instVelTiltRad: number;
    instVelYawRad: number;
    startYaw: number;
    startTilt: number;
    source: 'mouse' | 'touch' | null;
    shiftOverride: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastTimeMs: 0,
    instVelTiltRad: 0,
    instVelYawRad: 0,
    startYaw: 0,
    startTilt: 0,
    source: null,
    shiftOverride: false,
  });

  // Coordinate OrbitControls & axis lock ref with active flaw drag mode so camera & flaw never fight
  useEffect(() => {
    isDraggingFlawRef.current = isDraggingFlaw;
    axisLockRef.current = axisLock;
    if (controlsRef.current) {
      controlsRef.current.enabled = dragMode === 'orbit' && !isDraggingFlaw;
    }
  }, [dragMode, isDraggingFlaw, axisLock]);

  const clampTilt = (val: number) => Math.max(-60, Math.min(90, Math.round(val)));
  const clampYaw = (val: number) => Math.max(-90, Math.min(90, Math.round(val)));

  const beginFlawDrag = (clientX: number, clientY: number, source: 'mouse' | 'touch', shiftOverride = false) => {
    dragStateRef.current = {
      active: true,
      startX: clientX,
      startY: clientY,
      lastX: clientX,
      lastY: clientY,
      lastTimeMs: performance.now(),
      instVelTiltRad: 0,
      instVelYawRad: 0,
      startYaw: yawDeg,
      startTilt: tiltDeg,
      source,
      shiftOverride,
    };
    setIsDraggingFlaw(true);
    setUserAdjustedOrient(true);
    if (controlsRef.current) controlsRef.current.enabled = false;
  };

  const updateFlawDrag = (clientX: number, clientY: number, finePrecision = false) => {
    const state = dragStateRef.current;
    if (!state.active) return;
    const dx = clientX - state.startX;
    const dy = clientY - state.startY;
    const sensitivity = finePrecision ? 0.14 : 0.48; // Alt key gives ultra-fine angular tuning
    const lock = axisLockRef.current;

    const nowMs = performance.now();
    const dtSec = Math.max(0.008, (nowMs - state.lastTimeMs) / 1000);
    const stepDx = clientX - state.lastX;
    const stepDy = clientY - state.lastY;
    const radFactor = (sensitivity * Math.PI) / 180;
    state.instVelYawRad = lock === 'tilt' ? 0 : Math.max(-4.5, Math.min(4.5, (stepDx * radFactor) / dtSec));
    state.instVelTiltRad = lock === 'yaw' ? 0 : Math.max(-4.5, Math.min(4.5, (-stepDy * radFactor) / dtSec));
    state.lastX = clientX;
    state.lastY = clientY;
    state.lastTimeMs = nowMs;

    if (lock !== 'tilt') {
      setYawDeg(clampYaw(state.startYaw + dx * sensitivity));
    }
    if (lock !== 'yaw') {
      setTiltDeg(clampTilt(state.startTilt - dy * sensitivity));
    }
  };

  const endFlawDrag = () => {
    const state = dragStateRef.current;
    if (!state.active) return;
    // Impart subtle damped spring release inertia for tactile touch & mouse feel
    if (!reducedMotionRef.current) {
      orientationRef.current.velTiltRad += state.instVelTiltRad * 0.38;
      orientationRef.current.velYawRad += state.instVelYawRad * 0.38;
    }
    state.active = false;
    state.instVelTiltRad = 0;
    state.instVelYawRad = 0;
    state.source = null;
    state.shiftOverride = false;
    setIsDraggingFlaw(false);
    if (controlsRef.current) controlsRef.current.enabled = dragMode === 'orbit';
  };

  const handleViewportMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const shouldRotateFlaw = dragMode === 'flaw' || e.shiftKey;
    if (!shouldRotateFlaw) return;
    e.preventDefault();
    beginFlawDrag(e.clientX, e.clientY, 'mouse', e.shiftKey);
  };

  const handleViewportMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || dragStateRef.current.source !== 'mouse') return;
    updateFlawDrag(e.clientX, e.clientY, e.altKey);
  };

  const handleViewportTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (dragMode !== 'flaw' && webglReady) return;
    const touch = e.touches[0];
    if (!touch) return;
    // Allow single-finger drag rotation in flaw mode or non-WebGL fallback
    if (e.touches.length === 1) {
      beginFlawDrag(touch.clientX, touch.clientY, 'touch', false);
    }
  };

  const handleViewportTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || dragStateRef.current.source !== 'touch') return;
    const touch = e.touches[0];
    if (!touch) return;
    updateFlawDrag(touch.clientX, touch.clientY, false);
  };

  const handleViewportDoubleClick = () => {
    if (dragMode === 'flaw' || !webglReady) {
      setTiltDeg(getDefaultTiltDeg(flaw));
      setYawDeg(flaw.recommendedSkewDeg || 0);
      setUserAdjustedOrient(false);
    }
  };

  const handleSnapToNormal = () => {
    const targetTilt = activeLeg === 2 ? -(90 - beamAngleDeg) : 90 - beamAngleDeg;
    setTiltDeg(clampTilt(targetTilt));
    setYawDeg(0);
    setUserAdjustedOrient(true);
  };

  const applyOrientationPreset = (preset: 'crack_worst' | 'lof_bevel' | 'pore_vol' | 'lamination') => {
    setUserAdjustedOrient(true);
    if (preset === 'crack_worst') {
      setTiltDeg(0);
      setYawDeg(0);
      setFlawWidthMm(0.4);
    } else if (preset === 'lof_bevel') {
      setTiltDeg(30);
      setYawDeg(0);
      setFlawWidthMm(0.8);
    } else if (preset === 'pore_vol') {
      setTiltDeg(0);
      setYawDeg(0);
      setFlawWidthMm(Math.max(2.5, Number((flawHeightMm * 0.95).toFixed(1))));
    } else {
      setTiltDeg(90);
      setYawDeg(0);
      setFlawWidthMm(Math.max(6.0, Number((flawLengthMm * 0.65).toFixed(1))));
    }
  };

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

  // Cleanup settle timeout on unmount
  useEffect(() => {
    return () => {
      if (orientTimerRef.current) clearTimeout(orientTimerRef.current);
    };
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
      setIsOrienting(false);
    } else if (isFirstOrientationRef.current) {
      isFirstOrientationRef.current = false;
    } else {
      setIsOrienting(true);
      if (orientTimerRef.current) clearTimeout(orientTimerRef.current);
      orientTimerRef.current = setTimeout(() => setIsOrienting(false), 420);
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
    setUserAdjustedOrient(false);
  }, [flaw.id, flaw.heightMm, flaw.recommendedSkewDeg, flaw]);

  useEffect(() => {
    return () => {
      if (snapshotTimerRef.current) clearTimeout(snapshotTimerRef.current);
    };
  }, []);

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
    const safeT = Math.max(1, plateThicknessMm);
    const clampedDepthMm = Math.max(0.5, Math.min(safeT - 0.5, simDepthMm));
    const upperLigamentMm = Math.max(0, clampedDepthMm - effThroughWallH / 2);
    const flawEndDepthMm = Math.min(safeT, clampedDepthMm + effThroughWallH / 2);
    const remainingLigamentMm = Math.max(0, safeT - flawEndDepthMm);
    const wallLossPct = Math.min(100, (effThroughWallH / safeT) * 100);
    const heightRatioPct = Math.min(100, (H / safeT) * 100);
    const depthRatioPct = Math.min(100, Math.max(0, (clampedDepthMm / safeT) * 100));
    const startDepthPct = Math.min(100, Math.max(0, (upperLigamentMm / safeT) * 100));
    const endDepthPct = Math.min(100, Math.max(startDepthPct + 2, (flawEndDepthMm / safeT) * 100));
    const heightToDepthRatio = H / Math.max(0.5, clampedDepthMm);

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

    // Sound path & echo amplitude decay model (shared 1/r beam-spread + material attenuation)
    const decaySample = computeEchoDecaySample({
      depthMm: clampedDepthMm,
      baseDepthMm: flawDepthMm,
      beamAngleDeg,
      waveMode: waveMode === 'longitudinal' ? 'longitudinal' : 'shear',
      refEchoPct: echoAmplitudePct,
    });
    const soundPathMm = decaySample.soundPathMm;
    const attenuationDb = decaySample.attenuationDb;
    const decayedEchoPct = decaySample.echoPct;

    return {
      L,
      H,
      W,
      isVolumetric,
      volumeMm3,
      eqSphereDiaMm,
      effThroughWallH,
      clampedDepthMm,
      upperLigamentMm,
      flawEndDepthMm,
      remainingLigamentMm,
      wallLossPct,
      heightRatioPct,
      depthRatioPct,
      startDepthPct,
      endDepthPct,
      heightToDepthRatio,
      incidenceAngleDeg,
      reflectionEfficiencyPct,
      aspectRatio,
      soundPathMm,
      attenuationDb,
      decayedEchoPct,
    };
  }, [flaw, flawLengthMm, flawHeightMm, flawWidthMm, tiltDeg, yawDeg, plateThicknessMm, flawDepthMm, simDepthMm, beamAngleDeg, activeLeg, waveMode, echoAmplitudePct]);

  // Emit live orientation, depth penetration & echo decay telemetry to parent simulator (A-Scan / S-Scan / PDF sync)
  useEffect(() => {
    onOrientationChange?.({
      tiltDeg,
      yawDeg,
      widthMm: volumetricStats.W,
      volumeMm3: volumetricStats.volumeMm3,
      eqSphereDiaMm: volumetricStats.eqSphereDiaMm,
      remainingLigamentMm: volumetricStats.remainingLigamentMm,
      incidenceAngleDeg: volumetricStats.incidenceAngleDeg,
      reflectionEfficiencyPct: volumetricStats.reflectionEfficiencyPct,
      userAdjusted: userAdjustedOrient,
      depthMm: volumetricStats.clampedDepthMm,
      attenuationDb: volumetricStats.attenuationDb,
      decayedEchoPct: volumetricStats.decayedEchoPct,
      userAdjustedDepth,
    });
  }, [tiltDeg, yawDeg, volumetricStats, userAdjustedOrient, userAdjustedDepth, onOrientationChange]);

  const handleSaveCurrentSnapshot = () => {
    onSaveSnapshot?.({
      specimenGeometry,
      pipeOuterDiameterMm,
      plateThicknessMm,
      grooveType: activeGroove,
      flawId: flaw.id,
      flawCode: flaw.codeSymbol,
      flawNameEn: flaw.name.en,
      flawNameAr: flaw.name.ar,
      flawCategory: flaw.category,
      lengthMm: volumetricStats.L,
      heightMm: volumetricStats.H,
      widthMm: volumetricStats.W,
      volumeMm3: volumetricStats.volumeMm3,
      eqSphereDiaMm: volumetricStats.eqSphereDiaMm,
      remainingLigamentMm: volumetricStats.remainingLigamentMm,
      tiltDeg,
      yawDeg,
      incidenceAngleDeg: volumetricStats.incidenceAngleDeg,
      echoFactorPct: volumetricStats.reflectionEfficiencyPct,
      beamAngleDeg,
    });
    setSnapshotSavedFlash(true);
    if (snapshotTimerRef.current) clearTimeout(snapshotTimerRef.current);
    snapshotTimerRef.current = setTimeout(() => setSnapshotSavedFlash(false), 1800);
  };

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

      // Damped harmonic spring physics for flaw through-wall tilt (Z) & weld-axis skew/yaw (Y)
      const orient = orientationRef.current;
      const animObjs = animObjectsRef.current;
      if (animObjs.flawAnchor) {
        let dTilt = Math.abs(orient.targetTiltRad - orient.currentTiltRad);
        let dYaw = Math.abs(orient.targetYawRad - orient.currentYawRad);

        if (reducedMotionRef.current) {
          orient.currentTiltRad = orient.targetTiltRad;
          orient.currentYawRad = orient.targetYawRad;
          orient.velTiltRad = 0;
          orient.velYawRad = 0;
        } else {
          // Slightly crisper spring during direct mouse/touch drag; silky overshoot-safe settle on release
          const stiffness = isDraggingFlawRef.current ? 260 : isSw ? 200 : 165;
          const damping = isDraggingFlawRef.current ? 28 : isSw ? 24 : 18.5;
          const subDt = Math.min(0.032, dt);

          const accTilt = (orient.targetTiltRad - orient.currentTiltRad) * stiffness - orient.velTiltRad * damping;
          orient.velTiltRad += accTilt * subDt;
          orient.currentTiltRad += orient.velTiltRad * subDt;

          const accYaw = (orient.targetYawRad - orient.currentYawRad) * stiffness - orient.velYawRad * damping;
          orient.velYawRad += accYaw * subDt;
          orient.currentYawRad += orient.velYawRad * subDt;
        }

        dTilt = Math.abs(orient.currentTiltRad - orient.targetTiltRad);
        dYaw = Math.abs(orient.currentYawRad - orient.targetYawRad);
        const speedMag = Math.hypot(orient.velTiltRad, orient.velYawRad);
        const stillMoving = dTilt > 0.0009 || dYaw > 0.0009 || speedMag > 0.004;
        if (!stillMoving) {
          orient.currentTiltRad = orient.targetTiltRad;
          orient.currentYawRad = orient.targetYawRad;
          orient.velTiltRad = 0;
          orient.velYawRad = 0;
        }
        orient.isAnimating = stillMoving;

        animObjs.flawAnchor.rotation.order = 'YXZ';
        animObjs.flawAnchor.rotation.z = orient.currentTiltRad;
        animObjs.flawAnchor.rotation.y = -orient.currentYawRad;

        // Smooth per-axis glow energy driven by active mouse/touch drag, axis lock & spring velocity
        const lock = axisLockRef.current;
        const glowTarget = isDraggingFlawRef.current ? 1.0 : Math.min(1.0, (dTilt + dYaw) * 2.2 + speedMag * 0.45);
        orient.springGlow = THREE.MathUtils.damp(orient.springGlow, glowTarget, 11, dt);
        const glow = orient.springGlow;
        const pulse = reducedMotionRef.current ? 0 : Math.sin(now * 0.0065) * 0.06 * glow;
        const tiltActivity = Math.min(1, Math.abs(orient.velTiltRad) * 0.55 + dTilt * 2.6 + (isDraggingFlawRef.current && lock !== 'yaw' ? 0.55 : 0));
        const yawActivity = Math.min(1, Math.abs(orient.velYawRad) * 0.55 + dYaw * 2.6 + (isDraggingFlawRef.current && lock !== 'tilt' ? 0.55 : 0));

        // Brighten glowing coordinate axis halos selectively (0:X normal, 1:Y yaw, 2:Z tilt)
        for (let i = 0; i < animObjs.axisHaloMats.length; i++) {
          const boost =
            i === 1
              ? lock === 'tilt' ? -0.14 : yawActivity * 0.52
              : i === 2
              ? lock === 'yaw' ? -0.14 : tiltActivity * 0.52
              : glow * 0.36;
          animObjs.axisHaloMats[i].opacity = Math.max(0.08, Math.min(0.9, 0.24 + boost + pulse));
        }
        if (animObjs.gimbalTiltRing) {
          const tiltScale = 1 + tiltActivity * 0.075 + pulse * 0.22;
          animObjs.gimbalTiltRing.scale.setScalar(tiltScale);
          if (animObjs.gimbalTiltRing.material instanceof THREE.MeshBasicMaterial) {
            const dim = lock === 'yaw' ? 0.12 : 0.32 + tiltActivity * 0.62;
            animObjs.gimbalTiltRing.material.opacity = Math.min(0.95, dim);
          }
        }
        if (animObjs.gimbalYawRing) {
          const yawScale = 1 + yawActivity * 0.075 + pulse * 0.22;
          animObjs.gimbalYawRing.scale.setScalar(yawScale);
          if (animObjs.gimbalYawRing.material instanceof THREE.MeshBasicMaterial) {
            const dim = lock === 'tilt' ? 0.12 : 0.28 + yawActivity * 0.64;
            animObjs.gimbalYawRing.material.opacity = Math.min(0.95, dim);
          }
        }

        // Subtle angular motion highlight on bounding wireframe while actively orienting
        if (animObjs.cageLine && animObjs.cageLine.material instanceof THREE.LineBasicMaterial) {
          animObjs.cageLine.material.color.lerpColors(scratchColorCyan, scratchColorActive, glow * 0.72);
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

      // Smoothly animate traveling acoustic wavefront pulse rings along the 3D beam cone
      if (!reducedMotionRef.current && animObjs.waveRings.length > 0) {
        const pulseSpeed = 0.72;
        const phaseBase = (now * 0.001 * pulseSpeed) % 1;
        for (let i = 0; i < animObjs.waveRings.length; i++) {
          const ring = animObjs.waveRings[i];
          const t = (phaseBase + i / animObjs.waveRings.length) % 1;
          ring.position.lerpVectors(animObjs.probePoint, animObjs.flawCenter, t);
          const s = 0.22 + t * 0.88;
          ring.scale.setScalar(s);
          const mat = ring.material;
          if (mat instanceof THREE.MeshBasicMaterial) {
            mat.opacity = Math.sin(t * Math.PI) * 0.52;
          }
        }
        if (animObjs.echoRing && animObjs.echoRing.material instanceof THREE.MeshBasicMaterial) {
          const tr = (now * 0.001 * pulseSpeed + 0.5) % 1;
          animObjs.echoRing.position.lerpVectors(animObjs.flawCenter, animObjs.probePoint, tr);
          animObjs.echoRing.scale.setScalar(0.32 + (1 - tr) * 0.45);
          animObjs.echoRing.material.opacity = animObjs.isHit ? Math.sin(tr * Math.PI) * 0.58 : 0.0;
        }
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
      const leftGeo = buildFlatPlateSectionGeometry(plateHalfW, tScene, bTop, bBot, -zHalf, zHalf, 'left', activeGroove);
      const rightGeo = buildFlatPlateSectionGeometry(plateHalfW, tScene, bTop, bBot, -zHalf, zHalf, 'right', activeGroove);
      const weldGeo = buildFlatPlateSectionGeometry(plateHalfW, tScene, bTop, bBot, -zHalf, zHalf, 'weld', activeGroove);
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

      const leftFixed = buildCurvedAnnularSectorGeometry(outerS, innerS, -halfArc, halfArc, -zHalf, zHalf, bTopMm * pipeRScale, bBotMm * pipeRScale, 'left', activeGroove);
      const rightFixed = buildCurvedAnnularSectorGeometry(outerS, innerS, -halfArc, halfArc, -zHalf, zHalf, bTopMm * pipeRScale, bBotMm * pipeRScale, 'right', activeGroove);
      const weldFixed = buildCurvedAnnularSectorGeometry(outerS, innerS, -halfArc, halfArc, -zHalf, zHalf, bTopMm * pipeRScale, bBotMm * pipeRScale, 'weld', activeGroove);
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
    const flawCenter = toScenePoint(flawXmm, simDepthMm, 0);
    // Keep flaw centered around seam Z=0 for clear framing relative to cutaway, shifted subtly for realism
    const seamOffsetZ = (flaw.centerYmm - 50) * 0.025;
    flawCenter.z = seamOffsetZ;

    const flawL = Math.max(0.5, Number(flawLengthMm || flaw.lengthMm));
    const flawH = Math.max(0.3, Number(flawHeightMm || flaw.heightMm));
    const flawW = Math.max(0.2, Number(flawWidthMm));
    const isVolumetricFlaw = flaw.category === 'Volumetric';
    const flawVolMm3 = isVolumetricFlaw ? (Math.PI / 6) * flawL * flawW * flawH : flawL * flawW * flawH;
    const flawEqDiaMm = Math.cbrt((6 * flawVolMm3) / Math.PI);
    const nomLigamentMm = Math.max(0, plateThicknessMm - (simDepthMm + flawH / 2));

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

    // --- Glowing 3D Rotational Axis Manipulator & Gimbal Rings ---
    const manipulatorGroup = new THREE.Group();
    const axisHaloMats: THREE.MeshBasicMaterial[] = [];
    const axisSpan = Math.max(1.35, Math.min(2.25, Math.max(lenScene, heightScene) * 0.8 + 0.55));

    const buildAxisLabelSprite = (text: string, cssColor: string): THREE.Sprite | null => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const g = c.getContext('2d');
      if (!g) return null;
      g.clearRect(0, 0, 64, 64);
      g.beginPath();
      g.arc(32, 32, 22, 0, Math.PI * 2);
      g.fillStyle = 'rgba(6, 11, 23, 0.88)';
      g.fill();
      g.lineWidth = 3;
      g.strokeStyle = cssColor;
      g.stroke();
      g.font = 'bold 28px monospace';
      g.fillStyle = cssColor;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(text, 32, 33);
      const tex = new THREE.CanvasTexture(c);
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
      const sp = new THREE.Sprite(mat);
      sp.scale.set(0.36, 0.36, 1);
      disposables.push(tex, mat);
      return sp;
    };

    const buildGlowingAxis = (dir: THREE.Vector3, colorHex: number, label: string, cssColor: string) => {
      const axisHolder = new THREE.Group();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      axisHolder.quaternion.copy(quat);

      // Crisp emissive core shaft
      const shaftGeo = new THREE.CylinderGeometry(0.022, 0.022, axisSpan * 2, 10);
      const shaftMat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.92 });
      const shaft = new THREE.Mesh(shaftGeo, shaftMat);
      axisHolder.add(shaft);

      // Outer additive glow halo
      const haloGeo = new THREE.CylinderGeometry(0.068, 0.068, axisSpan * 2, 10);
      const haloMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      axisHaloMats.push(haloMat);
      axisHolder.add(new THREE.Mesh(haloGeo, haloMat));

      // Glowing directional arrow cone tip
      const coneGeo = new THREE.ConeGeometry(0.088, 0.24, 12);
      const coneMat = new THREE.MeshBasicMaterial({ color: colorHex });
      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.y = axisSpan + 0.1;
      axisHolder.add(cone);

      const labelSprite = buildAxisLabelSprite(label, cssColor);
      if (labelSprite) {
        labelSprite.position.y = axisSpan + 0.42;
        axisHolder.add(labelSprite);
      }

      disposables.push(shaftGeo, shaftMat, haloGeo, haloMat, coneGeo, coneMat);
      manipulatorGroup.add(axisHolder);
    };

    buildGlowingAxis(new THREE.Vector3(1, 0, 0), 0xfb7185, 'X', '#fda4af'); // X — Normal axis (rose)
    buildGlowingAxis(new THREE.Vector3(0, 1, 0), 0x34d399, 'Y', '#6ee7b7'); // Y — Yaw/Skew axis (emerald)
    buildGlowingAxis(new THREE.Vector3(0, 0, 1), 0x38bdf8, 'Z', '#7dd3fc'); // Z — Tilt/Seam axis (cyan)

    const ringRadius = Math.max(1.05, Math.min(1.65, Math.max(lenScene, heightScene) * 0.56 + 0.35));
    const tiltRingGeo = new THREE.TorusGeometry(ringRadius, 0.024, 10, 48);
    const tiltRingMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const gimbalTiltRing = new THREE.Mesh(tiltRingGeo, tiltRingMat);
    manipulatorGroup.add(gimbalTiltRing);

    const yawRingGeo = new THREE.TorusGeometry(ringRadius * 1.06, 0.022, 10, 48);
    const yawRingMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const gimbalYawRing = new THREE.Mesh(yawRingGeo, yawRingMat);
    gimbalYawRing.rotation.x = Math.PI / 2;
    manipulatorGroup.add(gimbalYawRing);

    disposables.push(tiltRingGeo, tiltRingMat, yawRingGeo, yawRingMat);
    flawAnchor.add(manipulatorGroup);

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

    // Animated traveling wavefront pulse rings inside the 3D beam cone (pooled once per rebuild)
    const waveRingsCreated: THREE.Mesh[] = [];
    let echoRingCreated: THREE.Mesh | null = null;
    if (showBeamVector) {
      const ringGeo = new THREE.TorusGeometry(isHit ? 0.56 : 0.44, 0.032, 8, 28);
      disposables.push(ringGeo);
      const ringColor = waveMode === 'longitudinal' ? 0x34d399 : 0x38bdf8;
      const ringQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), beamUnitRef);
      for (let i = 0; i < 3; i++) {
        const ringMat = new THREE.MeshBasicMaterial({
          color: ringColor,
          transparent: true,
          opacity: 0.35,
          depthWrite: false,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.quaternion.copy(ringQuat);
        ring.position.lerpVectors(probePoint, flawCenter, (i + 1) / 4);
        disposables.push(ringMat);
        waveRingsCreated.push(ring);
        group.add(ring);
      }

      const echoMat = new THREE.MeshBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: isHit ? 0.45 : 0.0,
        depthWrite: false,
      });
      echoRingCreated = new THREE.Mesh(ringGeo, echoMat);
      echoRingCreated.quaternion.copy(ringQuat);
      echoRingCreated.position.copy(flawCenter);
      disposables.push(echoMat);
      group.add(echoRingCreated);
    }

    // Bind animated object refs for zero-rebuild 60fps spring physics in renderLoop
    animObjectsRef.current = {
      flawAnchor,
      echoArrow: echoArrowRef,
      normalArrow: normalArrowRef,
      manipulatorGroup,
      axisHaloMats,
      gimbalTiltRing,
      gimbalYawRing,
      beamUnit: beamUnitRef.clone(),
      beamLen: beamLenRef,
      probePoint: probePoint.clone(),
      flawCenter: flawCenter.clone(),
      waveRings: waveRingsCreated,
      echoRing: echoRingCreated,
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
    activeGroove,
    flaw,
    flawDepthMm,
    simDepthMm,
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

  const activeStandardEval = useMemo(
    () =>
      getDefectCodeTolerance(flaw.id, selectedStandardId, plateThicknessMm, {
        lengthMm: volumetricStats.L,
        heightMm: volumetricStats.effThroughWallH,
        pctDac: volumetricStats.decayedEchoPct,
      }),
    [flaw.id, selectedStandardId, plateThicknessMm, volumetricStats.L, volumetricStats.effThroughWallH, volumetricStats.decayedEchoPct],
  );
  const evalDepthZoneCode =
    volumetricStats.remainingLigamentMm <= 2.0 || volumetricStats.depthRatioPct > 85
      ? 'Z4-ROOT'
      : volumetricStats.upperLigamentMm <= 2.0 || volumetricStats.depthRatioPct < 20
      ? 'Z1-CAP'
      : volumetricStats.depthRatioPct < 35
      ? 'Z2-UPR'
      : volumetricStats.depthRatioPct <= 65
      ? 'Z3-MID'
      : 'Z3B-LWR';

  const multiCodeEval = useMemo(
    () =>
      evaluateDefectMultiCodeVerdicts({
        flawId: flaw.id,
        plateThicknessMm,
        lengthMm: volumetricStats.L,
        effThroughWallHMm: volumetricStats.effThroughWallH,
        wallLossPct: volumetricStats.wallLossPct,
        remainingLigamentMm: volumetricStats.remainingLigamentMm,
        depthZoneCode: evalDepthZoneCode,
        isVolumetric: volumetricStats.isVolumetric,
        incidenceAngleDeg: volumetricStats.incidenceAngleDeg,
        echoAmplitudePct: volumetricStats.decayedEchoPct,
      }),
    [
      flaw.id,
      plateThicknessMm,
      volumetricStats.L,
      volumetricStats.effThroughWallH,
      volumetricStats.wallLossPct,
      volumetricStats.remainingLigamentMm,
      evalDepthZoneCode,
      volumetricStats.isVolumetric,
      volumetricStats.incidenceAngleDeg,
      volumetricStats.decayedEchoPct,
    ],
  );

  // Detect per-row pass/fail transitions and flash subtle highlight animations
  useEffect(() => {
    const groups: Array<{ id: string; verdicts: CodeVerdictCell[] }> = [
      { id: 'envelope', verdicts: multiCodeEval.envelopeVerdicts },
      { id: 'height', verdicts: multiCodeEval.heightVerdicts },
      { id: 'volume', verdicts: multiCodeEval.volumeVerdicts },
      { id: 'depth', verdicts: multiCodeEval.depthZoneVerdicts },
      { id: 'ligaments', verdicts: multiCodeEval.ligamentVerdicts },
      { id: 'orientation', verdicts: multiCodeEval.orientationVerdicts },
    ];
    const nextSigs: Record<string, string> = {};
    groups.forEach((g) => {
      nextSigs[g.id] = g.verdicts.map((v) => `${v.codeId}:${v.status}`).join('|');
    });

    if (prevVerdictSigsRef.current === null) {
      prevVerdictSigsRef.current = nextSigs;
      return;
    }

    const prev = prevVerdictSigsRef.current;
    const flashes: Record<string, 'pass' | 'fail'> = {};
    groups.forEach((g) => {
      const prevSig = prev[g.id];
      const nextSig = nextSigs[g.id];
      if (prevSig && prevSig !== nextSig) {
        const prevMap = new Map(prevSig.split('|').map((pair) => pair.split(':') as [string, string]));
        let becameFail = false;
        let becamePass = false;
        g.verdicts.forEach((v) => {
          const oldStatus = prevMap.get(v.codeId);
          if (oldStatus && oldStatus !== v.status) {
            if (v.status === 'fail') becameFail = true;
            else becamePass = true;
          }
        });
        if (becameFail) flashes[g.id] = 'fail';
        else if (becamePass) flashes[g.id] = 'pass';
      }
    });

    prevVerdictSigsRef.current = nextSigs;
    if (Object.keys(flashes).length > 0) {
      setRowVerdictFlash(flashes);
      if (verdictFlashTimerRef.current) clearTimeout(verdictFlashTimerRef.current);
      verdictFlashTimerRef.current = setTimeout(() => setRowVerdictFlash({}), 960);
    }
  }, [multiCodeEval]);

  useEffect(() => {
    return () => {
      if (verdictFlashTimerRef.current) clearTimeout(verdictFlashTimerRef.current);
    };
  }, []);

  const effectiveReject = activeStandardEval.reject;
  const statusTone = effectiveReject ? 'text-rose-400' : 'text-emerald-400';
  const badgeBorderTone = effectiveReject
    ? 'border-rose-500/45 bg-rose-950/35'
    : 'border-emerald-500/45 bg-emerald-950/35';

  return (
    <section
      data-testid="weld-flaw-3d-orientation-viewer"
      data-orienting={isOrienting ? 'true' : 'false'}
      dir={isAr ? 'rtl' : 'ltr'}
      className="flaw-orient-viewer rounded-2xl border border-cyan-500/40 bg-slate-950 overflow-hidden shadow-2xl"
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
          <div className="inline-flex rounded-lg border border-slate-700 bg-slate-950 p-0.5" role="group" aria-label={isAr ? 'وضع السحب' : 'Drag Interaction Mode'}>
            <button
              type="button"
              aria-pressed={dragMode === 'orbit'}
              onClick={() => setDragMode('orbit')}
              className={`flaw-orient-btn px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                dragMode === 'orbit' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {isAr ? 'تدوير الكاميرا' : 'Orbit'}
            </button>
            <button
              type="button"
              aria-pressed={dragMode === 'flaw'}
              onClick={() => setDragMode('flaw')}
              className={`flaw-orient-btn px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer flex items-center gap-1 ${
                dragMode === 'flaw' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Move3d className="w-3 h-3" />
              <span>{isAr ? 'تدوير العيب' : 'Rotate Flaw'}</span>
            </button>
          </div>
          {dragMode === 'flaw' && (
            <div
              data-testid="axis-lock-controls"
              role="group"
              aria-label={isAr ? 'قفل محور الدوران' : 'Rotational Axis Lock'}
              className="inline-flex rounded-lg border border-amber-500/40 bg-slate-950 p-0.5"
            >
              {(
                [
                  { id: 'free', label: isAr ? 'حر' : 'Free' },
                  { id: 'tilt', label: 'α Tilt' },
                  { id: 'yaw', label: 'β Yaw' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={axisLock === opt.id}
                  onClick={() => setAxisLock(opt.id)}
                  className={`flaw-orient-btn px-1.5 py-0.5 rounded text-[9.5px] font-bold cursor-pointer ${
                    axisLock === opt.id
                      ? opt.id === 'tilt'
                        ? 'bg-amber-500/25 text-amber-300'
                        : opt.id === 'yaw'
                        ? 'bg-cyan-500/25 text-cyan-300'
                        : 'bg-slate-700 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            aria-pressed={showVolumetricOverlay}
            onClick={() => {
              setShowVolumetricOverlay((v) => {
                const next = !v;
                if (next) {
                  setOverlayAnimKey((k) => k + 1);
                  setTableAnimKey((k) => k + 1);
                }
                return next;
              });
            }}
            className={`flaw-orient-btn px-2.5 py-1 rounded-lg border text-[10.5px] font-bold cursor-pointer flex items-center gap-1 ${
              showVolumetricOverlay
                ? 'bg-cyan-950 text-cyan-300 border-cyan-500/60'
                : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            <Ruler className="w-3 h-3" />
            <span>{isAr ? 'شبكة التحجيم الحجمي' : 'Volumetric Overlay'}</span>
          </button>
          {flatVsCurvedCompare && (
            <button
              type="button"
              aria-pressed={showCompareStrip}
              onClick={() => setShowCompareStrip((c) => !c)}
              className={`flaw-orient-btn px-2 py-1 rounded-lg border text-[10.5px] font-bold cursor-pointer flex items-center gap-1 ${
                showCompareStrip
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-500/60'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              <GitCompare className="w-3 h-3" />
              <span>{isAr ? 'مقارنة Flat/Curved' : 'Compare Flat/Curved'}</span>
            </button>
          )}
          {onSaveSnapshot && (
            <button
              type="button"
              onClick={handleSaveCurrentSnapshot}
              className={`flaw-orient-btn px-2.5 py-1 rounded-lg border text-[10.5px] font-bold cursor-pointer flex items-center gap-1 ${
                snapshotSavedFlash
                  ? 'bg-emerald-600 text-white border-emerald-400'
                  : 'bg-sky-950 text-sky-200 border-sky-500/60 hover:bg-sky-900'
              }`}
            >
              <Camera className="w-3 h-3" />
              <span>
                {snapshotSavedFlash
                  ? isAr
                    ? 'تم الحفظ!'
                    : 'Snapshot Saved'
                  : isAr
                  ? 'حفظ لقطة 3D'
                  : 'Save 3D Snapshot'}
              </span>
            </button>
          )}
          <button
            type="button"
            data-testid="viewer-lang-toggle"
            aria-label={isAr ? 'تبديل اللغة إلى الإنجليزية' : 'Switch viewer language to Arabic'}
            onClick={() => setActiveLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'))}
            className="flaw-orient-btn px-2 py-1 rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:text-white hover:border-cyan-500/60 text-[10.5px] font-bold cursor-pointer flex items-center gap-1"
          >
            <Languages className="w-3 h-3 text-cyan-400 shrink-0" />
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>
          <div
            className="relative inline-flex"
            onMouseEnter={() => setShowStandardTooltip(true)}
            onMouseLeave={() => setShowStandardTooltip(false)}
            onFocus={() => setShowStandardTooltip(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setShowStandardTooltip(false);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setShowStandardTooltip(false);
            }}
          >
            <div
              data-testid="viewer-standard-badge"
              data-active-code={selectedStandardId}
              data-verdict={effectiveReject ? 'fail' : 'pass'}
              data-spring-seq={badgeAnimSeq}
              data-spring-active={badgeAnimSeq > 0 ? 'true' : 'false'}
              title={`${activeStandardEval.clauseRef} — ${
                isAr ? activeStandardEval.evaluationExplanation.ar : activeStandardEval.evaluationExplanation.en
              }`}
              className={`inline-flex items-center gap-1.5 font-black text-[10.5px] px-2 py-0.5 rounded-lg border transition-colors duration-200 ${badgeBorderTone} ${
                badgeAnimSeq > 0
                  ? `${badgeAnimSeq % 2 === 1 ? 'std-badge-spring-a' : 'std-badge-spring-b'} ${
                      effectiveReject ? 'std-badge-spring-fail' : 'std-badge-spring-pass'
                    }`
                  : ''
              }`}
            >
              <select
                data-testid="viewer-standard-selector"
                aria-label={isAr ? 'اختيار كود القبول القياسي (ASME / API / ISO)' : 'Select active compliance standard (ASME / API / ISO)'}
                aria-describedby={showStandardTooltip ? 'viewer-standard-rules-tooltip' : undefined}
                value={selectedStandardId}
                onChange={(e) => {
                  const nextCode = e.target.value as InspectionCodeId;
                  setSelectedStandardId(nextCode);
                  onActiveCodeChange?.(nextCode);
                }}
                className="bg-transparent text-slate-100 text-[10.5px] font-bold focus:outline-none cursor-pointer"
              >
                {INSPECTION_CODES_META.map((meta) => (
                  <option key={meta.id} value={meta.id} className="bg-slate-950 text-slate-100">
                    {meta.shortLabel}
                  </option>
                ))}
              </select>
              <span className="opacity-40 text-slate-400">|</span>
              <span
                key={`${selectedStandardId}-${badgeAnimSeq}`}
                data-testid="viewer-standard-verdict-text"
                className={`${statusTone} ${badgeAnimSeq > 0 ? 'std-verdict-pop' : ''}`}
              >
                {effectiveReject ? (isAr ? 'مرفوض' : 'REJECT') : isAr ? 'مقبول' : 'ACCEPT'}
              </span>
            </div>

            {showStandardTooltip && (() => {
              const activeCodeMeta =
                INSPECTION_CODES_META.find((m) => m.id === selectedStandardId) || INSPECTION_CODES_META[0];
              return (
                <div
                  id="viewer-standard-rules-tooltip"
                  role="tooltip"
                  data-testid="viewer-standard-tooltip"
                  dir={isAr ? 'rtl' : 'ltr'}
                  className="std-tooltip-enter absolute end-0 top-full mt-2 w-80 max-w-[90vw] z-40 rounded-xl border border-slate-700 bg-slate-950/95 shadow-2xl p-3 text-start font-sans text-[10.5px] leading-relaxed text-slate-200 backdrop-blur-md"
                >
                  <div className="flex items-start justify-between gap-2 pb-2 mb-2 border-b border-slate-800">
                    <div className="min-w-0">
                      <div className="text-[11px] font-black text-white leading-snug">
                        {isAr ? activeCodeMeta.fullTitle.ar : activeCodeMeta.fullTitle.en}
                      </div>
                      <div className="text-[9.5px] font-mono text-cyan-300 mt-0.5">
                        {activeStandardEval.clauseRef}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 px-1.5 py-0.5 rounded border text-[9px] font-black font-mono ${
                        effectiveReject
                          ? 'border-rose-500/50 bg-rose-950/70 text-rose-300'
                          : 'border-emerald-500/50 bg-emerald-950/70 text-emerald-300'
                      }`}
                    >
                      {effectiveReject ? (isAr ? 'مرفوض' : 'REJECT') : isAr ? 'مقبول' : 'ACCEPT'}
                    </span>
                  </div>

                  <p className="text-slate-300 mb-2">
                    {isAr ? activeCodeMeta.clauseSummary.ar : activeCodeMeta.clauseSummary.en}
                  </p>

                  <div className="rounded-lg border border-slate-800 bg-slate-900/75 p-2 space-y-1 font-mono text-[9.5px] tabular-nums">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">{isAr ? 'الحد الأقصى للطول:' : 'Max Length:'}</span>
                      <strong className={activeStandardEval.isZeroTolerance ? 'text-rose-300' : 'text-cyan-200'}>
                        {activeStandardEval.isZeroTolerance
                          ? isAr
                            ? '0 مم (صفر سماحية)'
                            : '0 mm (Zero Tolerance)'
                          : `${activeStandardEval.maxLengthMm.toFixed(1)} mm`}
                      </strong>
                    </div>
                    {activeStandardEval.maxHeightOrDepthMm !== null && (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-400">{isAr ? 'الحد الأقصى للارتفاع/العمق:' : 'Max Height/Depth:'}</span>
                        <strong className="text-cyan-200">{activeStandardEval.maxHeightOrDepthMm.toFixed(1)} mm</strong>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">{isAr ? 'معيار السعة:' : 'Amplitude Rule:'}</span>
                      <strong className="text-amber-300 text-end">
                        {isAr ? activeStandardEval.amplitudeCriterion.ar : activeStandardEval.amplitudeCriterion.en}
                      </strong>
                    </div>
                  </div>

                  <div className="mt-2 text-[9.5px] text-slate-400">
                    {isAr ? activeStandardEval.evaluationExplanation.ar : activeStandardEval.evaluationExplanation.en}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>

      {/* Volumetric Defect Sizing Telemetry Strip (Always crisp, non-overlapping) */}
      <div
        data-testid="volumetric-sizing-readout"
        className="px-4 py-2.5 border-b border-slate-800/80 bg-slate-950 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 font-mono text-[11px] tabular-nums"
      >
        <div className="flaw-orient-readout-cell">
          <span className="text-[9.5px] text-slate-400 block">
            {isAr ? 'الأبعاد (L × Δh × W)' : 'Envelope (L × Δh × W)'}
          </span>
          <span className="text-white font-bold">
            {volumetricStats.L.toFixed(1)}×{volumetricStats.H.toFixed(1)}×{volumetricStats.W.toFixed(1)} mm
          </span>
        </div>
        <div className="flaw-orient-readout-cell">
          <span className="text-[9.5px] text-slate-400 block">
            {isAr ? 'حجم العيب (Volume)' : 'Defect Volume'}
          </span>
          <span className="text-cyan-300 font-black">{volumetricStats.volumeMm3.toFixed(1)} mm³</span>
        </div>
        <div className="flaw-orient-readout-cell">
          <span className="text-[9.5px] text-slate-400 block">
            {isAr ? 'القطر المكافئ (D_eq)' : 'Equiv. Sphere (D_eq)'}
          </span>
          <span className="text-sky-300 font-bold">{volumetricStats.eqSphereDiaMm.toFixed(2)} mm</span>
        </div>
        <div className="flaw-orient-readout-cell flaw-orient-readout-angle">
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
        <div className="flaw-orient-readout-cell flaw-orient-readout-angle">
          <span className="text-[9.5px] text-slate-400 block">
            {isAr ? 'زاوية السقوط على السطح' : 'Beam-Normal Incidence'}
          </span>
          <span className="text-amber-300 font-bold">{volumetricStats.incidenceAngleDeg.toFixed(1)}°</span>
        </div>
        <div className="flaw-orient-readout-cell flaw-orient-readout-angle">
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
            {` · ${volumetricStats.decayedEchoPct}% FSH`}
          </span>
        </div>
      </div>

      {/* Interactive Defect Depth Slider — Wall Penetration & Echo Amplitude Decay */}
      <div
        data-testid="depth-penetration-controls"
        className="px-4 py-2 border-b border-slate-800/80 bg-slate-900/60 flex flex-wrap items-center gap-3 font-mono text-[10.5px] tabular-nums"
      >
        <label className="flex items-center gap-2 flex-1 min-w-[220px]">
          <span className="text-cyan-300 font-bold whitespace-nowrap">
            {isAr ? 'عمق العيب (d):' : 'Defect Depth (d):'}
          </span>
          <input
            type="range"
            data-testid="defect-depth-slider"
            aria-label={isAr ? 'منزلق عمق العيب واختراق الجدار وتلاشي الصدى' : 'Defect Depth Penetration and Echo Decay Slider'}
            min={1}
            max={Math.max(2, Number((plateThicknessMm - 0.5).toFixed(1)))}
            step={0.5}
            value={Math.max(1, Math.min(Math.max(2, plateThicknessMm - 0.5), simDepthMm))}
            onChange={(e) => {
              const nextD = Number(e.target.value);
              setSimDepthMm(nextD);
              setUserAdjustedDepth(true);
              onSyncedDepthChange?.(nextD);
            }}
            className="flex-1 accent-cyan-400 cursor-pointer h-1.5 rounded bg-slate-800"
          />
        </label>

        {/* Interactive Mini Echo Decay Curve Sparkline (scrubbable, synced with A-Scan/S-Scan & PDF) */}
        {(() => {
          const maxD = Math.max(2, Number((plateThicknessMm - 0.5).toFixed(1)));
          const sw = 104;
          const sh = 24;
          const pts: string[] = [];
          const steps = 16;
          for (let i = 0; i <= steps; i++) {
            const d = 1 + ((maxD - 1) * i) / steps;
            const s = computeEchoDecaySample({
              depthMm: d,
              baseDepthMm: flawDepthMm,
              beamAngleDeg,
              waveMode: waveMode === 'longitudinal' ? 'longitudinal' : 'shear',
              refEchoPct: echoAmplitudePct,
            });
            const px = ((d - 1) / Math.max(1, maxD - 1)) * sw;
            const py = sh - (s.echoPct / 100) * (sh - 4) - 2;
            pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
          }
          const markerX = ((volumetricStats.clampedDepthMm - 1) / Math.max(1, maxD - 1)) * sw;
          const markerY = sh - (volumetricStats.decayedEchoPct / 100) * (sh - 4) - 2;
          const dacY = sh - 0.8 * (sh - 4) - 2;
          const scrubToClientX = (clientX: number, rect: DOMRect) => {
            const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
            const nextD = Math.round((1 + ratio * (maxD - 1)) * 2) / 2;
            setSimDepthMm(nextD);
            setUserAdjustedDepth(true);
            onSyncedDepthChange?.(nextD);
          };
          return (
            <svg
              data-testid="depth-decay-sparkline"
              data-spring-seq={decayAnimSeq}
              data-spring-active={decayAnimSeq > 0 ? 'true' : 'false'}
              width={sw}
              height={sh}
              viewBox={`0 0 ${sw} ${sh}`}
              role="img"
              aria-label={
                isAr
                  ? 'منحنى تلاشي سعة الصدى التفاعلي حسب العمق'
                  : 'Interactive ultrasonic echo amplitude decay curve versus depth'
              }
              onClick={(e) => scrubToClientX(e.clientX, e.currentTarget.getBoundingClientRect())}
              className={`rounded border border-slate-700/80 bg-slate-950/90 cursor-ew-resize shrink-0 ${
                decayAnimSeq > 0
                  ? decayAnimSeq % 2 === 1
                    ? 'decay-curve-spring-a'
                    : 'decay-curve-spring-b'
                  : ''
              }`}
            >
              <line
                x1={0}
                y1={dacY}
                x2={sw}
                y2={dacY}
                stroke="rgba(245,158,11,0.55)"
                strokeDasharray="2,2"
                strokeWidth="0.9"
              />
              <polyline
                fill="none"
                stroke="#22d3ee"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={pts.join(' ')}
              />
              <circle
                data-testid="depth-decay-sparkline-marker"
                cx={Math.max(2, Math.min(sw - 2, markerX))}
                cy={Math.max(2, Math.min(sh - 2, markerY))}
                r="2.8"
                fill="#fb7185"
                stroke="#ffffff"
                strokeWidth="1"
                className="decay-marker-spring"
              />
            </svg>
          );
        })()}

        <div className="flex flex-wrap items-center gap-2">
          <span
            data-testid="depth-penetration-readout"
            className="px-2 py-0.5 rounded border border-cyan-500/40 bg-cyan-950/50 text-cyan-200 font-bold"
          >
            {volumetricStats.clampedDepthMm.toFixed(1)} mm ({volumetricStats.depthRatioPct.toFixed(0)}% t)
          </span>
          <span className="text-slate-400">
            S=<strong className="text-slate-200">{volumetricStats.soundPathMm.toFixed(1)} mm</strong>
          </span>
          <span
            data-testid="echo-decay-readout"
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-slate-700 bg-slate-950"
          >
            <span className="text-slate-400">{isAr ? 'الصدى:' : 'Echo:'}</span>
            <span className="w-14 h-2 rounded-full bg-slate-800 overflow-hidden inline-block" aria-hidden="true">
              <span
                className={`block h-full decay-bar-spring ${
                  volumetricStats.decayedEchoPct >= 70
                    ? 'bg-emerald-400'
                    : volumetricStats.decayedEchoPct >= 35
                    ? 'bg-amber-400'
                    : 'bg-rose-400'
                }`}
                style={{ width: `${volumetricStats.decayedEchoPct}%` }}
              />
            </span>
            <strong
              className={
                volumetricStats.decayedEchoPct >= 70
                  ? 'text-emerald-300'
                  : volumetricStats.decayedEchoPct >= 35
                  ? 'text-amber-300'
                  : 'text-rose-300'
              }
            >
              {volumetricStats.decayedEchoPct}% FSH
            </strong>
            <span className="text-rose-300/90 text-[9.5px]">
              (-{volumetricStats.attenuationDb.toFixed(1)} dB)
            </span>
          </span>
          {(Math.abs(simDepthMm - flawDepthMm) > 0.1 || userAdjustedDepth) && (
            <button
              type="button"
              data-testid="reset-defect-depth-btn"
              onClick={() => {
                setSimDepthMm(flawDepthMm);
                setUserAdjustedDepth(false);
                onSyncedDepthChange?.(null);
              }}
              className="px-2 py-0.5 rounded border border-slate-700 bg-slate-950 text-slate-300 hover:text-white hover:border-cyan-500/60 text-[9.5px] font-bold cursor-pointer"
            >
              {isAr ? 'إعادة العمق' : 'Reset'}
            </button>
          )}
          <span
            data-testid="live-sync-status-badge"
            data-synced={userAdjustedDepth || userAdjustedOrient ? 'true' : 'false'}
            data-sync-source={userAdjustedDepth ? depthSyncSource : userAdjustedOrient ? '3d' : 'idle'}
            className={`px-1.5 py-0.5 rounded border text-[9px] font-bold whitespace-nowrap ${
              userAdjustedDepth || userAdjustedOrient
                ? depthSyncSource === 'scan'
                  ? 'border-amber-500/50 bg-amber-950/60 text-amber-200'
                  : 'border-cyan-500/50 bg-cyan-950/60 text-cyan-200'
                : 'border-slate-700 bg-slate-950 text-slate-400'
            }`}
          >
            {userAdjustedDepth || userAdjustedOrient
              ? depthSyncSource === 'scan'
                ? isAr
                  ? 'مزامنة A/S → 3D'
                  : 'A/S → 3D Synced'
                : isAr
                ? 'مزامنة A/S نشطة'
                : 'A/S-Scan Synced'
              : isAr
              ? 'مزامنة جاهزة'
              : 'Sync Ready'}
          </span>
        </div>
      </div>

      {/* Real-Time Engineering Alert Banner for Code Violations */}
      {(() => {
        const criticalAlerts: string[] = [];
        const warningAlerts: string[] = [];

        if (multiCodeEval.overall.asme.reject) criticalAlerts.push('ASME VIII');
        if (multiCodeEval.overall.api.reject) criticalAlerts.push('API 1104');
        if (multiCodeEval.overall.iso.reject) criticalAlerts.push('ISO 11666');

        if (evalDepthZoneCode === 'Z4-ROOT' && !volumetricStats.isVolumetric) {
          criticalAlerts.push(isAr ? 'تعرض منطقة الجذر Z4-ROOT' : 'Z4-ROOT Planar Exposure');
        }
        if (volumetricStats.remainingLigamentMm < plateThicknessMm * 0.25) {
          criticalAlerts.push(
            isAr
              ? `رباط رقيق (${volumetricStats.remainingLigamentMm.toFixed(1)} مم)`
              : `Thin Ligament (${volumetricStats.remainingLigamentMm.toFixed(1)} mm)`,
          );
        }
        if (volumetricStats.decayedEchoPct >= 80) {
          warningAlerts.push(
            isAr
              ? `صدى مرتفع ${volumetricStats.decayedEchoPct}% FSH`
              : `High Echo ${volumetricStats.decayedEchoPct}% FSH`,
          );
        }
        if (!volumetricStats.isVolumetric && volumetricStats.incidenceAngleDeg > 35) {
          warningAlerts.push(
            isAr
              ? `زاوية سقوط حادة (${volumetricStats.incidenceAngleDeg.toFixed(1)}°)`
              : `Grazing Angle (${volumetricStats.incidenceAngleDeg.toFixed(1)}°)`,
          );
        }

        const severity =
          criticalAlerts.length > 0 ? 'critical' : warningAlerts.length > 0 ? 'warning' : 'clear';
        const items = [...criticalAlerts, ...warningAlerts];

        return (
          <div
            data-testid="code-violation-alert-banner"
            data-severity={severity}
            role="status"
            aria-live="polite"
            className={`px-4 py-1.5 border-b flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] ${
              severity === 'critical'
                ? 'border-rose-500/40 bg-rose-950/35 text-rose-200'
                : severity === 'warning'
                ? 'border-amber-500/40 bg-amber-950/30 text-amber-200'
                : 'border-emerald-500/35 bg-emerald-950/25 text-emerald-200'
            }`}
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {severity === 'clear' ? (
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : (
                <AlertTriangle
                  className={`w-3.5 h-3.5 shrink-0 ${
                    severity === 'critical' ? 'text-rose-400' : 'text-amber-400'
                  }`}
                />
              )}
              <strong className="uppercase tracking-wide">
                {severity === 'critical'
                  ? isAr
                    ? 'تنبيه هندسي — مخالفة كود:'
                    : 'Engineering Alert — Code Violation:'
                  : severity === 'warning'
                  ? isAr
                    ? 'تحذير فحص:'
                    : 'Inspection Advisory:'
                  : isAr
                  ? 'حالة الامتثال:'
                  : 'Compliance Status:'}
              </strong>
              <span>
                {severity === 'clear'
                  ? isAr
                    ? 'لا توجد مخالفات حرجة ضمن المعايير النشطة.'
                    : 'No critical ASME/API/ISO code violations detected.'
                  : items.join(' · ')}
              </span>
            </div>
            {severity !== 'clear' && (
              <button
                type="button"
                data-testid="alert-banner-filter-fail-btn"
                onClick={() => {
                  setTableOpen(true);
                  setVerdictFilter('any_fail');
                }}
                className="px-2 py-0.5 rounded border border-current/40 bg-slate-950/60 hover:bg-slate-900 font-bold text-[9.5px] cursor-pointer whitespace-nowrap"
              >
                {isAr ? 'عرض الصفوف المخالفة' : 'View FAIL Rows'}
              </button>
            )}
          </div>
        );
      })()}

      {/* Optional Side-by-Side Flat Plate vs Curved Pipe Comparison Strip */}
      {showCompareStrip && flatVsCurvedCompare && (
        <div
          data-testid="flat-vs-curved-compare-strip"
          className="px-4 py-2.5 border-b border-emerald-500/30 bg-emerald-950/20 grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px] tabular-nums"
        >
          <div className="p-2 rounded-lg bg-slate-950/90 border border-slate-800">
            <span className="text-[9.5px] text-slate-400 block">
              {isAr ? 'لوح مسطح (Flat Plate)' : 'Flat Plate Reference'}
            </span>
            <span className="text-white font-bold">
              Depth {flatVsCurvedCompare.flatDepthMm.toFixed(1)}mm · ½Skip {flatVsCurvedCompare.flatHalfSkipMm.toFixed(1)}mm
            </span>
          </div>
          <div className="p-2 rounded-lg bg-slate-950/90 border border-emerald-500/40">
            <span className="text-[9.5px] text-emerald-300 block">
              {isAr ? `أنبوب منحني (OD ${pipeOuterDiameterMm}mm)` : `Curved Pipe (OD ${pipeOuterDiameterMm}mm)`}
            </span>
            <span className="text-emerald-200 font-bold">
              Depth {flatVsCurvedCompare.curvedDepthMm.toFixed(1)}mm · ½Skip {flatVsCurvedCompare.curvedHalfSkipMm.toFixed(1)}mm
            </span>
          </div>
          <div className="p-2 rounded-lg bg-slate-950/90 border border-amber-500/40">
            <span className="text-[9.5px] text-amber-300 block">
              {isAr ? 'فرق تصحيح الانحناء (Curvature Δ)' : 'Curvature Correction Δ'}
            </span>
            <span className="text-amber-200 font-black">
              ΔD {(flatVsCurvedCompare.curvedDepthMm - flatVsCurvedCompare.flatDepthMm).toFixed(2)}mm · Δ½S{' '}
              {(flatVsCurvedCompare.curvedHalfSkipMm - flatVsCurvedCompare.flatHalfSkipMm).toFixed(1)}mm
            </span>
          </div>
        </div>
      )}

      {/* Dedicated Unobscured 3D Viewport Container with Mouse & Touch Drag Rotation */}
      <div
        data-testid="weld-3d-viewport"
        data-drag-mode={dragMode}
        data-axis-lock={axisLock}
        data-dragging={isDraggingFlaw ? 'true' : 'false'}
        onMouseDown={handleViewportMouseDown}
        onMouseMove={handleViewportMouseMove}
        onMouseUp={endFlawDrag}
        onMouseLeave={endFlawDrag}
        onTouchStart={handleViewportTouchStart}
        onTouchMove={handleViewportTouchMove}
        onTouchEnd={endFlawDrag}
        onTouchCancel={endFlawDrag}
        onDoubleClick={handleViewportDoubleClick}
        className={`flaw-orient-viewport relative bg-[#060b17] h-[300px] sm:h-[340px] select-none ${
          dragMode === 'flaw'
            ? isDraggingFlaw
              ? 'cursor-grabbing touch-none'
              : 'cursor-move touch-none'
            : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        {webglReady ? (
          <div ref={mountRef} className={`w-full h-full ${dragMode === 'flaw' ? 'pointer-events-none' : ''}`} />
        ) : (
          /* Graceful accessible fallback with smooth CSS-animated orientation gimbal */
          <div
            data-testid="weld-3d-fallback"
            className="w-full h-full flex flex-col items-center justify-center p-4 text-center font-mono text-xs text-slate-300 gap-3"
          >
            <div className="flaw-axis-glow-stage relative w-40 h-28 flex items-center justify-center border border-slate-800 rounded-xl bg-slate-900/50">
              {/* Glowing rotational gimbal rings + coordinate axes */}
              <div
                data-testid="gimbal-glow-axes"
                data-axis-lock={axisLock}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="flaw-axis-ring flaw-axis-ring-tilt absolute w-24 h-24 rounded-full border border-amber-400/60 opacity-60" />
                <div
                  className="flaw-axis-ring flaw-axis-ring-yaw absolute w-28 h-28 rounded-full border border-cyan-400/60 opacity-55"
                  style={{ transform: 'rotateX(68deg)' }}
                />
                <span className="flaw-axis-shaft flaw-axis-shaft-x absolute w-32 h-[1.5px] bg-rose-400/90 text-rose-400 opacity-75" />
                <span className="flaw-axis-shaft flaw-axis-shaft-y absolute h-20 w-[1.5px] bg-emerald-400/90 text-emerald-400 opacity-75" />
                <span
                  className="flaw-axis-shaft flaw-axis-shaft-z absolute w-24 h-[1.5px] bg-sky-400/90 text-sky-400 opacity-70"
                  style={{ transform: 'rotate(-32deg)' }}
                />
                <span className="absolute right-2 top-1/2 -translate-y-4 text-[8px] font-bold text-rose-300">X</span>
                <span className="absolute top-1.5 left-1/2 translate-x-1.5 text-[8px] font-bold text-emerald-300">Y</span>
                <span className="absolute bottom-2 left-3 text-[8px] font-bold text-sky-300">Z</span>
              </div>
              <div
                data-testid="weld-3d-gimbal-flaw"
                style={{
                  transform: `perspective(240px) rotateY(${-yawDeg}deg) rotateZ(${tiltDeg}deg)`,
                }}
                className="flaw-orient-gimbal relative z-10 w-12 h-8 border-2 border-cyan-400 bg-rose-500/30 rounded-sm flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.45)]"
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
        <div className="flaw-orient-badge pointer-events-none absolute top-2.5 left-3 text-[10px] font-mono text-slate-400 bg-[#060b17]/90 border border-slate-800 px-2 py-1 rounded tabular-nums">
          {dragMode === 'flaw'
            ? isAr
              ? `اسحب بالماوس/اللمس لتدوير العيب (Alt للدقة) · α=${tiltDeg}° · β=${yawDeg}°`
              : `Drag to rotate flaw (Alt fine) · α=${tiltDeg}° · β=${yawDeg}°`
            : isAr
            ? `اسحب لتدوير الكاميرا · Shift+سحب للعيب · α=${tiltDeg}° · β=${yawDeg}°`
            : `Drag to orbit · Shift+Drag rotates flaw · α=${tiltDeg}° · β=${yawDeg}°`}
        </div>

        {/* Toggleable Volumetric Height & Depth Proportions Overlay (Solid dark scrim, no backdrop-blur over WebGL) */}
        {showVolumetricOverlay && (
          <div
            key={overlayAnimKey}
            data-testid="volumetric-depth-height-overlay"
            className="vol-overlay-enter pointer-events-none absolute bottom-2.5 right-3 w-[198px] rounded-xl bg-[#060b17]/95 border border-cyan-500/45 p-2.5 font-mono text-[10px] text-slate-200 shadow-lg tabular-nums space-y-2"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-1">
              <span className="font-bold text-cyan-300">
                {isAr ? 'نسب الارتفاع والعمق' : 'Height / Depth Ratios'}
              </span>
              <span className="text-[9.5px] text-slate-400">t={plateThicknessMm}mm</span>
            </div>

            <div className="flex items-stretch gap-2.5">
              {/* Vertical Through-Wall Cross-Section Gauge */}
              <div className="flex flex-col items-center shrink-0">
                <span className="text-[8.5px] text-slate-500 leading-none mb-0.5">0</span>
                <div className="relative w-3.5 h-20 rounded-sm bg-slate-900 border border-slate-700 overflow-hidden">
                  {/* Upper ligament band */}
                  <div
                    className="absolute inset-x-0 top-0 bg-emerald-500/20"
                    style={{ height: `${volumetricStats.startDepthPct.toFixed(1)}%` }}
                  />
                  {/* Flaw through-wall band */}
                  <div
                    className={`vol-gauge-band-enter absolute inset-x-0 border-y ${
                      isCodeReject
                        ? 'bg-rose-500/80 border-rose-300'
                        : 'bg-amber-400/80 border-amber-200'
                    }`}
                    style={{
                      top: `${volumetricStats.startDepthPct.toFixed(1)}%`,
                      height: `${Math.max(4, volumetricStats.endDepthPct - volumetricStats.startDepthPct).toFixed(1)}%`,
                    }}
                  />
                  {/* Flaw center depth marker */}
                  <div
                    className="absolute inset-x-0 h-[1.5px] bg-cyan-200"
                    style={{ top: `${volumetricStats.depthRatioPct.toFixed(1)}%` }}
                  />
                  {/* Lower remaining ligament band */}
                  <div
                    className="absolute inset-x-0 bottom-0 bg-sky-500/20"
                    style={{ height: `${Math.max(0, 100 - volumetricStats.endDepthPct).toFixed(1)}%` }}
                  />
                </div>
                <span className="text-[8.5px] text-slate-500 leading-none mt-0.5">t</span>
              </div>

              {/* Exact Proportions Readout */}
              <div className="flex-1 space-y-1 text-[9.5px] leading-tight">
                <div className="flex justify-between gap-1">
                  <span className="text-slate-400">{isAr ? 'العمق (d/t):' : 'Depth (d/t):'}</span>
                  <strong className="text-cyan-300">{volumetricStats.depthRatioPct.toFixed(1)}%</strong>
                </div>
                <div className="flex justify-between gap-1">
                  <span className="text-slate-400">{isAr ? 'الارتفاع (Δh/t):' : 'Height (Δh/t):'}</span>
                  <strong className="text-rose-300">{volumetricStats.heightRatioPct.toFixed(1)}%</strong>
                </div>
                <div className="flex justify-between gap-1">
                  <span className="text-slate-400">{isAr ? 'الفعلي (h_eff/t):' : 'Eff. h/t:'}</span>
                  <strong className="text-amber-300">{volumetricStats.wallLossPct.toFixed(1)}%</strong>
                </div>
                <div className="flex justify-between gap-1">
                  <span className="text-slate-400">{isAr ? 'نسبة h/d:' : 'Ratio h/d:'}</span>
                  <strong className="text-white">{volumetricStats.heightToDepthRatio.toFixed(2)}</strong>
                </div>
                <div className="flex justify-between gap-1 pt-0.5 border-t border-slate-800/80">
                  <span className="text-slate-400">{isAr ? 'النطاق:' : 'Span:'}</span>
                  <strong className="text-slate-200">
                    {volumetricStats.upperLigamentMm.toFixed(1)}–{volumetricStats.flawEndDepthMm.toFixed(1)}mm
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )}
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
          <ChevronDown
            data-open={controlsOpen ? 'true' : 'false'}
            className="flaw-orient-chevron w-4 h-4 text-slate-400"
          />
        </button>

        <div
          data-testid="weld-3d-dock-grid"
          data-open={controlsOpen ? 'true' : 'false'}
          aria-hidden={!controlsOpen}
          className="flaw-orient-dock-grid"
        >
          <div className="flaw-orient-dock-inner">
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
                      tabIndex={controlsOpen ? 0 : -1}
                      aria-pressed={cameraPreset === cam.id}
                      onClick={() => applyCameraPreset(cam.id)}
                      className={`flaw-orient-btn px-2 py-1 rounded border text-[10.5px] font-bold cursor-pointer ${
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
                        tabIndex={controlsOpen ? 0 : -1}
                        aria-pressed={sectionMode === mode.id}
                        onClick={() => setSectionMode(mode.id)}
                        className={`flaw-orient-btn px-2 py-1 rounded border text-[10.5px] font-bold cursor-pointer flex items-center gap-1 ${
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
                    tabIndex={controlsOpen ? 0 : -1}
                    aria-pressed={showBeamVector}
                    onClick={() => setShowBeamVector((v) => !v)}
                    className={`flaw-orient-btn px-2 py-1 rounded border text-[10.5px] font-bold cursor-pointer ${
                      showBeamVector
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-500/60'
                        : 'bg-slate-950 text-slate-400 border-slate-700'
                    }`}
                  >
                    {isAr ? 'متجه الشعاع' : 'Beam Vector'}
                  </button>

                  <button
                    type="button"
                    tabIndex={controlsOpen ? 0 : -1}
                    onClick={() => {
                      setTiltDeg(getDefaultTiltDeg(flaw));
                      setYawDeg(flaw.recommendedSkewDeg || 0);
                      setFlawWidthMm(getDefaultWidthMm(flaw, flawHeightMm));
                      setCutawayPct(58);
                      setSectionMode('cutaway');
                      setUserAdjustedOrient(false);
                      applyCameraPreset('iso');
                    }}
                    className="flaw-orient-btn px-2 py-1 rounded border border-slate-700 bg-slate-950 text-slate-300 hover:text-white text-[10.5px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{isAr ? 'إعادة ضبط' : 'Reset'}</span>
                  </button>
                </div>
              </div>

              {/* Row 1.5: Weld Groove Profile (V / X / U-J) + Orientation Presets + Snap-to-Normal */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/70">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-400 text-[10px] mr-1">{isAr ? 'شكل الحز (Groove):' : 'Groove:'}</span>
                  {(
                    [
                      { id: 'single_v', label: 'V-Groove' },
                      { id: 'double_v', label: 'X (Double-V)' },
                      { id: 'j_groove', label: 'U/J-Groove' },
                    ] as const
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      tabIndex={controlsOpen ? 0 : -1}
                      aria-pressed={activeGroove === g.id}
                      onClick={() => setActiveGroove(g.id)}
                      className={`flaw-orient-btn px-2 py-1 rounded border text-[10.5px] font-bold cursor-pointer ${
                        activeGroove === g.id
                          ? 'bg-purple-600 text-white border-purple-400'
                          : 'bg-slate-950 text-slate-300 border-slate-700 hover:text-white'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-400 text-[10px] mr-1">{isAr ? 'أوضاع سريعة:' : 'Presets:'}</span>
                  {(
                    [
                      { id: 'crack_worst', ar: 'شرخ حرج', en: 'Crack' },
                      { id: 'lof_bevel', ar: 'انصهار 30°', en: 'Bevel LOF' },
                      { id: 'pore_vol', ar: 'مسامة حجمية', en: 'Pore' },
                      { id: 'lamination', ar: 'تورق أفقي', en: 'Lamination' },
                    ] as const
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      tabIndex={controlsOpen ? 0 : -1}
                      onClick={() => applyOrientationPreset(p.id)}
                      className="flaw-orient-btn px-2 py-1 rounded border border-slate-700 bg-slate-950 text-slate-300 hover:text-white hover:border-cyan-500/60 text-[10.5px] font-bold cursor-pointer"
                    >
                      {isAr ? p.ar : p.en}
                    </button>
                  ))}

                  <button
                    type="button"
                    tabIndex={controlsOpen ? 0 : -1}
                    onClick={handleSnapToNormal}
                    className="flaw-orient-btn px-2.5 py-1 rounded border border-emerald-500/60 bg-emerald-950 text-emerald-300 hover:bg-emerald-900 text-[10.5px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Crosshair className="w-3 h-3" />
                    <span>{isAr ? 'محاذاة عمودية للصدى' : 'Snap to Normal'}</span>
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
                    tabIndex={controlsOpen ? 0 : -1}
                    aria-label={isAr ? 'زاوية ميل العيب الرأسي' : 'Flaw Through-Wall Tilt Angle'}
                    value={tiltDeg}
                    onChange={(e) => {
                      setUserAdjustedOrient(true);
                      setTiltDeg(Number(e.target.value));
                    }}
                    className="flaw-orient-slider w-full accent-amber-500 cursor-pointer"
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
                    tabIndex={controlsOpen ? 0 : -1}
                    aria-label={isAr ? 'زاوية دوران العيب حول محور اللحام' : 'Flaw Weld-Axis Yaw Angle'}
                    value={yawDeg}
                    onChange={(e) => {
                      setUserAdjustedOrient(true);
                      setYawDeg(Number(e.target.value));
                    }}
                    className="flaw-orient-slider w-full accent-cyan-500 cursor-pointer"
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
                    tabIndex={controlsOpen ? 0 : -1}
                    aria-label={isAr ? 'عرض العيب الحجمي بالمليمتر' : 'Defect Volumetric Width'}
                    value={flawWidthMm}
                    onChange={(e) => {
                      setUserAdjustedOrient(true);
                      setFlawWidthMm(Number(e.target.value));
                    }}
                    className="flaw-orient-slider w-full accent-sky-500 cursor-pointer"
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
                    tabIndex={controlsOpen ? 0 : -1}
                    disabled={sectionMode !== 'cutaway'}
                    aria-label={isAr ? 'موضع شريحة القطع العرضي' : 'Cross-Section Cutaway Slice Position'}
                    value={cutawayPct}
                    onChange={(e) => setCutawayPct(Number(e.target.value))}
                    className="flaw-orient-slider w-full accent-emerald-500 cursor-pointer disabled:opacity-40"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Defect Sizing & Depth Classification Table */}
      <div
        data-testid="defect-sizing-classification-table"
        className="border-t border-slate-800 bg-slate-950 px-4 py-3 space-y-2.5 font-mono text-[11px]"
      >
        {(() => {
          const dPct = volumetricStats.depthRatioPct;
          const depthZone =
            volumetricStats.remainingLigamentMm <= 2.0 || dPct > 85
              ? {
                  label: isAr ? 'منطقة الجذر / الجدار الخلفي' : 'Root / Backwall Zone',
                  code: 'Z4-ROOT',
                  tone: 'text-rose-300 bg-rose-950/60 border-rose-500/40',
                }
              : volumetricStats.upperLigamentMm <= 2.0 || dPct < 20
              ? {
                  label: isAr ? 'قرب السطح / الغطاء' : 'Subsurface / Cap Zone',
                  code: 'Z1-CAP',
                  tone: 'text-amber-300 bg-amber-950/60 border-amber-500/40',
                }
              : dPct < 35
              ? {
                  label: isAr ? 'الثلث العلوي للحام' : 'Upper Third Wall',
                  code: 'Z2-UPR',
                  tone: 'text-sky-300 bg-sky-950/60 border-sky-500/40',
                }
              : dPct <= 65
              ? {
                  label: isAr ? 'منتصف السماكة (القلب)' : 'Mid-Wall Core',
                  code: 'Z3-MID',
                  tone: 'text-cyan-300 bg-cyan-950/60 border-cyan-500/40',
                }
              : {
                  label: isAr ? 'الثلث السفلي قرب الجذر' : 'Lower Third Wall',
                  code: 'Z3B-LWR',
                  tone: 'text-orange-300 bg-orange-950/60 border-orange-500/40',
                };

          const wallLossSeverity =
            volumetricStats.wallLossPct >= 25
              ? {
                  label: isAr ? 'حرج (≥25%)' : 'Critical (≥25%)',
                  tone: 'text-rose-300 bg-rose-950/60 border-rose-500/40',
                }
              : volumetricStats.wallLossPct >= 10
              ? {
                  label: isAr ? 'متوسط (10–25%)' : 'Moderate (10–25%)',
                  tone: 'text-amber-300 bg-amber-950/60 border-amber-500/40',
                }
              : {
                  label: isAr ? 'منخفض (<10%)' : 'Low (<10%)',
                  tone: 'text-emerald-300 bg-emerald-950/60 border-emerald-500/40',
                };

          const aspectClass =
            volumetricStats.aspectRatio >= 3
              ? isAr
                ? 'طولي ممتد (Linear)'
                : 'Linear / Elongated'
              : isAr
              ? 'مدمج / كروي (Compact)'
              : 'Compact / Globular';

          const orientClass = volumetricStats.isVolumetric
            ? {
                label: isAr ? 'متعدد الاتجاهات (حجمي)' : 'Omnidirectional',
                tone: 'text-sky-300',
              }
            : volumetricStats.incidenceAngleDeg <= 15
            ? {
                label: isAr ? 'انعكاس عمودي مثالي' : 'Optimal Specular',
                tone: 'text-emerald-300',
              }
            : volumetricStats.incidenceAngleDeg <= 35
            ? {
                label: isAr ? 'انعكاس متوسط' : 'Moderate Incidence',
                tone: 'text-amber-300',
              }
            : {
                label: isAr ? 'زاوية حادة / صدى ضعيف' : 'Grazing / Weak Echo',
                tone: 'text-rose-300',
              };

          type LegendKey = 'critical' | 'moderate' | 'geometry' | 'safe';

          const legendItems: Array<{
            key: LegendKey;
            swatchClass: string;
            pillClass: string;
            rowHighlightClass: string;
            label: string;
            criteria: string;
          }> = [
            {
              key: 'critical',
              swatchClass: 'bg-rose-400',
              pillClass: 'border-rose-500/45 bg-rose-950/50 text-rose-300',
              rowHighlightClass: 'bg-rose-950/35 border-s-2 border-s-rose-400',
              label: isAr ? 'حرج / مستوٍ' : 'Critical / Planar',
              criteria: isAr
                ? 'فقدان سماكة ≥25%، منطقة الجذر Z4، عيب مستوٍ، رباط <25%، أو زاوية سقوط >35°.'
                : 'Wall loss ≥25%, Z4-ROOT zone, planar flaw, root ligament <25%, or incidence >35°.',
            },
            {
              key: 'moderate',
              swatchClass: 'bg-amber-400',
              pillClass: 'border-amber-500/45 bg-amber-950/50 text-amber-300',
              rowHighlightClass: 'bg-amber-950/30 border-s-2 border-s-amber-400',
              label: isAr ? 'تحذير / متوسط' : 'Moderate / Linear',
              criteria: isAr
                ? 'فقدان سماكة 10–25%، عيب طولي (L/Δh≥3.0)، قرب الغطاء Z1، أو زاوية 15–35°.'
                : 'Wall loss 10–25%, linear aspect (L/Δh≥3.0), Z1-CAP subsurface, or 15–35° incidence.',
            },
            {
              key: 'geometry',
              swatchClass: 'bg-cyan-400',
              pillClass: 'border-cyan-500/45 bg-cyan-950/50 text-cyan-300',
              rowHighlightClass: 'bg-cyan-950/30 border-s-2 border-s-cyan-400',
              label: isAr ? 'هندسة / عمق' : 'Geometry / Zone',
              criteria: isAr
                ? 'نسب العمق والارتفاع (d/t, h/d)، منتصف السماكة Z2/Z3، أو حجم ثلاثي مكافئ.'
                : 'Depth/height ratios (d/t, h/d), Z2/Z3 wall zones, compact or volumetric (π/6·LWH).',
            },
            {
              key: 'safe',
              swatchClass: 'bg-emerald-400',
              pillClass: 'border-emerald-500/45 bg-emerald-950/50 text-emerald-300',
              rowHighlightClass: 'bg-emerald-950/30 border-s-2 border-s-emerald-400',
              label: isAr ? 'مثالي / آمن' : 'Optimal / Safe',
              criteria: isAr
                ? 'فقدان سماكة <10%، رباط متبقٍ آمن (≥25%)، أو انعكاس عمودي مثالي (≤15°).'
                : 'Wall loss <10%, adequate ligament (≥25% of t), or optimal specular echo (≤15°).',
            },
          ];

          const rows: Array<{
            rowId: string;
            metric: string;
            metricEn: string;
            value: string;
            proportion: string;
            proportionEn: string;
            classification: string;
            classificationEn: string;
            tone?: string;
            legendKey: LegendKey;
            verdicts: CodeVerdictCell[];
          }> = [
            {
              rowId: 'envelope',
              metric: isAr ? 'الطول × الارتفاع × العرض (L×Δh×W)' : 'Envelope (L × Δh × W)',
              metricEn: 'Envelope (L x dH x W)',
              value: `${volumetricStats.L.toFixed(1)} × ${volumetricStats.H.toFixed(1)} × ${volumetricStats.W.toFixed(1)} mm`,
              proportion: `L/Δh = ${volumetricStats.aspectRatio.toFixed(2)}`,
              proportionEn: `L/dH = ${volumetricStats.aspectRatio.toFixed(2)}`,
              classification: aspectClass,
              classificationEn: volumetricStats.aspectRatio >= 3 ? 'Linear / Elongated' : 'Compact / Globular',
              tone: volumetricStats.aspectRatio >= 3 ? 'text-amber-300' : 'text-cyan-300',
              legendKey: volumetricStats.aspectRatio >= 3 ? 'moderate' : 'geometry',
              verdicts: multiCodeEval.envelopeVerdicts,
            },
            {
              rowId: 'height',
              metric: isAr ? 'الارتفاع الفعلي عبر السماكة (h_eff)' : 'Projected Through-Wall (h_eff)',
              metricEn: 'Projected Through-Wall (h_eff)',
              value: `${volumetricStats.effThroughWallH.toFixed(2)} mm`,
              proportion: isAr
                ? `${volumetricStats.wallLossPct.toFixed(1)}% من t`
                : `${volumetricStats.wallLossPct.toFixed(1)}% of t`,
              proportionEn: `${volumetricStats.wallLossPct.toFixed(1)}% of t`,
              classification: wallLossSeverity.label,
              classificationEn:
                volumetricStats.wallLossPct >= 25
                  ? 'Critical (>=25%)'
                  : volumetricStats.wallLossPct >= 10
                  ? 'Moderate (10-25%)'
                  : 'Low (<10%)',
              tone: volumetricStats.wallLossPct >= 25 ? 'text-rose-300' : volumetricStats.wallLossPct >= 10 ? 'text-amber-300' : 'text-emerald-300',
              legendKey: volumetricStats.wallLossPct >= 25 ? 'critical' : volumetricStats.wallLossPct >= 10 ? 'moderate' : 'safe',
              verdicts: multiCodeEval.heightVerdicts,
            },
            {
              rowId: 'volume',
              metric: isAr ? 'الحجم الثلاثي والقطر المكافئ' : 'Volume & Equiv. Sphere (D_eq)',
              metricEn: 'Volume & Equiv. Sphere (D_eq)',
              value: `${volumetricStats.volumeMm3.toFixed(1)} mm³ (Ø ${volumetricStats.eqSphereDiaMm.toFixed(2)} mm)`,
              proportion: volumetricStats.isVolumetric ? 'π/6 · LWH' : 'L · W · H',
              proportionEn: volumetricStats.isVolumetric ? 'pi/6 * LWH' : 'L * W * H',
              classification: volumetricStats.isVolumetric
                ? isAr
                  ? 'عيب حجمي (Volumetric)'
                  : 'Volumetric Discontinuity'
                : isAr
                ? 'عيب مستوٍ (Planar)'
                : 'Planar Discontinuity',
              classificationEn: volumetricStats.isVolumetric ? 'Volumetric Discontinuity' : 'Planar Discontinuity',
              tone: volumetricStats.isVolumetric ? 'text-sky-300' : 'text-rose-300',
              legendKey: volumetricStats.isVolumetric ? 'geometry' : 'critical',
              verdicts: multiCodeEval.volumeVerdicts,
            },
            {
              rowId: 'depth',
              metric: isAr ? 'عمق المركز ونطاق السماكة' : 'Depth Center & Through-Wall Span',
              metricEn: 'Depth Center & Through-Wall Span',
              value: `${volumetricStats.clampedDepthMm.toFixed(1)} mm (${volumetricStats.upperLigamentMm.toFixed(1)}–${volumetricStats.flawEndDepthMm.toFixed(1)} mm)`,
              proportion: `d/t = ${volumetricStats.depthRatioPct.toFixed(1)}% · h/d = ${volumetricStats.heightToDepthRatio.toFixed(2)}`,
              proportionEn: `d/t = ${volumetricStats.depthRatioPct.toFixed(1)}% | h/d = ${volumetricStats.heightToDepthRatio.toFixed(2)}`,
              classification: `${depthZone.code} · ${depthZone.label}`,
              classificationEn: `${depthZone.code} | ${
                depthZone.code === 'Z4-ROOT'
                  ? 'Root / Backwall Zone'
                  : depthZone.code === 'Z1-CAP'
                  ? 'Subsurface / Cap Zone'
                  : depthZone.code === 'Z2-UPR'
                  ? 'Upper Third Wall'
                  : depthZone.code === 'Z3-MID'
                  ? 'Mid-Wall Core'
                  : 'Lower Third Wall'
              }`,
              tone: 'text-cyan-300',
              legendKey:
                depthZone.code === 'Z4-ROOT'
                  ? 'critical'
                  : depthZone.code === 'Z1-CAP'
                  ? 'moderate'
                  : 'geometry',
              verdicts: multiCodeEval.depthZoneVerdicts,
            },
            {
              rowId: 'ligaments',
              metric: isAr ? 'السماكة المتبقية (العلوية / السفلية)' : 'Ligaments (Upper / Lower)',
              metricEn: 'Ligaments (Upper / Lower)',
              value: `${volumetricStats.upperLigamentMm.toFixed(1)} mm / ${volumetricStats.remainingLigamentMm.toFixed(1)} mm`,
              proportion: isAr
                ? `${(100 - volumetricStats.wallLossPct).toFixed(1)}% سليم`
                : `${(100 - volumetricStats.wallLossPct).toFixed(1)}% intact`,
              proportionEn: `${(100 - volumetricStats.wallLossPct).toFixed(1)}% intact`,
              classification:
                volumetricStats.remainingLigamentMm < plateThicknessMm * 0.25
                  ? isAr
                    ? 'قريب من الاختراق الخلفي'
                    : 'Thin Root Ligament'
                  : isAr
                  ? 'رباط هيكلي آمن'
                  : 'Adequate Ligament',
              classificationEn:
                volumetricStats.remainingLigamentMm < plateThicknessMm * 0.25
                  ? 'Thin Root Ligament'
                  : 'Adequate Ligament',
              tone:
                volumetricStats.remainingLigamentMm < plateThicknessMm * 0.25 ? 'text-rose-300' : 'text-emerald-300',
              legendKey: volumetricStats.remainingLigamentMm < plateThicknessMm * 0.25 ? 'critical' : 'safe',
              verdicts: multiCodeEval.ligamentVerdicts,
            },
            {
              rowId: 'orientation',
              metric: isAr ? 'التوجيه والانعكاس الصوتي' : 'Orientation & Acoustic Efficiency',
              metricEn: 'Orientation & Acoustic Efficiency',
              value: `α=${tiltDeg}° · β=${yawDeg}° · θᵢ=${volumetricStats.incidenceAngleDeg.toFixed(1)}°`,
              proportion: `${volumetricStats.reflectionEfficiencyPct}% ${isAr ? 'صدى' : 'echo'} · ${volumetricStats.decayedEchoPct}% FSH (-${volumetricStats.attenuationDb.toFixed(1)} dB)`,
              proportionEn: `${volumetricStats.reflectionEfficiencyPct}% echo | ${volumetricStats.decayedEchoPct}% FSH (-${volumetricStats.attenuationDb.toFixed(1)} dB)`,
              classification: orientClass.label,
              classificationEn: volumetricStats.isVolumetric
                ? 'Omnidirectional'
                : volumetricStats.incidenceAngleDeg <= 15
                ? 'Optimal Specular'
                : volumetricStats.incidenceAngleDeg <= 35
                ? 'Moderate Incidence'
                : 'Grazing / Weak Echo',
              tone: orientClass.tone,
              legendKey: volumetricStats.isVolumetric
                ? 'geometry'
                : volumetricStats.incidenceAngleDeg <= 15
                ? 'safe'
                : volumetricStats.incidenceAngleDeg <= 35
                ? 'moderate'
                : 'critical',
              verdicts: multiCodeEval.orientationVerdicts,
            },
          ];

          const matchesVerdictFilter = (r: (typeof rows)[number]): boolean => {
            if (verdictFilter === 'all') return true;
            const statusOf = (codeId: CodeVerdictCell['codeId']) =>
              r.verdicts.find((v) => v.codeId === codeId)?.status;
            if (verdictFilter === 'any_fail') return r.verdicts.some((v) => v.status === 'fail');
            if (verdictFilter === 'all_pass') return r.verdicts.every((v) => v.status === 'pass');
            if (verdictFilter === 'asme_fail') return statusOf('asme_viii') === 'fail';
            if (verdictFilter === 'asme_pass') return statusOf('asme_viii') === 'pass';
            if (verdictFilter === 'api_fail') return statusOf('api_1104') === 'fail';
            if (verdictFilter === 'api_pass') return statusOf('api_1104') === 'pass';
            if (verdictFilter === 'iso_fail') return statusOf('iso_11666') === 'fail';
            if (verdictFilter === 'iso_pass') return statusOf('iso_11666') === 'pass';
            return true;
          };

          const filteredRows = rows.filter(matchesVerdictFilter);

          const buildExportPayload = () => {
            const meta: SizingExportMetadata = {
              language: activeLanguage,
              flawId: flaw.id,
              flawCodeSymbol: flaw.codeSymbol,
              flawNameEn: flaw.name.en,
              flawNameAr: flaw.name.ar,
              specimenGeometry,
              pipeOuterDiameterMm,
              plateThicknessMm,
              grooveType: activeGroove,
              beamAngleDeg,
              tiltDeg,
              yawDeg,
              incidenceAngleDeg: volumetricStats.incidenceAngleDeg,
              wallLossPct: volumetricStats.wallLossPct,
              volumeMm3: volumetricStats.volumeMm3,
              isVolumetric: volumetricStats.isVolumetric,
              depthZoneCode: depthZone.code,
              depthZoneLabel: depthZone.label,
              wallLossSeverityLabel: wallLossSeverity.label,
              currentDepthMm: volumetricStats.clampedDepthMm,
              baseDepthMm: flawDepthMm,
              waveMode,
              decayedEchoPct: volumetricStats.decayedEchoPct,
              attenuationDb: volumetricStats.attenuationDb,
              refEchoPct:
                typeof echoAmplitudePct === 'number' && echoAmplitudePct > 0
                  ? Math.min(82, echoAmplitudePct)
                  : 82,
              overallVerdicts: multiCodeEval.overall,
            };
            const exportRows: SizingExportRow[] = filteredRows.map((r) => ({
              metric: r.metric,
              value: r.value,
              proportion: r.proportion,
              classification: r.classification,
              verdicts: r.verdicts,
            }));
            const englishRows: SizingExportRow[] = filteredRows.map((r) => ({
              metric: r.metricEn,
              value: r.value,
              proportion: r.proportionEn,
              classification: r.classificationEn,
              verdicts: r.verdicts,
            }));
            return { meta, exportRows, englishRows };
          };

          const triggerExportFlash = (type: 'csv' | 'pdf') => {
            setExportFlash(type);
            if (exportTimerRef.current) clearTimeout(exportTimerRef.current);
            exportTimerRef.current = setTimeout(() => setExportFlash(null), 1800);
          };

          const handleExportCsv = () => {
            const { meta, exportRows } = buildExportPayload();
            const csv = buildDefectSizingCsv(meta, exportRows);
            triggerCsvDownload(csv, `defect-sizing-${flaw.codeSymbol.toLowerCase()}-${plateThicknessMm}mm.csv`);
            triggerExportFlash('csv');
          };

          const handleExportPdf = () => {
            const { meta, englishRows } = buildExportPayload();
            const doc = buildDefectSizingPdf(meta, englishRows);
            doc.save(`defect-sizing-${flaw.codeSymbol.toLowerCase()}-${plateThicknessMm}mm.pdf`);
            triggerExportFlash('pdf');
          };

          const activeLegend = legendItems.find((item) => item.key === activeLegendKey) || null;
          const overallCodes = [
            { id: 'asme_viii' as const, label: 'ASME VIII', data: multiCodeEval.overall.asme },
            { id: 'api_1104' as const, label: 'API 1104', data: multiCodeEval.overall.api },
            { id: 'iso_11666' as const, label: 'ISO 11666', data: multiCodeEval.overall.iso },
          ];

          return (
            <>
              <button
                type="button"
                aria-expanded={tableOpen}
                data-testid="toggle-defect-sizing-table-btn"
                onClick={() => {
                  setTableOpen((o) => {
                    const next = !o;
                    if (next) setTableAnimKey((k) => k + 1);
                    return next;
                  });
                }}
                className="w-full flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-800/80 cursor-pointer hover:opacity-95 transition-opacity text-start"
              >
                <div className="flex items-center gap-1.5 text-slate-100 font-bold text-[11px]">
                  <Table2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>
                    {isAr
                      ? 'جدول التحجيم التفصيلي وتصنيف العمق'
                      : 'Detailed Defect Sizing & Depth Classification'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[9.5px] font-bold">
                  <span className={`px-2 py-0.5 rounded border ${depthZone.tone}`}>
                    {depthZone.code}: {depthZone.label}
                  </span>
                  <span className={`px-2 py-0.5 rounded border ${wallLossSeverity.tone}`}>
                    {wallLossSeverity.label}
                  </span>
                  <ChevronDown
                    data-open={tableOpen ? 'true' : 'false'}
                    className="flaw-orient-chevron w-3.5 h-3.5 text-slate-400 shrink-0"
                  />
                </div>
              </button>

              {tableOpen && (
                <div key={tableAnimKey} className="space-y-2" data-testid="defect-sizing-table-body">
                  {/* Live Multi-Code Verdict Summary Strip & Compact CSV/PDF Export Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800/90 bg-slate-900/50 px-2.5 py-1.5">
                    <div
                      data-testid="multi-code-verdict-strip"
                      className="flex flex-wrap items-center gap-1.5"
                      role="group"
                      aria-label={isAr ? 'أحكام الأكواد الدولية المباشرة' : 'Live International Code Verdicts'}
                    >
                      <span className="text-[9.5px] text-slate-400 font-bold me-0.5">
                        {isAr ? 'الأكواد:' : 'Codes:'}
                      </span>
                      {overallCodes.map((c) => {
                        const isFail = c.data.reject;
                        const isSelectedStd = selectedStandardId === c.id;
                        return (
                          <span
                            key={c.id}
                            data-testid={`overall-verdict-${c.id}`}
                            data-verdict={isFail ? 'fail' : 'pass'}
                            data-active-standard={isSelectedStd ? 'true' : 'false'}
                            title={`${c.data.clauseRef} — ${isAr ? c.data.evaluationExplanation.ar : c.data.evaluationExplanation.en}`}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[9.5px] font-bold tabular-nums transition-all ${
                              isFail
                                ? 'border-rose-500/50 bg-rose-950/60 text-rose-300'
                                : 'border-emerald-500/50 bg-emerald-950/60 text-emerald-300'
                            } ${
                              isSelectedStd
                                ? `ring-1 ring-cyan-400/90 ${
                                    badgeAnimSeq > 0
                                      ? `${badgeAnimSeq % 2 === 1 ? 'std-badge-spring-a' : 'std-badge-spring-b'} ${
                                          isFail ? 'std-badge-spring-fail' : 'std-badge-spring-pass'
                                        }`
                                      : ''
                                  }`
                                : 'opacity-85'
                            }`}
                          >
                            <span>{c.label}:</span>
                            <span>{isFail ? (isAr ? 'مرفوض' : 'REJECT') : isAr ? 'مقبول' : 'ACCEPT'}</span>
                          </span>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <label className="inline-flex items-center gap-1 text-[9.5px] text-slate-300 font-bold">
                        <Filter className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span className="sr-only">
                          {isAr ? 'تصفية حسب حكم الكود القياسي' : 'Filter by standard compliance verdict'}
                        </span>
                        <select
                          data-testid="verdict-filter-select"
                          aria-label={isAr ? 'تصفية حسب حكم ASME و API و ISO' : 'Filter rows by ASME, API, and ISO verdict'}
                          value={verdictFilter}
                          onChange={(e) => setVerdictFilter(e.target.value as typeof verdictFilter)}
                          className="rounded border border-slate-700 bg-slate-950 text-slate-100 text-[9.5px] font-bold px-2 py-0.5 cursor-pointer focus:outline-none focus:border-cyan-500/70"
                        >
                          <option value="all">{isAr ? 'كل الصفوف (الجميع)' : 'All Verdicts'}</option>
                          <option value="any_fail">{isAr ? 'أي رفض قياسي (FAIL)' : 'Any Standard: FAIL'}</option>
                          <option value="all_pass">{isAr ? 'قبول بكل الأكواد (PASS)' : 'All Standards: PASS'}</option>
                          <optgroup label="ASME VIII">
                            <option value="asme_fail">{isAr ? 'ASME VIII: مرفوض (FAIL)' : 'ASME VIII: FAIL'}</option>
                            <option value="asme_pass">{isAr ? 'ASME VIII: مقبول (PASS)' : 'ASME VIII: PASS'}</option>
                          </optgroup>
                          <optgroup label="API 1104">
                            <option value="api_fail">{isAr ? 'API 1104: مرفوض (FAIL)' : 'API 1104: FAIL'}</option>
                            <option value="api_pass">{isAr ? 'API 1104: مقبول (PASS)' : 'API 1104: PASS'}</option>
                          </optgroup>
                          <optgroup label="ISO 11666">
                            <option value="iso_fail">{isAr ? 'ISO 11666: مرفوض (FAIL)' : 'ISO 11666: FAIL'}</option>
                            <option value="iso_pass">{isAr ? 'ISO 11666: مقبول (PASS)' : 'ISO 11666: PASS'}</option>
                          </optgroup>
                        </select>
                      </label>
                      <span
                        data-testid="verdict-filter-count"
                        className="text-[9px] text-slate-400 font-bold tabular-nums px-1"
                      >
                        {isAr
                          ? `${filteredRows.length}/${rows.length}`
                          : `${filteredRows.length}/${rows.length}`}
                      </span>
                      {verdictFilter !== 'all' && (
                        <button
                          type="button"
                          data-testid="verdict-filter-reset-btn"
                          onClick={() => setVerdictFilter('all')}
                          className="text-[9.5px] text-cyan-300 hover:text-white underline cursor-pointer"
                        >
                          {isAr ? 'إلغاء' : 'Clear'}
                        </button>
                      )}
                      <button
                        type="button"
                        data-testid="export-sizing-csv-btn"
                        onClick={handleExportCsv}
                        className={`flaw-orient-btn inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[9.5px] font-bold cursor-pointer ${
                          exportFlash === 'csv'
                            ? 'border-emerald-400 bg-emerald-600 text-white'
                            : 'border-slate-700 bg-slate-950 text-slate-200 hover:border-cyan-500/60 hover:text-cyan-200'
                        }`}
                      >
                        <FileSpreadsheet className="w-3 h-3 shrink-0" />
                        <span>
                          {exportFlash === 'csv'
                            ? isAr
                              ? 'تم CSV!'
                              : 'CSV Ready'
                            : isAr
                            ? 'تصدير CSV'
                            : 'CSV'}
                        </span>
                      </button>
                      <button
                        type="button"
                        data-testid="export-sizing-pdf-btn"
                        onClick={handleExportPdf}
                        className={`flaw-orient-btn inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[9.5px] font-bold cursor-pointer ${
                          exportFlash === 'pdf'
                            ? 'border-emerald-400 bg-emerald-600 text-white'
                            : 'border-slate-700 bg-slate-950 text-slate-200 hover:border-cyan-500/60 hover:text-cyan-200'
                        }`}
                      >
                        <FileText className="w-3 h-3 shrink-0" />
                        <span>
                          {exportFlash === 'pdf'
                            ? isAr
                              ? 'تم PDF!'
                              : 'PDF Ready'
                            : isAr
                            ? 'تصدير PDF'
                            : 'PDF'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Interactive Color-Coding Legend & Key */}
                  <div
                    data-testid="defect-sizing-legend"
                    className="rounded-lg border border-slate-800/90 bg-slate-900/60 px-2.5 py-2 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={isAr ? 'مفتاح ألوان تصنيف العيوب' : 'Defect Classification Color Key'}>
                        <span className="text-[9.5px] text-slate-400 font-bold me-1">
                          {isAr ? 'مفتاح الألوان:' : 'Color Key:'}
                        </span>
                        {legendItems.map((item) => {
                          const count = rows.filter((r) => r.legendKey === item.key).length;
                          const isSelected = activeLegendKey === item.key;
                          return (
                            <button
                              key={item.key}
                              type="button"
                              data-testid={`legend-key-${item.key}`}
                              aria-pressed={isSelected}
                              onClick={() => setActiveLegendKey((cur) => (cur === item.key ? null : item.key))}
                              className={`flaw-orient-btn inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9.5px] font-bold cursor-pointer tabular-nums ${
                                isSelected
                                  ? `${item.pillClass} ring-1 ring-current`
                                  : activeLegendKey
                                  ? 'border-slate-800 bg-slate-950/60 text-slate-500 hover:text-slate-200'
                                  : `${item.pillClass} opacity-90 hover:opacity-100`
                              }`}
                            >
                              <span className={`w-2 h-2 rounded-full shrink-0 ${item.swatchClass}`} aria-hidden="true" />
                              <span>{item.label}</span>
                              <span className="text-[9px] opacity-80">({count})</span>
                            </button>
                          );
                        })}
                      </div>
                      {activeLegendKey && (
                        <button
                          type="button"
                          data-testid="legend-clear-btn"
                          onClick={() => setActiveLegendKey(null)}
                          className="text-[9.5px] text-slate-400 hover:text-white underline cursor-pointer"
                        >
                          {isAr ? 'إظهار الكل' : 'Show All'}
                        </button>
                      )}
                    </div>

                    {activeLegend ? (
                      <div
                        data-testid="defect-sizing-legend-detail"
                        className="text-[9.5px] text-slate-200 border-t border-slate-800/80 pt-1 leading-relaxed"
                      >
                        <strong className="me-1">{activeLegend.label}:</strong>
                        {activeLegend.criteria}
                      </div>
                    ) : (
                      <div className="text-[9.5px] text-slate-500">
                        {isAr
                          ? 'اضغط على أي لون لتمييز الصفوف المطابقة وعرض معايير التصنيف.'
                          : 'Click any color swatch to highlight matching rows and inspect threshold criteria.'}
                      </div>
                    )}

                    {/* Interactive ASME / API / ISO Standard Compliance Legend & Color-Coding Key */}
                    <div
                      data-testid="standard-compliance-legend"
                      className="border-t border-slate-800/80 pt-2 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div
                          className="flex flex-wrap items-center gap-1.5"
                          role="group"
                          aria-label={
                            isAr
                              ? 'مفتاح ألوان التوافق مع معايير ASME و API و ISO'
                              : 'ASME, API, and ISO Standard Compliance Key'
                          }
                        >
                          <span className="text-[9.5px] text-slate-400 font-bold me-1">
                            {isAr ? 'مفتاح الأكواد القياسية:' : 'Compliance Key:'}
                          </span>
                          {(
                            [
                              {
                                id: 'asme_viii' as const,
                                label: 'ASME VIII',
                                dotClass: 'bg-sky-400',
                                pillClass: 'border-sky-500/45 bg-sky-950/45 text-sky-300',
                                filterFail: 'asme_fail' as const,
                                filterPass: 'asme_pass' as const,
                                data: multiCodeEval.overall.asme,
                              },
                              {
                                id: 'api_1104' as const,
                                label: 'API 1104',
                                dotClass: 'bg-amber-400',
                                pillClass: 'border-amber-500/45 bg-amber-950/45 text-amber-300',
                                filterFail: 'api_fail' as const,
                                filterPass: 'api_pass' as const,
                                data: multiCodeEval.overall.api,
                              },
                              {
                                id: 'iso_11666' as const,
                                label: 'ISO 11666',
                                dotClass: 'bg-violet-400',
                                pillClass: 'border-violet-500/45 bg-violet-950/45 text-violet-300',
                                filterFail: 'iso_fail' as const,
                                filterPass: 'iso_pass' as const,
                                data: multiCodeEval.overall.iso,
                              },
                            ]
                          ).map((std) => {
                            const passCount = rows.filter(
                              (r) => r.verdicts.find((v) => v.codeId === std.id)?.status === 'pass',
                            ).length;
                            const failCount = rows.length - passCount;
                            const isSelected = activeComplianceCode === std.id;
                            return (
                              <button
                                key={std.id}
                                type="button"
                                data-testid={`compliance-legend-${std.id}`}
                                aria-pressed={isSelected}
                                onClick={() => setActiveComplianceCode((cur) => (cur === std.id ? null : std.id))}
                                className={`flaw-orient-btn inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9.5px] font-bold cursor-pointer tabular-nums ${
                                  isSelected
                                    ? `${std.pillClass} ring-1 ring-current`
                                    : activeComplianceCode
                                    ? 'border-slate-800 bg-slate-950/60 text-slate-500 hover:text-slate-200'
                                    : `${std.pillClass} opacity-90 hover:opacity-100`
                                }`}
                              >
                                <span className={`w-2 h-2 rounded-full shrink-0 ${std.dotClass}`} aria-hidden="true" />
                                <span>{std.label}</span>
                                <span className="text-[8.5px] opacity-85">
                                  ({passCount}P / {failCount}F)
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-[9px] font-bold">
                          <span className="inline-flex items-center gap-1 text-emerald-300">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                            <span>{isAr ? 'قبول (PASS)' : 'PASS'}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 text-rose-300">
                            <span className="w-2 h-2 rounded-full bg-rose-400" aria-hidden="true" />
                            <span>{isAr ? 'رفض (FAIL)' : 'FAIL'}</span>
                          </span>
                          {activeComplianceCode && (
                            <button
                              type="button"
                              data-testid="compliance-legend-clear-btn"
                              onClick={() => setActiveComplianceCode(null)}
                              className="text-[9.5px] text-slate-400 hover:text-white underline cursor-pointer"
                            >
                              {isAr ? 'إلغاء التركيز' : 'Clear Focus'}
                            </button>
                          )}
                        </div>
                      </div>

                      {activeComplianceCode && (() => {
                        const selectedMeta =
                          activeComplianceCode === 'asme_viii'
                            ? {
                                label: 'ASME VIII',
                                data: multiCodeEval.overall.asme,
                                failFilter: 'asme_fail' as const,
                                passFilter: 'asme_pass' as const,
                              }
                            : activeComplianceCode === 'api_1104'
                            ? {
                                label: 'API 1104',
                                data: multiCodeEval.overall.api,
                                failFilter: 'api_fail' as const,
                                passFilter: 'api_pass' as const,
                              }
                            : {
                                label: 'ISO 11666',
                                data: multiCodeEval.overall.iso,
                                failFilter: 'iso_fail' as const,
                                passFilter: 'iso_pass' as const,
                              };
                        return (
                          <div
                            data-testid="compliance-legend-detail"
                            className="flex flex-wrap items-center justify-between gap-2 text-[9.5px] text-slate-200 rounded bg-slate-950/70 border border-slate-800 px-2 py-1"
                          >
                            <div className="leading-relaxed">
                              <strong className="me-1">{selectedMeta.label} ({selectedMeta.data.clauseRef}):</strong>
                              <span>
                                {isAr
                                  ? selectedMeta.data.toleranceRuleSummary.ar
                                  : selectedMeta.data.toleranceRuleSummary.en}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                data-testid="compliance-quick-filter-fail"
                                onClick={() => setVerdictFilter(selectedMeta.failFilter)}
                                className="px-1.5 py-0.5 rounded border border-rose-500/45 bg-rose-950/60 text-rose-300 hover:bg-rose-900/60 text-[9px] font-bold cursor-pointer"
                              >
                                {isAr ? 'تصفية المرفوض' : 'Filter FAIL'}
                              </button>
                              <button
                                type="button"
                                data-testid="compliance-quick-filter-pass"
                                onClick={() => setVerdictFilter(selectedMeta.passFilter)}
                                className="px-1.5 py-0.5 rounded border border-emerald-500/45 bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/60 text-[9px] font-bold cursor-pointer"
                              >
                                {isAr ? 'تصفية المقبول' : 'Filter PASS'}
                              </button>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-start border-collapse border border-slate-800 tabular-nums text-[10.5px]">
                      <thead>
                        <tr className="bg-slate-900/90 text-slate-400 text-[9.5px] uppercase">
                          <th className="p-2 border border-slate-800 text-start">
                            {isAr ? 'المعيار الهندسي' : 'Parameter'}
                          </th>
                          <th className="p-2 border border-slate-800 text-start">
                            {isAr ? 'القيمة المقاسة' : 'Measured Value'}
                          </th>
                          <th className="p-2 border border-slate-800 text-start">
                            {isAr ? 'النسبة / المعادلة' : 'Ratio / Model'}
                          </th>
                          <th className="p-2 border border-slate-800 text-start">
                            {isAr ? 'التصنيف الفني' : 'Classification'}
                          </th>
                          <th className="p-2 border border-slate-800 text-start">
                            {isAr ? 'حكم ASME / API / ISO' : 'ASME / API / ISO'}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRows.length === 0 ? (
                          <tr data-testid="verdict-filter-empty">
                            <td colSpan={5} className="p-4 text-center text-slate-400 border border-slate-800 bg-slate-900/30">
                              <span className="me-2">
                                {isAr
                                  ? 'لا توجد صفوف مطابقة لمعيار التصفية المحدد.'
                                  : 'No rows match the selected standard compliance verdict filter.'}
                              </span>
                              <button
                                type="button"
                                onClick={() => setVerdictFilter('all')}
                                className="text-cyan-300 hover:text-white underline font-bold cursor-pointer"
                              >
                                {isAr ? 'إظهار كل الصفوف' : 'Reset Filter'}
                              </button>
                            </td>
                          </tr>
                        ) : (
                          filteredRows.map((r, idx) => {
                            const isMatch = activeLegendKey !== null && r.legendKey === activeLegendKey;
                            const isDimmed = activeLegendKey !== null && !isMatch;
                            const matchClass = isMatch
                              ? legendItems.find((i) => i.key === r.legendKey)?.rowHighlightClass || ''
                              : '';
                            const flashTone = rowVerdictFlash[r.rowId];
                            const flashClass =
                              flashTone === 'fail'
                                ? 'vol-row-verdict-fail'
                                : flashTone === 'pass'
                                ? 'vol-row-verdict-pass'
                                : '';
                            return (
                              <tr
                                key={r.rowId}
                                data-legend-key={r.legendKey}
                                data-highlighted={isMatch ? 'true' : 'false'}
                                data-verdict-flash={flashTone ?? 'none'}
                                style={{ ['--row-idx' as string]: idx }}
                                className={`vol-table-row-enter transition-colors duration-500 hover:bg-slate-900/50 ${matchClass} ${flashClass} ${
                                  isDimmed ? 'opacity-40' : ''
                                }`}
                              >
                                <td className="p-2 border border-slate-800 text-slate-300 font-semibold">{r.metric}</td>
                                <td className="p-2 border border-slate-800 text-white font-bold">{r.value}</td>
                                <td className="p-2 border border-slate-800 text-slate-400">{r.proportion}</td>
                                <td className={`p-2 border border-slate-800 font-bold ${r.tone || 'text-slate-200'}`}>
                                  {r.classification}
                                </td>
                                <td className="p-2 border border-slate-800">
                                  <div className="flex flex-wrap items-center gap-1">
                                    {r.verdicts.map((v) => {
                                      const isFail = v.status === 'fail';
                                      const reason = isAr ? v.reason.ar : v.reason.en;
                                      const verdictText = isAr
                                        ? isFail
                                          ? 'رفض'
                                          : 'قبول'
                                        : isFail
                                        ? 'FAIL'
                                        : 'PASS';
                                        return (
                                          <span
                                            key={v.codeId}
                                            data-code-verdict={`${v.codeId}:${v.status}`}
                                            data-code-focused={activeComplianceCode === v.codeId ? 'true' : 'false'}
                                            title={`${v.shortLabel} (${v.clauseRef}): ${reason}`}
                                            aria-label={`${v.shortLabel} ${verdictText} - ${reason}`}
                                            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border text-[9px] font-bold leading-none whitespace-nowrap transition-all ${
                                              isFail
                                                ? 'border-rose-500/45 bg-rose-950/60 text-rose-300'
                                                : 'border-emerald-500/45 bg-emerald-950/60 text-emerald-300'
                                            } ${
                                              activeComplianceCode
                                                ? activeComplianceCode === v.codeId
                                                  ? 'ring-1 ring-current opacity-100 scale-[1.03]'
                                                  : 'opacity-30'
                                                : ''
                                            }`}
                                          >
                                            <span>{v.shortLabel}</span>
                                            <span className="opacity-70">·</span>
                                            <span>{verdictText}</span>
                                          </span>
                                        );
                                    })}
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          );
        })()}
      </div>
    </section>
  );
};
