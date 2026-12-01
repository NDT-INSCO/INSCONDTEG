import {
  REMAINING_EXPERIMENT_TITLES,
  RemainingExperimentId,
} from '../components/academy/RemainingLessonSimulators';

export const CORE_BOOK_EXPERIMENT_IDS = [
  'exp-ut-snell-beam',
  'exp-pt-capillary-lab',
  'exp-mt-flux-leakage',
  'exp-rt-shielding-lab',
  'exp-et-skin-depth',
  'exp-vt-optics-lab',
  'exp-materials-phase-lab',
  'exp-paut-beam-steering',
  'exp-tofd-diffraction-lab',
  'exp-welding-flaw-evaluator',
  'exp-ae-kaiser-felicity',
  'exp-lt-vacuum-leak',
  'exp-irt-blackbody-emissivity',
  'exp-irt-electrical-hotspot',
] as const;

export type CoreBookExperimentId = (typeof CORE_BOOK_EXPERIMENT_IDS)[number];
export type BookExperimentId = CoreBookExperimentId | RemainingExperimentId;

export const ALL_LESSON_EXPERIMENT_IDS: BookExperimentId[] = [
  ...CORE_BOOK_EXPERIMENT_IDS,
  ...(Object.keys(REMAINING_EXPERIMENT_TITLES) as RemainingExperimentId[]),
];

export const KNOWLEDGE_LESSON_SIMULATOR_MAP: Record<string, BookExperimentId> = {
  measurement: 'exp-measurement-uncertainty',
  waves: 'exp-acoustic-impedance',
  vt: 'exp-vt-optics-lab',
  vt_geometry: 'exp-vt-weld-geometry',
  pt: 'exp-pt-capillary-lab',
  mt: 'exp-mt-flux-leakage',
  ut: 'exp-ut-snell-beam',
  rt: 'exp-rt-shielding-lab',
  et: 'exp-et-skin-depth',
  paut: 'exp-paut-beam-steering',
  tofd: 'exp-tofd-diffraction-lab',
  materials: 'exp-materials-phase-lab',
  wps: 'exp-welding-heat-wps',
  heat: 'exp-welding-heat-wps',
  pwht: 'exp-pwht-thermal-lab',
  corrosion: 'exp-corrosion-remaining-life',
  coating: 'exp-coating-dewpoint-lab',
  'remaining-life': 'exp-corrosion-remaining-life',
  rbi: 'exp-rbi-ffs-lab',
  quality: 'exp-qaqc-itp-lab',
  safety: 'exp-safety-qualification-lab',
  qualification: 'exp-safety-qualification-lab',
  lt: 'exp-lt-vacuum-leak',
  ae: 'exp-ae-kaiser-felicity',
};

export const NDE_ED_LESSON_SIMULATOR_MAP: Record<string, BookExperimentId> = {
  // Physics
  'phy-waves': 'exp-ut-snell-beam',
  'phy-impedance': 'exp-acoustic-impedance',
  'phy-magnetism': 'exp-mt-flux-leakage',
  'phy-radiation': 'exp-rt-shielding-lab',
  'phy-capillary': 'exp-pt-capillary-lab',
  // Visual Testing (VT)
  'vt-perception': 'exp-vt-optics-lab',
  'vt-weld-geometry': 'exp-vt-weld-geometry',
  'vt-lighting-surface': 'exp-vt-optics-lab',
  'vt-records': 'exp-qaqc-itp-lab',
  // Liquid Penetrant (PT)
  'pt-principles': 'exp-pt-capillary-lab',
  'pt-materials': 'exp-pt-capillary-lab',
  'pt-control': 'exp-pt-capillary-lab',
  'pt-application': 'exp-pt-capillary-lab',
  'pt-interpretation': 'exp-welding-flaw-evaluator',
  // Magnetic Particle (MT)
  'mt-principles': 'exp-mt-flux-leakage',
  'mt-magnetization': 'exp-mt-flux-leakage',
  'mt-media': 'exp-mt-flux-leakage',
  'mt-equipment': 'exp-mt-flux-leakage',
  'mt-interpretation': 'exp-welding-flaw-evaluator',
  // Ultrasonic Testing (UT)
  'ut-principles': 'exp-acoustic-impedance',
  'ut-beam': 'exp-ut-snell-beam',
  'ut-presentation': 'exp-paut-beam-steering',
  'ut-calibration': 'exp-measurement-uncertainty',
  'ut-welds': 'exp-welding-flaw-evaluator',
  'ut-advanced': 'exp-tofd-diffraction-lab',
  // Radiographic Testing (RT)
  'rt-physics': 'exp-rt-shielding-lab',
  'rt-imaging': 'exp-rt-shielding-lab',
  'rt-technique': 'exp-rt-shielding-lab',
  'rt-interpretation': 'exp-welding-flaw-evaluator',
  'rt-safety': 'exp-safety-qualification-lab',
  // Eddy Current (ET)
  'et-principles': 'exp-et-skin-depth',
  'et-probes': 'exp-et-skin-depth',
  'et-impedance': 'exp-et-skin-depth',
  'et-applications': 'exp-et-skin-depth',
  'et-advanced': 'exp-et-skin-depth',
};

export function getKnowledgeLessonExperimentId(lessonId: string): BookExperimentId {
  return KNOWLEDGE_LESSON_SIMULATOR_MAP[lessonId] ?? 'exp-measurement-uncertainty';
}

export function getNdeEdLessonExperimentId(lessonId: string): BookExperimentId {
  return NDE_ED_LESSON_SIMULATOR_MAP[lessonId] ?? 'exp-measurement-uncertainty';
}
