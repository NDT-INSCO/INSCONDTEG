import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Box,
  Compass,
  Eye,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { Language } from '../../../types';
import type { WeldGrooveType } from '../../../utils/pautWeldOverlayRenderer';

export type PautSceneDimensionMode = '3d' | '4d' | 'ar' | '7d';

export interface PautThreeSceneProps {
  language: Language;
  stageMode: 'calibration' | 'inspection';
  dimensionMode: PautSceneDimensionMode;
  onChangeDimensionMode?: (mode: PautSceneDimensionMode) => void;
  specimenGeometry: 'flat' | 'curved';
  weldGrooveType: WeldGrooveType;
  plateThicknessMm: number;
  probeIndexOffsetMm: number;
  encoderYmm: number;
  selectedAngleDeg: number;
  apertureElements: 16 | 32 | 64;
  focalDepthMm: number;
  showSkipMirror: boolean;
  xrayWeldMode: boolean;
  onToggleXrayWeld?: () => void;
  arHudVisible: boolean;
  onToggleArHud?: () => void;
  time4dProgress01: number;
  is4dPlaying: boolean;
  onToggle4dPlay?: () => void;
  onChangeTime4d?: (val: number) => void;
  flaw: {
    id: string;
    nameAr: string;
    nameEn: string;
    depthMm: number;
    heightMm: number;
    lengthMm: number;
    offsetXMm: number;
    verdict: 'ACCEPT' | 'REJECT';
    isHit: boolean;
  } | null;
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

function disposeObjectTree(obj: THREE.Object3D) {
  obj.traverse((child) => {
    const mesh = child as THREE.Mesh | THREE.Line | THREE.Points;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = (mesh as THREE.Mesh).material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => {
        const tex = (m as THREE.MeshStandardMaterial).map;
        if (tex) tex.dispose();
        m.dispose();
      });
    } else if (mat) {
      const tex = (mat as THREE.SpriteMaterial).map;
      if (tex) tex.dispose();
      mat.dispose();
    }
  });
}

function createArCalloutSprite(
  titleText: string,
  detailText: string,
  accentCss: string
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = 'rgba(4, 10, 24, 0.92)';
    ctx.strokeStyle = accentCss;
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(8, 8, canvas.width - 16, canvas.height - 16, 16);
    } else {
      ctx.rect(8, 8, canvas.width - 16, canvas.height - 16);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 30px monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(titleText, 26, 46);

    ctx.fillStyle = accentCss;
    ctx.font = 'bold 24px monospace';
    ctx.fillText(detailText, 26, 86);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.8, 0.7, 1);
  sprite.renderOrder = 20;
  return sprite;
}

function createPhasedBeamShader(baseColorHex: number, focalDepthFrac: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0.65 },
      uFocusFrac: { value: THREE.MathUtils.clamp(focalDepthFrac, 0.15, 0.95) },
      uIsHit: { value: 0 },
      uPrimary: { value: new THREE.Color(baseColorHex) },
      uFocusGlow: { value: new THREE.Color(0xfbbf24) },
      uEchoColor: { value: new THREE.Color(0x10b981) },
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
      uniform float uFocusFrac;
      uniform float uIsHit;
      uniform vec3 uPrimary;
      uniform vec3 uFocusGlow;
      uniform vec3 uEchoColor;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPos;

      void main() {
        float axial = clamp(1.0 - vUv.y, 0.0, 1.0);
        float frontMask = 1.0 - smoothstep(clamp(uProgress * 1.15, 0.08, 1.0) - 0.12, clamp(uProgress * 1.15, 0.08, 1.0) + 0.05, axial);
        float wave = pow(0.5 + 0.5 * cos((axial * 8.0 - uTime * 2.8) * 6.2831853), 2.5);
        float focalBand = exp(-pow((axial - uFocusFrac) / 0.14, 2.0));
        float echoWave = uIsHit * 0.45 * pow(0.5 + 0.5 * cos((axial * 7.5 + uTime * 3.1) * 6.2831853), 3.0);

        vec3 n = normalize(vNormal);
        vec3 v = normalize(vViewPos);
        float rim = pow(1.0 - abs(dot(n, v)), 1.3);

        vec3 col = mix(uPrimary, uFocusGlow, clamp(focalBand * 0.65 + wave * 0.35, 0.0, 1.0));
        col = mix(col, uEchoColor, clamp(echoWave, 0.0, 0.7));

        float alpha = clamp((0.24 + 0.56 * wave + focalBand * 0.25 + echoWave * 0.25) * frontMask * (0.55 + 0.5 * rim), 0.04, 0.85);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

export const PautThreeScene: React.FC<PautThreeSceneProps> = ({
  language,
  stageMode,
  dimensionMode,
  onChangeDimensionMode,
  specimenGeometry,
  weldGrooveType,
  plateThicknessMm,
  probeIndexOffsetMm,
  encoderYmm,
  selectedAngleDeg,
  apertureElements,
  focalDepthMm,
  showSkipMirror,
  xrayWeldMode,
  onToggleXrayWeld,
  arHudVisible,
  onToggleArHud,
  time4dProgress01,
  is4dPlaying,
  onToggle4dPlay,
  onChangeTime4d,
  flaw,
}) => {
  const isAr = language === 'ar';
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const rootGroupRef = useRef<THREE.Group | null>(null);
  const probeGroupRef = useRef<THREE.Group | null>(null);
  const wheelMeshRef = useRef<THREE.Mesh | null>(null);
  const beamShaderMatsRef = useRef<THREE.ShaderMaterial[]>([]);
  const pulseRingsRef = useRef<THREE.Mesh[]>([]);
  const arGroupRef = useRef<THREE.Group | null>(null);

  // Latest target refs so continuous animation loop reads smoothly without recreating WebGL context
  const liveTargetsRef = useRef({
    probeIndexOffsetMm,
    encoderYmm,
    selectedAngleDeg,
    time4dProgress01,
    is4dPlaying,
    isHit: Boolean(flaw?.isHit),
    dimensionMode,
    arHudVisible,
  });
  liveTargetsRef.current = {
    probeIndexOffsetMm,
    encoderYmm,
    selectedAngleDeg,
    time4dProgress01,
    is4dPlaying,
    isHit: Boolean(flaw?.isHit),
    dimensionMode,
    arHudVisible,
  };

  // -------------------------------------------------------------------------
  // 1. Initialize Three.js WebGLRenderer, RoomEnvironment, Lighting & Orbit
  // -------------------------------------------------------------------------
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = mount.clientWidth || 640;
    const height = mount.clientHeight || 360;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x040917);
    scene.fog = new THREE.FogExp2(0x040917, 0.022);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(7.6, 5.2, 8.2);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 4.2;
    controls.maxDistance = 24;
    controls.target.set(0.4, -0.35, 0);
    controlsRef.current = controls;

    mount.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const onContextRestored = () => setWebglUnavailable(false);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const pmrem = new THREE.PMREMGenerator(renderer);
    try {
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.05).texture;
    } catch {
      // safe fallback
    }
    pmrem.dispose();

    // Three-point studio lighting
    scene.add(new THREE.HemisphereLight(0xbbe1ff, 0x0f172a, 0.95));
    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
    keyLight.position.set(9, 14, 10);
    keyLight.castShadow = !isSoftwareGl;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.3);
    rimLight.position.set(-10, 8, -9);
    scene.add(rimLight);

    // Industrial workbench floor grid
    const grid = new THREE.GridHelper(22, 22, 0x1e293b, 0x0f172a);
    grid.position.y = -2.2;
    scene.add(grid);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);
    rootGroupRef.current = rootGroup;

    let rafId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (isDisposed) return;
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            rafId = window.setTimeout(poll, 6);
          } else {
            if (sync) gl.deleteSync(sync);
            rafId = window.setTimeout(cb, 75);
          }
        };
        rafId = window.setTimeout(poll, 6);
      } else {
        rafId = window.setTimeout(cb, 75);
      }
    };

    const animate = () => {
      if (isDisposed) return;
      const delta = Math.min(0.1, clock.getDelta());
      const elapsed = clock.getElapsedTime();
      const tgt = liveTargetsRef.current;

      // Smooth damped probe travel over X (index offset) & Z (encoder Y)
      if (probeGroupRef.current) {
        const targetX = THREE.MathUtils.clamp(tgt.probeIndexOffsetMm / 10, 1.4, 6.2);
        const targetZ = THREE.MathUtils.clamp((tgt.encoderYmm - 50) / 10, -2.5, 2.5);
        probeGroupRef.current.position.x = THREE.MathUtils.damp(
          probeGroupRef.current.position.x,
          targetX,
          10,
          delta
        );
        probeGroupRef.current.position.z = THREE.MathUtils.damp(
          probeGroupRef.current.position.z,
          targetZ,
          10,
          delta
        );

        if (wheelMeshRef.current) {
          wheelMeshRef.current.rotation.x = targetZ * 2.4;
        }
      }

      // 4D temporal wave progress (auto-oscillates smoothly if playing, else tracks scrubber)
      const wavePhase = tgt.is4dPlaying
        ? (elapsed * 0.48) % 1.0
        : THREE.MathUtils.clamp(tgt.time4dProgress01, 0.08, 1.0);

      for (const mat of beamShaderMatsRef.current) {
        mat.uniforms.uTime.value = elapsed;
        mat.uniforms.uProgress.value = tgt.dimensionMode === '4d' || tgt.dimensionMode === '7d' ? wavePhase : 0.96;
        mat.uniforms.uIsHit.value = tgt.isHit ? 1.0 : 0.0;
      }

      // Traveling 4D wavefront torus pulses
      pulseRingsRef.current.forEach((ring) => {
        const cfg = ring.userData.pautRing as
          | {
              startPos: THREE.Vector3;
              endPos: THREE.Vector3;
              phaseOffset: number;
              maxScale: number;
            }
          | undefined;
        if (!cfg) return;
        const t = (wavePhase + cfg.phaseOffset) % 1.0;
        ring.position.lerpVectors(cfg.startPos, cfg.endPos, t);
        const s = 0.35 + t * cfg.maxScale;
        ring.scale.set(s, s, s);
        if (ring.material instanceof THREE.MeshBasicMaterial) {
          ring.material.opacity = Math.sin(t * Math.PI) * 0.78;
        }
      });

      if (arGroupRef.current) {
        arGroupRef.current.visible = tgt.arHudVisible || tgt.dimensionMode === 'ar' || tgt.dimensionMode === '7d';
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        rafId = requestAnimationFrame(animate);
      }
    };
    animate();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width: w, height: h } = entry.contentRect;
          if (w > 0 && h > 0) {
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
          }
        }
      });
      ro.observe(mount);
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(rafId);
      ro?.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposeObjectTree(scene);
      scene.clear();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  // -------------------------------------------------------------------------
  // 2. Rebuild Composite 3D Assemblies on Geometry / Calibration / Flaw Change
  // -------------------------------------------------------------------------
  useEffect(() => {
    const root = rootGroupRef.current;
    if (!root) return;

    while (root.children.length > 0) {
      const ch = root.children[0];
      root.remove(ch);
      disposeObjectTree(ch);
    }
    beamShaderMatsRef.current = [];
    pulseRingsRef.current = [];
    probeGroupRef.current = null;
    wheelMeshRef.current = null;
    arGroupRef.current = null;

    const plateH = THREE.MathUtils.clamp((plateThicknessMm / 20) * 2.0, 1.2, 3.4);
    const plateW = 13.0;
    const plateD = 5.8;

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: xrayWeldMode ? 0.45 : 0.86,
      roughness: 0.28,
      transparent: xrayWeldMode,
      opacity: xrayWeldMode ? 0.34 : 1.0,
      depthWrite: !xrayWeldMode,
    });

    const weldCapMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
      roughness: 0.22,
      transparent: xrayWeldMode,
      opacity: xrayWeldMode ? 0.42 : 1.0,
      depthWrite: !xrayWeldMode,
    });

    const perspexMat = new THREE.MeshPhysicalMaterial({
      color: 0xa5f3fc,
      metalness: 0.05,
      roughness: 0.12,
      transparent: true,
      opacity: 0.72,
    });

    // -----------------------------------------------------------------------
    // SPECIMEN WORKPIECE GROUP (IIW V1 in Calibration vs Weldment in Field)
    // -----------------------------------------------------------------------
    const specimenGroup = new THREE.Group();

    if (stageMode === 'calibration') {
      // Composite IIW V1 Calibration Block + R100 Arc + SDH Holes
      const iiwSlab = new THREE.Mesh(new THREE.BoxGeometry(11.5, 2.2, 2.0), steelMat);
      iiwSlab.position.set(1.2, -1.1, 0);
      specimenGroup.add(iiwSlab);

      const arcGeo = new THREE.CylinderGeometry(2.2, 2.2, 2.0, 28, 1, false, -Math.PI / 2, Math.PI);
      arcGeo.rotateX(Math.PI / 2);
      const iiwArc = new THREE.Mesh(
        arcGeo,
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.94, roughness: 0.14 })
      );
      iiwArc.position.set(-4.5, -1.1, 0);
      specimenGroup.add(iiwArc);

      // 3 TCG Reference Side-Drilled Holes (1/4T, 1/2T, 3/4T)
      [-0.55, -1.1, -1.65].forEach((hy, idx) => {
        const sdhGeo = new THREE.CylinderGeometry(0.09, 0.09, 2.08, 14);
        sdhGeo.rotateX(Math.PI / 2);
        const sdh = new THREE.Mesh(sdhGeo, new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
        sdh.position.set(0.8 + idx * 1.4, hy, 0);
        specimenGroup.add(sdh);
      });
    } else if (specimenGeometry === 'curved') {
      // Composite Curved Pipe Segment + Girth Weld Band
      const pipeGeo = new THREE.CylinderGeometry(
        5.5,
        5.5,
        plateW,
        36,
        1,
        true,
        Math.PI * 0.25,
        Math.PI * 0.5
      );
      pipeGeo.rotateZ(Math.PI / 2);
      const pipeMesh = new THREE.Mesh(pipeGeo, steelMat);
      pipeMesh.position.set(0.5, -5.5, 0);
      specimenGroup.add(pipeMesh);

      const girthCrown = new THREE.Mesh(
        new THREE.TorusGeometry(5.53, 0.18, 12, 36, Math.PI * 0.5),
        weldCapMat
      );
      girthCrown.rotation.y = Math.PI / 2;
      girthCrown.rotation.z = Math.PI * 0.25;
      girthCrown.position.set(0, -5.5, 0);
      specimenGroup.add(girthCrown);
    } else {
      // Composite Flat Butt-Weld Plate + Bevel Cage + Crown + Root Pass + HAZ
      const plateGeo = new THREE.BoxGeometry(plateW, plateH, plateD);
      const plateMesh = new THREE.Mesh(plateGeo, steelMat);
      plateMesh.position.set(0.8, -plateH / 2, 0);
      plateMesh.receiveShadow = true;
      specimenGroup.add(plateMesh);

      const cage = new THREE.LineSegments(
        new THREE.EdgesGeometry(plateGeo),
        new THREE.LineBasicMaterial({
          color: xrayWeldMode ? 0x38bdf8 : 0x334155,
          transparent: true,
          opacity: xrayWeldMode ? 0.6 : 0.35,
        })
      );
      cage.position.copy(plateMesh.position);
      specimenGroup.add(cage);

      // Weld crown & root beads
      const crownGeo = new THREE.CylinderGeometry(0.45, 0.85, plateD, 16);
      crownGeo.rotateX(Math.PI / 2);
      const crownMesh = new THREE.Mesh(crownGeo, weldCapMat);
      crownMesh.position.set(0, 0.06, 0);
      specimenGroup.add(crownMesh);

      const rootGeo = new THREE.CylinderGeometry(0.28, 0.42, plateD, 14);
      rootGeo.rotateX(Math.PI / 2);
      const rootMesh = new THREE.Mesh(rootGeo, weldCapMat);
      rootMesh.position.set(0, -plateH, 0);
      specimenGroup.add(rootMesh);

      // Double-V vs Single-V bevel wireframe inside weld
      const bevelPts =
        weldGrooveType === 'double_v'
          ? [
              new THREE.Vector3(-0.95, 0, -plateD / 2),
              new THREE.Vector3(-0.18, -plateH / 2, -plateD / 2),
              new THREE.Vector3(-0.85, -plateH, -plateD / 2),
              new THREE.Vector3(0.85, -plateH, -plateD / 2),
              new THREE.Vector3(0.18, -plateH / 2, -plateD / 2),
              new THREE.Vector3(0.95, 0, -plateD / 2),
            ]
          : [
              new THREE.Vector3(-1.0, 0, -plateD / 2),
              new THREE.Vector3(-0.18, -plateH, -plateD / 2),
              new THREE.Vector3(0.18, -plateH, -plateD / 2),
              new THREE.Vector3(1.0, 0, -plateD / 2),
            ];
      const bevelGeo = new THREE.BufferGeometry().setFromPoints(bevelPts);
      specimenGroup.add(
        new THREE.LineLoop(
          bevelGeo,
          new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.6 })
        )
      );
    }
    root.add(specimenGroup);

    // -----------------------------------------------------------------------
    // 3D EMBEDDED DEFECT MESH + X-RAY HOLOGRAPHIC WIREFRAME CAGE
    // -----------------------------------------------------------------------
    if (stageMode === 'inspection' && flaw) {
      const fx = THREE.MathUtils.clamp(flaw.offsetXMm / 10, -2.5, 2.5);
      const fy = -THREE.MathUtils.clamp((flaw.depthMm / Math.max(1, plateThicknessMm)) * plateH, 0.2, plateH - 0.15);
      const fh = THREE.MathUtils.clamp((flaw.heightMm / Math.max(1, plateThicknessMm)) * plateH, 0.22, 1.1);
      const fl = THREE.MathUtils.clamp(flaw.lengthMm / 10, 0.4, 3.0);

      const flawColor = flaw.isHit ? 0x22d3ee : flaw.verdict === 'REJECT' ? 0xef4444 : 0xf59e0b;
      const flawMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, fh, fl),
        new THREE.MeshStandardMaterial({
          color: flawColor,
          emissive: flawColor,
          emissiveIntensity: flaw.isHit ? 1.4 : 0.65,
          transparent: true,
          opacity: 0.85,
          depthTest: false,
        })
      );
      flawMesh.position.set(fx, fy, 0);
      flawMesh.renderOrder = 10;
      root.add(flawMesh);

      const flawCage = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.36, fh + 0.08, fl + 0.08)),
        new THREE.LineBasicMaterial({
          color: flawColor,
          transparent: true,
          opacity: 0.95,
          depthTest: false,
        })
      );
      flawCage.position.copy(flawMesh.position);
      flawCage.renderOrder = 11;
      root.add(flawCage);
    }

    // -----------------------------------------------------------------------
    // COMPOSITE MULTI-ELEMENT PAUT PROBE + WEDGE + ENCODER WHEEL + COUPLANT
    // -----------------------------------------------------------------------
    const probeGroup = new THREE.Group();
    const startX = THREE.MathUtils.clamp(probeIndexOffsetMm / 10, 1.4, 6.2);
    const startZ = THREE.MathUtils.clamp((encoderYmm - 50) / 10, -2.5, 2.5);
    probeGroup.position.set(startX, 0, startZ);

    // 1. Rexolite Angled Wedge
    const wedge = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 0.72), perspexMat);
    wedge.position.set(0, 0.23, 0);
    probeGroup.add(wedge);

    // 2. Blue Couplant Gel Contact Film
    const couplant = new THREE.Mesh(
      new THREE.PlaneGeometry(1.28, 0.84),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    couplant.rotation.x = -Math.PI / 2;
    couplant.position.set(0, 0.015, 0);
    probeGroup.add(couplant);

    // 3. Phased Array Transducer Casing + Active Elements Strip
    const casing = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.56, 0.68),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5, roughness: 0.35 })
    );
    casing.position.set(0.05, 0.68, 0);
    casing.rotation.z = -0.18;
    probeGroup.add(casing);

    const activeElsCount = apertureElements === 64 ? 12 : apertureElements === 32 ? 8 : 5;
    for (let e = 0; e < activeElsCount; e++) {
      const elBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, 0.08, 0.48),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
      );
      elBar.position.set(-0.32 + (e / Math.max(1, activeElsCount - 1)) * 0.64, 0.43, 0);
      probeGroup.add(elBar);
    }

    // 4. Rotary Optical Wheel Encoder Mounted Rear of Wedge
    const wheelMount = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.14, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.3 })
    );
    wheelMount.position.set(0.75, 0.35, 0);
    probeGroup.add(wheelMount);

    const encoderWheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.12, 18),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.4, roughness: 0.4 })
    );
    encoderWheel.rotation.z = Math.PI / 2;
    encoderWheel.position.set(1.02, 0.25, 0);
    probeGroup.add(encoderWheel);
    wheelMeshRef.current = encoderWheel;

    // 5. Umbilical LEMO Coax Cable
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.2, 0.96, 0),
      new THREE.Vector3(0.8, 1.65, 0.3),
      new THREE.Vector3(2.1, 1.9, 1.1),
      new THREE.Vector3(3.4, 1.2, 1.8),
    ]);
    const cableMesh = new THREE.Mesh(
      new THREE.TubeGeometry(cableCurve, 18, 0.055, 8, false),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 })
    );
    probeGroup.add(cableMesh);

    // -----------------------------------------------------------------------
    // 4D SECTORIAL PHASED BEAM FAN + FOCUSED CONE + 1T/2T BOUNCE LEG
    // -----------------------------------------------------------------------
    const selRad = THREE.MathUtils.degToRad(selectedAngleDeg);
    const leg1Len = plateH / Math.max(0.25, Math.cos(selRad));
    const dx1 = -plateH * Math.tan(selRad);

    // Subtle sectorial fan ribs (40° to 70°)
    for (let deg = 40; deg <= 70; deg += 5) {
      const r = THREE.MathUtils.degToRad(deg);
      const endX = -plateH * Math.tan(r);
      const fanPts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(endX, -plateH, 0)];
      probeGroup.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(fanPts),
          new THREE.LineBasicMaterial({
            color: deg === selectedAngleDeg ? 0xfbbf24 : 0x38bdf8,
            transparent: true,
            opacity: deg === selectedAngleDeg ? 0.92 : 0.24,
            depthTest: false,
          })
        )
      );
    }

    // Focused Primary Acoustic Beam Cone (GLSL 4D Shader)
    const beamConeGeo = new THREE.CylinderGeometry(0.14, 0.34, leg1Len, 20, 1, true);
    beamConeGeo.translate(0, -leg1Len / 2, 0);
    const beamShader = createPhasedBeamShader(
      0x38bdf8,
      THREE.MathUtils.clamp((focalDepthMm / Math.max(10, plateThicknessMm)) * 0.75, 0.2, 0.9)
    );
    beamShaderMatsRef.current.push(beamShader);

    const beamMesh = new THREE.Mesh(beamConeGeo, beamShader);
    beamMesh.rotation.z = -selRad;
    beamMesh.renderOrder = 12;
    probeGroup.add(beamMesh);

    // 1T Backwall Bounce Leg 2 (Skip Beam)
    if (showSkipMirror) {
      const leg2Geo = new THREE.CylinderGeometry(0.22, 0.42, leg1Len, 18, 1, true);
      leg2Geo.translate(0, leg1Len / 2, 0);
      const leg2Shader = createPhasedBeamShader(0xa855f7, 0.5);
      beamShaderMatsRef.current.push(leg2Shader);

      const leg2Mesh = new THREE.Mesh(leg2Geo, leg2Shader);
      leg2Mesh.position.set(dx1, -plateH, 0);
      leg2Mesh.rotation.z = -selRad;
      leg2Mesh.renderOrder = 12;
      probeGroup.add(leg2Mesh);
    }

    // 4D Traveling Wavefront Pulses along Active Beam
    const wfTorusGeo = new THREE.TorusGeometry(0.28, 0.028, 8, 24);
    for (let i = 0; i < 4; i++) {
      const wfMesh = new THREE.Mesh(
        wfTorusGeo,
        new THREE.MeshBasicMaterial({
          color: 0x67e8f9,
          transparent: true,
          opacity: 0.75,
          depthTest: false,
        })
      );
      wfMesh.rotation.y = Math.PI / 2;
      wfMesh.rotation.x = selRad;
      wfMesh.renderOrder = 13;
      wfMesh.userData = {
        pautRing: {
          startPos: new THREE.Vector3(0, -0.05, 0),
          endPos: new THREE.Vector3(dx1, -plateH, 0),
          phaseOffset: i / 4,
          maxScale: 1.45,
        },
      };
      probeGroup.add(wfMesh);
      pulseRingsRef.current.push(wfMesh);
    }

    root.add(probeGroup);
    probeGroupRef.current = probeGroup;

    // -----------------------------------------------------------------------
    // AR SPATIAL HOLOGRAM OVERLAY (Floating Sector Plane, Weld Grid & Callout)
    // -----------------------------------------------------------------------
    const arGroup = new THREE.Group();
    arGroup.visible = arHudVisible || dimensionMode === 'ar' || dimensionMode === '7d';

    // Laser weld alignment stripe along Z
    const laserStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(0.08, plateD + 1.2),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    laserStrip.rotation.x = -Math.PI / 2;
    laserStrip.position.set(0, 0.14, 0);
    arGroup.add(laserStrip);

    // Floating AR Holographic Telemetry Card above Flaw / Probe
    const cardTitle = flaw
      ? `${flaw.verdict} · Z=${flaw.depthMm.toFixed(1)}mm · L=${flaw.lengthMm.toFixed(0)}mm`
      : `PAUT CALIBRATION · ${selectedAngleDeg}°`;
    const cardDetail = `INDEX ${probeIndexOffsetMm}mm · ENC Y=${encoderYmm}mm · FOCUS ${focalDepthMm}mm`;
    const cardColor = flaw?.verdict === 'REJECT' ? '#fb7185' : '#22d3ee';
    const callout = createArCalloutSprite(cardTitle, cardDetail, cardColor);
    callout.position.set(0.4, 2.35, 0);
    arGroup.add(callout);

    root.add(arGroup);
    arGroupRef.current = arGroup;
  }, [
    stageMode,
    specimenGeometry,
    weldGrooveType,
    plateThicknessMm,
    selectedAngleDeg,
    apertureElements,
    focalDepthMm,
    showSkipMirror,
    xrayWeldMode,
    arHudVisible,
    dimensionMode,
    flaw?.id,
    flaw?.depthMm,
    flaw?.heightMm,
    flaw?.lengthMm,
    flaw?.offsetXMm,
    flaw?.verdict,
    flaw?.isHit,
  ]);

  const handleResetView = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(7.6, 5.2, 8.2);
      controlsRef.current.target.set(0.4, -0.35, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div
      data-testid="paut-three-scene-container"
      className="relative w-full rounded-2xl border border-cyan-500/30 bg-[#040917] overflow-hidden"
    >
      {/* Top Semantic Viewport Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-950/90 border-b border-slate-800">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-300">
          <Box className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? 'المسرح التفاعلي PAUT (3D · 4D الموجات · الواقع المعزز AR)'
              : 'Interactive PAUT Spatial Stage (3D · 4D Wave Time · AR Overlay)'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {onChangeDimensionMode &&
            (
              [
                { id: '3d', label: '3D Model' },
                { id: '4d', label: '4D Wave' },
                { id: 'ar', label: 'AR Overlay' },
                { id: '7d', label: '7D Matrix' },
              ] as const
            ).map((dim) => (
              <button
                key={dim.id}
                type="button"
                data-testid={`paut-dim-mode-${dim.id}`}
                onClick={() => onChangeDimensionMode(dim.id)}
                className={`px-2 py-1 rounded-lg border text-[10px] font-mono font-bold cursor-pointer transition ${
                  dimensionMode === dim.id
                    ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-400/50'
                }`}
              >
                {dim.label}
              </button>
            ))}

          {onToggleXrayWeld && (
            <button
              type="button"
              data-testid="paut-three-xray-btn"
              onClick={onToggleXrayWeld}
              className={`px-2 py-1 rounded-lg border text-[10px] font-mono font-bold cursor-pointer flex items-center gap-1 ${
                xrayWeldMode
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-900 text-amber-300 border-slate-700'
              }`}
            >
              <Eye className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'أشعة X-Ray' : 'X-Ray Cut'}</span>
            </button>
          )}

          {onToggleArHud && (
            <button
              type="button"
              data-testid="paut-three-ar-hud-btn"
              onClick={onToggleArHud}
              className={`px-2 py-1 rounded-lg border text-[10px] font-mono font-bold cursor-pointer flex items-center gap-1 ${
                arHudVisible
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                  : 'bg-slate-900 text-emerald-300 border-slate-700'
              }`}
            >
              <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>AR HUD</span>
            </button>
          )}
        </div>
      </div>

      {/* Isolated Three.js WebGL Canvas Mount OR Semantic Isometric SVG Fallback */}
      {webglUnavailable ? (
        <div
          data-testid="paut-three-webgl-fallback"
          className="p-4 bg-[#030712] flex flex-col items-center justify-center space-y-2"
        >
          <svg
            viewBox="0 0 460 180"
            className="w-full h-56 rounded-xl border border-slate-800 bg-[#050b1a]"
            role="img"
            aria-label={isAr ? 'المجسم ثلاثي الأبعاد والرباعي لمحاكاة PAUT' : 'Interactive 3D and 4D PAUT weld visualization'}
          >
            {/* Isometric Weld Plate */}
            <polygon points="80,68 380,68 420,96 40,96" fill={xrayWeldMode ? '#1e293b' : '#334155'} fillOpacity={xrayWeldMode ? 0.45 : 0.85} stroke="#475569" />
            <polygon points="40,96 420,96 420,148 40,148" fill="#0f172a" stroke="#334155" />
            {/* Weld Bevel */}
            <polygon points="210,68 250,68 238,148 222,148" fill="#475569" fillOpacity={0.6} stroke="#f59e0b" />
            {/* Phased Probe & Encoder */}
            <rect x={230 + probeIndexOffsetMm * 1.4 - 16} y="52" width="32" height="16" rx="2" fill="#f59e0b" />
            <circle cx={230 + probeIndexOffsetMm * 1.4 + 22} cy="60" r="6" fill="#0ea5e9" />
            {/* 4D Sector Ray Fan */}
            <line
              x1={230 + probeIndexOffsetMm * 1.4}
              y1="68"
              x2={230 + probeIndexOffsetMm * 1.4 - 70}
              y2="148"
              stroke="#22d3ee"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />
            {flaw && (
              <rect
                x={226 + flaw.offsetXMm * 2}
                y={70 + (flaw.depthMm / Math.max(1, plateThicknessMm)) * 74}
                width="10"
                height="12"
                fill={flaw.verdict === 'REJECT' ? '#ef4444' : '#fbbf24'}
              />
            )}
            <text x="20" y="24" fill="#22d3ee" fontSize="10" fontFamily="monospace">
              {dimensionMode.toUpperCase()} VIEW · ANGLE {selectedAngleDeg}° · {apertureElements}E · ENC Y={encoderYmm}mm
            </text>
          </svg>
        </div>
      ) : (
        <div className="relative h-72 sm:h-80 w-full">
          {/* Pure isolated WebGL mount — zero backdrop-filter over canvas */}
          <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

          {/* AR Spatial Reticle Overlay */}
          {(arHudVisible || dimensionMode === 'ar') && (
            <div className="pointer-events-none absolute top-3 start-3 z-10 rounded-lg bg-slate-950/85 border border-emerald-400/50 px-2.5 py-1.5 text-[10px] font-mono text-emerald-300 space-y-0.5">
              <div className="font-bold flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>AR HOLOGRAM LOCKED · {specimenGeometry.toUpperCase()}</span>
              </div>
              <div className="text-slate-300 tabular-nums">
                INDEX {probeIndexOffsetMm}mm · Y={encoderYmm}mm · {selectedAngleDeg}°
              </div>
            </div>
          )}

          {/* Reset Orbit Button */}
          <button
            type="button"
            onClick={handleResetView}
            className="absolute top-3 end-3 z-10 p-1.5 rounded-lg bg-slate-950/85 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
            aria-label={isAr ? 'إعادة ضبط زاوية الكاميرا 3D' : 'Reset 3D camera'}
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Bottom 4D Wave Time Scrubber & Spatial Sync Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 bg-slate-950 border-t border-slate-800 font-mono text-[11px]">
        <div className="flex items-center gap-2">
          {onToggle4dPlay && (
            <button
              type="button"
              data-testid="paut-4d-play-toggle"
              onClick={onToggle4dPlay}
              className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer flex items-center gap-1.5 ${
                is4dPlaying
                  ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                  : 'bg-slate-900 text-cyan-300 border-slate-700'
              }`}
            >
              {is4dPlaying ? (
                <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{is4dPlaying ? (isAr ? 'إيقاف نبض 4D' : 'Pause 4D Wave') : (isAr ? 'تشغيل نبض 4D' : 'Play 4D Wave')}</span>
            </button>
          )}
          <span className="text-slate-400">
            <Layers className="w-3.5 h-3.5 inline-block me-1 shrink-0" aria-hidden="true" />
            {isAr ? 'الزمن الموجي 4D:' : '4D Waveflight t:'}
          </span>
        </div>

        {onChangeTime4d && (
          <div className="flex items-center gap-2 flex-1 min-w-[160px] max-w-xs">
            <input
              type="range"
              data-testid="paut-4d-time-slider"
              min={8}
              max={100}
              value={Math.round(time4dProgress01 * 100)}
              onChange={(e) => onChangeTime4d(Number(e.target.value) / 100)}
              aria-label={isAr ? 'شريط زمن الموجة 4D' : '4D acoustic wave flight progress'}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <span className="text-amber-300 font-bold tabular-nums">
              {(time4dProgress01 * 12.4).toFixed(1)}µs
            </span>
          </div>
        )}

        <div className="text-[10px] text-slate-400 tabular-nums">
          {isAr
            ? `اسحب الماوس للدوران 360° • عجلة الماوس للتكبير`
            : `Drag to Orbit 360° · Scroll to Zoom`}
        </div>
      </div>
    </div>
  );
};
