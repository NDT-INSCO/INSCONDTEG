import type { RemainingExperimentId } from '../components/academy/RemainingLessonSimulators';

export const CORE_BOOK_EXPERIMENT_IDS = [
  'exp-ut-snell-beam',
  'exp-pt-capillary-lab',
  'exp-mt-flux-leakage',
  'exp-rt-shielding-lab',
  'exp-et-skin-depth',
  'exp-et-probes-liftoff',
  'exp-et-impedance-phase',
  'exp-et-applications-crack-tube',
  'exp-et-advanced-multifreq-pec-rft',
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

export const REMAINING_BOOK_EXPERIMENT_IDS = [
  'exp-measurement-uncertainty',
  'exp-vt-weld-geometry',
  'exp-acoustic-impedance',
  'exp-welding-heat-wps',
  'exp-pwht-thermal-lab',
  'exp-corrosion-remaining-life',
  'exp-coating-dewpoint-lab',
  'exp-rbi-ffs-lab',
  'exp-qaqc-itp-lab',
  'exp-safety-qualification-lab',
] as const;

export type CoreBookExperimentId = (typeof CORE_BOOK_EXPERIMENT_IDS)[number];
export type BookExperimentId = CoreBookExperimentId | RemainingExperimentId;

export const ALL_LESSON_EXPERIMENT_IDS: BookExperimentId[] = [
  ...CORE_BOOK_EXPERIMENT_IDS,
  ...REMAINING_BOOK_EXPERIMENT_IDS,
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
  'et-probes': 'exp-et-probes-liftoff',
  'et-impedance': 'exp-et-impedance-phase',
  'et-applications': 'exp-et-applications-crack-tube',
  'et-advanced': 'exp-et-advanced-multifreq-pec-rft',
  // PAUT & TOFD
  'adv-paut-laws': 'exp-paut-beam-steering',
  'adv-paut-fmc': 'exp-paut-beam-steering',
  'adv-tofd-diffraction': 'exp-tofd-diffraction-lab',
  'adv-tofd-deadzone': 'exp-tofd-diffraction-lab',
  // AE / LT / IRT / Guided Waves
  'adv-ae-kaiser': 'exp-ae-kaiser-felicity',
  'adv-ae-tdoa': 'exp-ae-kaiser-felicity',
  'adv-lt-hmsld': 'exp-lt-vacuum-leak',
  'adv-irt-guided': 'exp-irt-blackbody-emissivity',
  // Welding Engineering & WPS/PQR
  'weld-processes': 'exp-welding-heat-wps',
  'weld-wps-pqr': 'exp-welding-heat-wps',
  'weld-heat-input': 'exp-welding-heat-wps',
  'weld-aws-acceptance': 'exp-welding-flaw-evaluator',
  // PWHT & Metallurgy
  'pwht-phase-diagram': 'exp-materials-phase-lab',
  'pwht-thermal-cycles': 'exp-pwht-thermal-lab',
  'pwht-crmo-p91': 'exp-pwht-thermal-lab',
  'pwht-hardness-pmi': 'exp-materials-phase-lab',
  // API Integrity & FFS
  'api-tmin-life': 'exp-corrosion-remaining-life',
  'api-damage-571': 'exp-corrosion-remaining-life',
  'api-tank-653': 'exp-rbi-ffs-lab',
  'api-rbi-ffs': 'exp-rbi-ffs-lab',
  // Coating & Corrosion
  'coat-electrochem': 'exp-coating-dewpoint-lab',
  'coat-dewpoint-blast': 'exp-coating-dewpoint-lab',
  'coat-dft-sspc': 'exp-coating-dewpoint-lab',
  'coat-holiday-testing': 'exp-coating-dewpoint-lab',
  // QA/QC, Metrology & Safety
  'qaqc-itp-mtr': 'exp-qaqc-itp-lab',
  'qaqc-lab-pod': 'exp-measurement-uncertainty',
  'qaqc-ncr-capa': 'exp-qaqc-itp-lab',
  'qaqc-safety-irata': 'exp-safety-qualification-lab',
};

export const KNOWLEDGE_LESSON_FOCUS_MAP: Record<string, string> = {
  pt: 'capillary',
  mt: 'flux_angle',
  rt: 'shielding',
  et: 'skin_depth',
  coating: 'dewpoint',
  rbi: 'rbi_matrix',
  safety: 'alara',
  qualification: 'qual',
};

export const NDE_ED_LESSON_FOCUS_MAP: Record<string, string> = {
  'phy-capillary': 'capillary',
  'phy-magnetism': 'flux_angle',
  'phy-radiation': 'shielding',
  'pt-principles': 'capillary',
  'pt-materials': 'capillary',
  'pt-control': 'process_cycle',
  'pt-application': 'process_cycle',
  'mt-principles': 'flux_angle',
  'mt-magnetization': 'ac_dc_yoke',
  'mt-equipment': 'ac_dc_yoke',
  'rt-physics': 'shielding',
  'rt-imaging': 'ug_iqi',
  'rt-technique': 'ug_iqi',
  'rt-safety': 'alara',
  'et-principles': 'skin_depth',
  'et-probes': 'bobbin',
  'et-impedance': 'phase_liftoff',
  'et-applications': 'crack_orientation',
  'et-advanced': 'multifreq_mix',
  'api-tank-653': 'rbi_matrix',
  'api-rbi-ffs': 'ffs_rsf',
  'coat-electrochem': 'corrosion_cell',
  'coat-dewpoint-blast': 'dewpoint',
  'coat-holiday-testing': 'holiday',
  'qaqc-safety-irata': 'qual',
};

export function getKnowledgeLessonExperimentId(lessonId: string): BookExperimentId {
  return KNOWLEDGE_LESSON_SIMULATOR_MAP[lessonId] ?? 'exp-measurement-uncertainty';
}

export function getKnowledgeLessonTopicFocus(lessonId: string): string | undefined {
  return KNOWLEDGE_LESSON_FOCUS_MAP[lessonId];
}

export function getNdeEdLessonExperimentId(lessonId: string): BookExperimentId {
  return NDE_ED_LESSON_SIMULATOR_MAP[lessonId] ?? 'exp-measurement-uncertainty';
}

export function getNdeEdLessonTopicFocus(lessonId: string): string | undefined {
  return NDE_ED_LESSON_FOCUS_MAP[lessonId];
}
