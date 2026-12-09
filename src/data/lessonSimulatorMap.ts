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
  'phy-measurement-uncertainty': 'exp-measurement-uncertainty',
  'phy-magnetism-basics': 'exp-mt-flux-leakage',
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
  'ut-angle-beam-location': 'exp-ut-snell-beam',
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
  measurement: 'accuracy_repeatability',
  waves: 'impedance_mismatch',
  vt: 'optics_distance_angle',
  vt_geometry: 'hi_lo_undercut',
  pt: 'capillary',
  mt: 'flux_angle',
  ut: 'critical_angles',
  rt: 'shielding',
  et: 'skin_depth',
  paut: 'focal_laws',
  tofd: 'tofd_timing',
  materials: 'phase_diagram',
  wps: 'wps_pqr_scope',
  heat: 'heat_input',
  pwht: 'soak_curve',
  corrosion: 'remaining_life',
  coating: 'dewpoint',
  'remaining-life': 'remaining_life',
  rbi: 'rbi_matrix',
  quality: 'itp_gates',
  safety: 'alara',
  qualification: 'qual',
  lt: 'flow_regimes',
  ae: 'kaiser_felicity',
};

export const NDE_ED_LESSON_FOCUS_MAP: Record<string, string> = {
  // Physics (5)
  'phy-waves': 'wave_modes',
  'phy-impedance': 'impedance_mismatch',
  'phy-magnetism': 'flux_angle',
  'phy-measurement-uncertainty': 'accuracy_repeatability',
  'phy-magnetism-basics': 'flux_angle',
  'phy-radiation': 'shielding',
  'phy-capillary': 'capillary',
  // Visual Testing (4)
  'vt-perception': 'optics_distance_angle',
  'vt-weld-geometry': 'hi_lo_undercut',
  'vt-lighting-surface': 'lighting_lux',
  'vt-records': 'itp_gates',
  // Liquid Penetrant (5)
  'pt-principles': 'capillary',
  'pt-materials': 'capillary',
  'pt-control': 'process_cycle',
  'pt-application': 'process_cycle',
  'pt-interpretation': 'code_comparison',
  // Magnetic Particle (5)
  'mt-principles': 'flux_angle',
  'mt-magnetization': 'ac_dc_yoke',
  'mt-media': 'flux_angle',
  'mt-equipment': 'ac_dc_yoke',
  'mt-interpretation': 'code_comparison',
  // Ultrasonic Testing (6)
  'ut-principles': 'near_field_spread',
  'ut-beam': 'critical_angles',
  'ut-presentation': 's_scan_coverage',
  'ut-calibration': 'accuracy_repeatability',
  'ut-welds': 'asme_viii',
  'ut-advanced': 'tofd_sizing',
  'ut-angle-beam-location': 'critical_angles',
  // Radiographic Testing (5)
  'rt-physics': 'shielding',
  'rt-imaging': 'ug_iqi',
  'rt-technique': 'ug_iqi',
  'rt-interpretation': 'film_density',
  'rt-safety': 'alara',
  // Eddy Current (5)
  'et-principles': 'skin_depth',
  'et-probes': 'bobbin',
  'et-impedance': 'phase_liftoff',
  'et-applications': 'crack_orientation',
  'et-advanced': 'multifreq_mix',
  // PAUT & TOFD (4)
  'adv-paut-laws': 'focal_laws',
  'adv-paut-fmc': 'fmc_tfm',
  'adv-tofd-diffraction': 'tofd_timing',
  'adv-tofd-deadzone': 'tofd_deadzone',
  // AE / LT / IRT / Guided Waves (4)
  'adv-ae-kaiser': 'kaiser_felicity',
  'adv-ae-tdoa': 'tdoa_location',
  'adv-lt-hmsld': 'flow_regimes',
  'adv-irt-guided': 'emissivity_wien',
  // Welding Engineering & WPS/PQR (4)
  'weld-processes': 'heat_input',
  'weld-wps-pqr': 'wps_pqr_scope',
  'weld-heat-input': 'heat_input',
  'weld-aws-acceptance': 'aws_d1_1',
  // PWHT & Metallurgy (4)
  'pwht-phase-diagram': 'phase_diagram',
  'pwht-thermal-cycles': 'soak_curve',
  'pwht-crmo-p91': 'p91_martensite',
  'pwht-hardness-pmi': 'ferrite_pmi',
  // API Integrity & FFS (4)
  'api-tmin-life': 'remaining_life',
  'api-damage-571': 'api_damage_571',
  'api-tank-653': 'rbi_matrix',
  'api-rbi-ffs': 'ffs_rsf',
  // Coating & Corrosion (4)
  'coat-electrochem': 'corrosion_cell',
  'coat-dewpoint-blast': 'dewpoint',
  'coat-dft-sspc': 'wft_dft',
  'coat-holiday-testing': 'holiday',
  // QA/QC, Metrology & Safety (4)
  'qaqc-itp-mtr': 'itp_gates',
  'qaqc-lab-pod': 'pod_uncertainty',
  'qaqc-ncr-capa': 'ncr_capa',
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
