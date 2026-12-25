export interface WeldVolumetricSnapshot {
  id: string;
  createdAt: string;
  weldJointId: string;
  specimenGeometry: 'flat' | 'curved';
  pipeOuterDiameterMm: number;
  plateThicknessMm: number;
  grooveType: 'single_v' | 'double_v' | 'j_groove';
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
  echoAmplitudePct: number;
  beamAngleDeg: number;
  codeLabel: string;
  verdict: 'ACCEPT' | 'REJECT';
}

const STORAGE_KEY = 'insco_weld_volumetric_snapshots_v1';
const MAX_SNAPSHOTS = 24;

function canUseStorage(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function loadVolumetricSnapshots(): WeldVolumetricSnapshot[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveVolumetricSnapshot(
  input: Omit<WeldVolumetricSnapshot, 'id' | 'createdAt'>
): WeldVolumetricSnapshot[] {
  const entry: WeldVolumetricSnapshot = {
    ...input,
    id: `snap_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  const next = [entry, ...loadVolumetricSnapshots()].slice(0, MAX_SNAPSHOTS);
  if (canUseStorage()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors in restricted browsers
    }
  }
  return next;
}

export function deleteVolumetricSnapshot(id: string): WeldVolumetricSnapshot[] {
  const next = loadVolumetricSnapshots().filter((s) => s.id !== id);
  if (canUseStorage()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }
  return next;
}

export function clearVolumetricSnapshots(): WeldVolumetricSnapshot[] {
  if (canUseStorage()) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore errors
    }
  }
  return [];
}
