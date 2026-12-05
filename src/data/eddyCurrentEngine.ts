export type EtInspectionDomain = 'internal' | 'external';

export type EtInstrumentModelId = 'nortec_600d' | 'ectane_3' | 'miz_200' | 'eddyfi_lyft';

export interface EtModernInstrumentSpec {
  id: EtInstrumentModelId;
  brand: string;
  modelName: string;
  generationTag: string;
  freqRangeText: string;
  connectorBadge: string;
  accentTone: 'amber' | 'yellow' | 'cyan' | 'emerald';
  technologiesAr: string;
  technologiesEn: string;
  fieldUseAr: string;
  fieldUseEn: string;
  recommendedDomain: EtInspectionDomain;
  recommendedMode: EtTechniqueMode;
  defaultFreqKhz: number;
  supportsMix: boolean;
  supportsCscan: boolean;
}

export type EtInternalMode =
  | 'bobbin_diff'
  | 'bobbin_abs'
  | 'rotating_mrpc'
  | 'rft_carbon_steel';

export type EtExternalMode =
  | 'pencil_surface'
  | 'weld_scan'
  | 'conductivity_sort'
  | 'pec_cui';

export type EtTechniqueMode = EtInternalMode | EtExternalMode;

export type EtAlloyId =
  | '316l_ss'
  | 'titanium_gr2'
  | 'inconel_600'
  | 'cu_ni_90_10'
  | 'al_7075_t6'
  | 'carbon_steel_sa179';

export interface EtAlloySpec {
  id: EtAlloyId;
  nameAr: string;
  nameEn: string;
  conductivityIacs: number; // % IACS
  resistivityMicroOhmCm: number; // µΩ·cm
  relativePermeability: number; // µr
  ferromagnetic: boolean;
  typicalWallMm: number;
  recommendedDomain: EtInspectionDomain;
}

export const ET_ALLOYS: readonly EtAlloySpec[] = [
  {
    id: '316l_ss',
    nameAr: 'ستانلس ستيل أوستنيتي 316L',
    nameEn: '316L Austenitic Stainless Steel',
    conductivityIacs: 2.3,
    resistivityMicroOhmCm: 74.0,
    relativePermeability: 1.0,
    ferromagnetic: false,
    typicalWallMm: 1.65,
    recommendedDomain: 'internal',
  },
  {
    id: 'titanium_gr2',
    nameAr: 'تيتانيوم مكثفات Gr.2',
    nameEn: 'Titanium Grade 2 Condenser Tube',
    conductivityIacs: 3.1,
    resistivityMicroOhmCm: 55.6,
    relativePermeability: 1.0,
    ferromagnetic: false,
    typicalWallMm: 1.25,
    recommendedDomain: 'internal',
  },
  {
    id: 'inconel_600',
    nameAr: 'إنكونيل 600 / 625 (مولدات بخار)',
    nameEn: 'Inconel 600/625 Steam Generator',
    conductivityIacs: 1.7,
    resistivityMicroOhmCm: 103.0,
    relativePermeability: 1.0,
    ferromagnetic: false,
    typicalWallMm: 1.27,
    recommendedDomain: 'internal',
  },
  {
    id: 'cu_ni_90_10',
    nameAr: 'نحاس-نيكل بحري 90/10 Cu-Ni',
    nameEn: '90/10 Copper-Nickel Marine Tube',
    conductivityIacs: 9.1,
    resistivityMicroOhmCm: 19.0,
    relativePermeability: 1.0,
    ferromagnetic: false,
    typicalWallMm: 1.65,
    recommendedDomain: 'internal',
  },
  {
    id: 'al_7075_t6',
    nameAr: 'ألومنيوم طيران 7075-T6',
    nameEn: 'Aerospace Aluminum 7075-T6',
    conductivityIacs: 33.0,
    resistivityMicroOhmCm: 5.2,
    relativePermeability: 1.0,
    ferromagnetic: false,
    typicalWallMm: 4.5,
    recommendedDomain: 'external',
  },
  {
    id: 'carbon_steel_sa179',
    nameAr: 'صلب كربوني مغناطيسي SA-179 (RFT/Weld)',
    nameEn: 'Ferromagnetic Carbon Steel SA-179',
    conductivityIacs: 10.5,
    resistivityMicroOhmCm: 16.4,
    relativePermeability: 85.0,
    ferromagnetic: true,
    typicalWallMm: 3.2,
    recommendedDomain: 'internal',
  },
];

export interface EtFlawLandmark {
  id: string;
  domain: EtInspectionDomain;
  positionMm: number; // along 0..1000 mm scan axis
  widthMm: number;
  side: 'ID' | 'OD' | 'SURFACE' | 'SUBSURFACE' | 'BAFFLE' | 'COATING';
  severityPct: number; // % WT wall loss or normalized crack depth %
  crackDepthMm: number;
  titleAr: string;
  titleEn: string;
  codeRuleAr: string;
  codeRuleEn: string;
  isSupportPlate?: boolean;
  isCrack?: boolean;
  disposition: 'ACCEPT' | 'MONITOR' | 'PLUG_OR_REJECT';
  intrinsicPhaseDeg: number; // raw material phase prior to user rotation
  baseAmplitudeV: number;
}

export const ET_INTERNAL_LANDMARKS: readonly EtFlawLandmark[] = [
  {
    id: 'int_id_groove_20',
    domain: 'internal',
    positionMm: 145,
    widthMm: 32,
    side: 'ID',
    severityPct: 20,
    crackDepthMm: 0.33,
    titleAr: 'تفريغ معايرة داخلي 20% ID Groove',
    titleEn: '20% ID Calibration EDM Groove',
    codeRuleAr: 'إشارة مرجعية داخلية (ASME Art. 8) — أقل من حد السد',
    codeRuleEn: 'ASME Art. 8 ID reference notch — below 40% plug limit',
    disposition: 'MONITOR',
    intrinsicPhaseDeg: 42,
    baseAmplitudeV: 2.3,
  },
  {
    id: 'int_od_wall_25',
    domain: 'internal',
    positionMm: 300,
    widthMm: 42,
    side: 'OD',
    severityPct: 25,
    crackDepthMm: 0.41,
    titleAr: 'تآكل خارجي متوسط 25% OD Wall Loss',
    titleEn: '25% OD Moderate Wall Loss',
    codeRuleAr: 'يُسجل ويُراقب في الخطة التنبؤية (20%–39% WT)',
    codeRuleEn: 'Recordable and monitored per API 510 / TEMA (20–39% WT)',
    disposition: 'MONITOR',
    intrinsicPhaseDeg: 108,
    baseAmplitudeV: 2.8,
  },
  {
    id: 'int_baffle_fret',
    domain: 'internal',
    positionMm: 470,
    widthMm: 56,
    side: 'BAFFLE',
    severityPct: 36,
    crackDepthMm: 0.59,
    isSupportPlate: true,
    titleAr: 'صفيحة تثبيت فولاذية + تآكل احتكاكي 36% تحتها',
    titleEn: 'Carbon Steel Support Baffle + Hidden 36% Fretting',
    codeRuleAr: 'استخدم المزج f1/f2 لإلغاء صفيحة التثبيت وكشف التآكل أسفلها',
    codeRuleEn: 'Enable f1/f2 Mix Channel to suppress baffle signal & reveal fretting',
    disposition: 'MONITOR',
    intrinsicPhaseDeg: 148,
    baseAmplitudeV: 7.4,
  },
  {
    id: 'int_od_pit_52',
    domain: 'internal',
    positionMm: 650,
    widthMm: 34,
    side: 'OD',
    severityPct: 52,
    crackDepthMm: 0.86,
    titleAr: 'نقر تآكل خارجي حرج 52% OD Pitting',
    titleEn: '52% OD Critical Corrosion Pit',
    codeRuleAr: 'تجاوز حد 40% TEMA — يلزم سد الأنبوب (PLUG TUBE)',
    codeRuleEn: 'Exceeds 40% TEMA limit — MANDATORY TUBE PLUGGING',
    disposition: 'PLUG_OR_REJECT',
    intrinsicPhaseDeg: 132,
    baseAmplitudeV: 5.4,
  },
  {
    id: 'int_cal_hole_100',
    domain: 'internal',
    positionMm: 800,
    widthMm: 26,
    side: 'ID',
    severityPct: 100,
    crackDepthMm: 1.65,
    titleAr: 'ثقب معايرة نافذ 100% Through-Wall Hole',
    titleEn: '100% Through-Wall Cal Reference Hole',
    codeRuleAr: 'نقطة ضبط زاوية الطور 40° على 100% Hole (ASME Art. 8)',
    codeRuleEn: 'Phase calibration target set to ~40° (ASME Art. 8)',
    disposition: 'PLUG_OR_REJECT',
    intrinsicPhaseDeg: 40,
    baseAmplitudeV: 6.8,
  },
  {
    id: 'int_axial_scc',
    domain: 'internal',
    positionMm: 915,
    widthMm: 30,
    side: 'ID',
    severityPct: 68,
    crackDepthMm: 1.12,
    isCrack: true,
    titleAr: 'شرخ إجهادي طولي SCC (حرج)',
    titleEn: 'Axial Stress-Corrosion Crack (SCC)',
    codeRuleAr: 'أي شرخ يُوجب السد الفوري للأنبوب بغض النظر عن عمقه',
    codeRuleEn: 'Any confirmed tubing crack requires immediate plugging',
    disposition: 'PLUG_OR_REJECT',
    intrinsicPhaseDeg: 58,
    baseAmplitudeV: 4.9,
  },
];

export const ET_EXTERNAL_LANDMARKS: readonly EtFlawLandmark[] = [
  {
    id: 'ext_coating_liftoff',
    domain: 'external',
    positionMm: 175,
    widthMm: 48,
    side: 'COATING',
    severityPct: 0,
    crackDepthMm: 0,
    titleAr: 'زيادة سماكة طلاء إيبوكسي عازل (+0.8 mm Lift-Off)',
    titleEn: 'Epoxy Coating Step (+0.8 mm Lift-Off)',
    codeRuleAr: 'إشارة رفع أفقية بحتة — تُقبل عند محاذاة الطور أفقياً',
    codeRuleEn: 'Pure Lift-Off excursion — non-flaw when phase aligned horizontal',
    disposition: 'ACCEPT',
    intrinsicPhaseDeg: 180,
    baseAmplitudeV: 2.6,
  },
  {
    id: 'ext_micro_crack',
    domain: 'external',
    positionMm: 375,
    widthMm: 28,
    side: 'SURFACE',
    severityPct: 24,
    crackDepthMm: 0.55,
    isCrack: true,
    titleAr: 'شرخ إجهاد سطحي دقيق (0.55 mm Depth)',
    titleEn: 'Fine Surface Fatigue Micro-Crack (0.55 mm)',
    codeRuleAr: 'شرخ مفتوح للسطح مرفوض في مكونات الطيران واللحامات الحرجة',
    codeRuleEn: 'Surface-breaking fatigue crack — rejected in critical weld/airframe',
    disposition: 'PLUG_OR_REJECT',
    intrinsicPhaseDeg: 86,
    baseAmplitudeV: 3.1,
  },
  {
    id: 'ext_weld_toe_crack',
    domain: 'external',
    positionMm: 575,
    widthMm: 34,
    side: 'SURFACE',
    severityPct: 62,
    crackDepthMm: 2.2,
    isCrack: true,
    titleAr: 'شرخ قدم اللحام تحت الطلاء (Weld Toe Crack 2.2 mm)',
    titleEn: 'Painted Weld Toe Fatigue Crack (2.2 mm)',
    codeRuleAr: 'إشارة رأسية قوية متعامدة على الرفع — رفض وإصلاح فوري (ASME/AWS)',
    codeRuleEn: 'Sharp vertical vector orthogonal to Lift-Off — REJECT & REPAIR',
    disposition: 'PLUG_OR_REJECT',
    intrinsicPhaseDeg: 92,
    baseAmplitudeV: 6.2,
  },
  {
    id: 'ext_heat_damage_iacs',
    domain: 'external',
    positionMm: 755,
    widthMm: 52,
    side: 'SURFACE',
    severityPct: 30,
    crackDepthMm: 0,
    titleAr: 'تغير التوصيلية الحرارية (-6% IACS Heat Damage)',
    titleEn: 'Thermal Softening / Conductivity Shift (-6% IACS)',
    codeRuleAr: 'تحرك على منحنى التوصيلية يشير لتلف المعالجة الحرارية (ASTM E1004)',
    codeRuleEn: 'Shift along conductivity locus indicates heat-treat loss (ASTM E1004)',
    disposition: 'MONITOR',
    intrinsicPhaseDeg: 142,
    baseAmplitudeV: 3.4,
  },
  {
    id: 'ext_cui_subsurface',
    domain: 'external',
    positionMm: 900,
    widthMm: 46,
    side: 'SUBSURFACE',
    severityPct: 44,
    crackDepthMm: 2.6,
    titleAr: 'تآكل تحت العزل/تحت السطح 44% CUI Wall Thinning',
    titleEn: 'Subsurface / CUI Wall Thinning (44% WT)',
    codeRuleAr: 'يتطلب تردداً منخفضاً أو PEC للاختراق — يتجاوز عتبة 40%',
    codeRuleEn: 'Requires low frequency or PEC penetration — exceeds 40% limit',
    disposition: 'PLUG_OR_REJECT',
    intrinsicPhaseDeg: 136,
    baseAmplitudeV: 4.5,
  },
];

export interface EtPresetScenario {
  id: string;
  domain: EtInspectionDomain;
  mode: EtTechniqueMode;
  alloyId: EtAlloyId;
  frequencyKhz: number;
  mixFrequencyKhz: number;
  phaseRotationDeg: number;
  gainDb: number;
  liftOffMm: number;
  fillFactorPct: number;
  probePositionMm: number;
  mixEnabled: boolean;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
}

export const ET_PRESET_SCENARIOS: readonly EtPresetScenario[] = [
  {
    id: 'cal_asme_internal',
    domain: 'internal',
    mode: 'bobbin_diff',
    alloyId: '316l_ss',
    frequencyKhz: 140,
    mixFrequencyKhz: 45,
    phaseRotationDeg: 0,
    gainDb: 38,
    liftOffMm: 0.1,
    fillFactorPct: 86,
    probePositionMm: 800,
    mixEnabled: false,
    titleAr: '1. معايرة أنبوب ASME (ثقب 100%)',
    titleEn: '1. ASME Tube Cal (100% Hole)',
    subtitleAr: 'فحص داخلي — بوبين تفاضلي عند 140 kHz',
    subtitleEn: 'Internal Bobbin Diff at 140 kHz',
  },
  {
    id: 'baffle_mix_suppress',
    domain: 'internal',
    mode: 'bobbin_diff',
    alloyId: 'inconel_600',
    frequencyKhz: 160,
    mixFrequencyKhz: 40,
    phaseRotationDeg: 12,
    gainDb: 40,
    liftOffMm: 0.1,
    fillFactorPct: 85,
    probePositionMm: 470,
    mixEnabled: true,
    titleAr: '2. إلغاء صفيحة التثبيت بالمزج f1/f2',
    titleEn: '2. Baffle Plate Dual-Freq Mix',
    subtitleAr: 'كشف تآكل 36% تحت لوح التثبيت الفولاذي',
    subtitleEn: 'Reveal 36% fretting under steel baffle',
  },
  {
    id: 'tema_plug_pitting',
    domain: 'internal',
    mode: 'rotating_mrpc',
    alloyId: 'titanium_gr2',
    frequencyKhz: 180,
    mixFrequencyKhz: 55,
    phaseRotationDeg: 8,
    gainDb: 42,
    liftOffMm: 0.1,
    fillFactorPct: 88,
    probePositionMm: 650,
    mixEnabled: false,
    titleAr: '3. نقر تآكل 52% OD (سد إلزامي TEMA)',
    titleEn: '3. 52% OD Pit (TEMA Plugging)',
    subtitleAr: 'مجس دوّار +Point/MRPC فوق تآكل خارجي حرج',
    subtitleEn: 'Rotating MRPC over critical 52% OD pit',
  },
  {
    id: 'rft_carbon_boiler',
    domain: 'internal',
    mode: 'rft_carbon_steel',
    alloyId: 'carbon_steel_sa179',
    frequencyKhz: 2.5,
    mixFrequencyKhz: 1.0,
    phaseRotationDeg: 0,
    gainDb: 54,
    liftOffMm: 0.2,
    fillFactorPct: 78,
    probePositionMm: 650,
    mixEnabled: false,
    titleAr: '4. فحص أنبوب غلاية كربون ستيل RFT',
    titleEn: '4. Carbon Steel Boiler RFT',
    subtitleAr: 'تردد منخفض 2.5 kHz باختراق مزدوج للجدار المغناطيسي',
    subtitleEn: '2.5 kHz double-wall Remote Field transmission',
  },
  {
    id: 'ext_painted_weld',
    domain: 'external',
    mode: 'weld_scan',
    alloyId: 'carbon_steel_sa179',
    frequencyKhz: 220,
    mixFrequencyKhz: 60,
    phaseRotationDeg: 0,
    gainDb: 44,
    liftOffMm: 0.9,
    fillFactorPct: 85,
    probePositionMm: 575,
    mixEnabled: false,
    titleAr: '5. شرخ قدم لحام مطلي (فحص خارجي)',
    titleEn: '5. Painted Weld Toe Crack (External)',
    subtitleAr: 'اختراق 0.9 mm طلاء إيبوكسي وعزل إشارة Lift-Off',
    subtitleEn: 'Through 0.9 mm paint with Lift-Off horizontal isolation',
  },
  {
    id: 'ext_cui_pec',
    domain: 'external',
    mode: 'pec_cui',
    alloyId: 'carbon_steel_sa179',
    frequencyKhz: 1.5,
    mixFrequencyKhz: 0.5,
    phaseRotationDeg: 18,
    gainDb: 52,
    liftOffMm: 2.2,
    fillFactorPct: 80,
    probePositionMm: 900,
    mixEnabled: false,
    titleAr: '6. فحص تآكل تحت العزل (PEC CUI)',
    titleEn: '6. Corrosion Under Insulation (PEC)',
    subtitleAr: 'تيارات دوامية نبضية عبر الغلاف الحراري عند 900 mm',
    subtitleEn: 'Pulsed EC through cladding & insulation at 900 mm',
  },
];

export interface EtInstrumentInputs {
  domain: EtInspectionDomain;
  mode: EtTechniqueMode;
  alloyId: EtAlloyId;
  frequencyKhz: number; // 0.5 .. 2000 kHz
  mixFrequencyKhz: number; // secondary f2
  gainDb: number; // 10 .. 90 dB
  phaseRotationDeg: number; // 0 .. 359°
  liftOffMm: number; // 0 .. 2.5 mm
  fillFactorPct: number; // 55 .. 96 %
  probePositionMm: number; // 0 .. 1000 mm
  nullOffsetX: number; // captured baseline R offset
  nullOffsetY: number; // captured baseline XL offset
  mixEnabled: boolean;
  highPassHz: number;
  lowPassHz: number;
  alarmThresholdPct: number; // 10 .. 95 % FSH
}

export interface EtStripPoint {
  posMm: number;
  xV: number;
  yV: number;
}

export interface EtImpedancePoint {
  x: number; // -100..+100 screen units (horizontal after phase rotation)
  y: number; // -100..+100 screen units (vertical after phase rotation)
}

export interface EtSimulationOutput {
  alloy: EtAlloySpec;
  skinDepthMm: number;
  effectiveDepth3DeltaMm: number;
  wallThicknessMm: number;
  wallPenetrationRatio: number;
  effectiveSensitivity: number;
  activeLandmark: EtFlawLandmark | null;
  distanceToLandmarkMm: number;
  rawPhaseDeg: number;
  rotatedPhaseDeg: number;
  amplitudeV: number;
  screenFshPct: number;
  snrDb: number;
  isAlarmTriggered: boolean;
  baffleSuppressionPct: number;
  liftOffShiftX: number;
  liftOffShiftY: number;
  lissajousTrail: EtImpedancePoint[];
  cursorPoint: EtImpedancePoint;
  stripChart: EtStripPoint[];
  codeVerdict: 'ACCEPT' | 'MONITOR' | 'PLUG_OR_REJECT';
  verdictTitleAr: string;
  verdictTitleEn: string;
  verdictDetailAr: string;
  verdictDetailEn: string;
  insideMetalPhysicsAr: string;
  insideMetalPhysicsEn: string;
  decayCurve: Array<{ depthMm: number; densityPct: number }>;
  estimatedWallLossPct: number;
  cscanGrid: Array<{ posIdx: number; angleDeg: number; intensity: number }>;
}

export const ET_MODERN_INSTRUMENTS: readonly EtModernInstrumentSpec[] = [
  {
    id: 'nortec_600d',
    brand: 'Evident / Olympus',
    modelName: 'NORTEC® 600D',
    generationTag: 'Dual-Freq Portable ET',
    freqRangeText: '10 Hz – 12 MHz',
    connectorBadge: '16-PIN LEMO + BNC',
    accentTone: 'cyan',
    technologiesAr: 'تيارات دوامية تقليدية + مزج ترددي + فحص لحامات + قياس موصلية %IACS',
    technologiesEn: 'Dual-Freq ET · Weld Scan · Conductivity %IACS · Auto Lift-Off',
    fieldUseAr: 'أحدث جهاز محمول لفحص اللحامات المطلية، هياكل الطائرات، والسبائك ميدانياً.',
    fieldUseEn: 'Flagship portable unit for painted welds, aerospace cracks, and alloy sorting.',
    recommendedDomain: 'external',
    recommendedMode: 'weld_scan',
    defaultFreqKhz: 220,
    supportsMix: true,
    supportsCscan: false,
  },
  {
    id: 'ectane_3',
    brand: 'Eddyfi Technologies',
    modelName: 'Ectane® 3',
    generationTag: 'Multi-Tech Tubing Unit',
    freqRangeText: '5 Hz – 10 MHz',
    connectorBadge: '41-PIN AMPHENOL',
    accentTone: 'yellow',
    technologiesAr: 'Bobbin + مصفوفات ECA + RFT للكربون ستيل + NFT + مزج قنوات',
    technologiesEn: 'Bobbin · ECA Array · RFT Carbon Steel · NFT · Multi-Freq Mix',
    fieldUseAr: 'الجهاز الصناعي الأول عالمياً لفحص أنابيب المبادلات الحرارية والغلايات في المصافي.',
    fieldUseEn: 'Industry-standard multi-tech tubing unit for refinery heat exchangers & boilers.',
    recommendedDomain: 'internal',
    recommendedMode: 'bobbin_diff',
    defaultFreqKhz: 140,
    supportsMix: true,
    supportsCscan: true,
  },
  {
    id: 'miz_200',
    brand: 'Zetec',
    modelName: 'MIZ®-200 / 21C',
    generationTag: 'High-Speed MRPC +Point',
    freqRangeText: '5 Hz – 10 MHz',
    connectorBadge: 'HIGH-SPEED ROTATING',
    accentTone: 'amber',
    technologiesAr: 'مجسات دوارة MRPC / +Point® + خرائط C-Scan 360° + ترددات متعددة',
    technologiesEn: 'MRPC +Point® Rotating Pancake · 360° C-Scan Roll-out · Array ECA',
    fieldUseAr: 'متخصص في كشف الشروخ الإجهادية الطولية والعرضية SCC داخل أنابيب محطات الطاقة.',
    fieldUseEn: 'High-SNR Steam Generator & SCC axial/circ crack sizing with 360° C-Scan.',
    recommendedDomain: 'internal',
    recommendedMode: 'rotating_mrpc',
    defaultFreqKhz: 180,
    supportsMix: true,
    supportsCscan: true,
  },
  {
    id: 'eddyfi_lyft',
    brand: 'Eddyfi Technologies',
    modelName: 'Lyft® PEC',
    generationTag: 'Pulsed Eddy Current CUI',
    freqRangeText: '0.2 – 50 Hz Pulse',
    connectorBadge: 'PEC SMART-PROBE',
    accentTone: 'emerald',
    technologiesAr: 'تيارات دوامية نبضية (PEC) عبر العزل الحراري والتغليف المعدني حتى 100mm',
    technologiesEn: 'Pulsed EC through Thermal Insulation & Cladding (Zero Strip CUI)',
    fieldUseAr: 'أحدث تقنية لفحص تآكل المواسير تحت العزل الحراري (CUI) دون فك العازل.',
    fieldUseEn: 'Modern Corrosion-Under-Insulation screening through cladding & rockwool.',
    recommendedDomain: 'external',
    recommendedMode: 'pec_cui',
    defaultFreqKhz: 1.5,
    supportsMix: false,
    supportsCscan: true,
  },
];

export interface EtMechanismStep {
  stepNumber: number;
  id: string;
  titleAr: string;
  titleEn: string;
  formula: string;
  howItWorksAr: string;
  howItWorksEn: string;
  flawExtractionRoleAr: string;
  flawExtractionRoleEn: string;
}

export const ET_MECHANISM_STEPS: readonly EtMechanismStep[] = [
  {
    stepNumber: 1,
    id: 'faraday_primary',
    titleAr: '1. تغذية الملف وتوليد المجال الأولي (B₁)',
    titleEn: '1. AC Coil Drive & Primary Field (B₁)',
    formula: 'I_AC(t) = I₀ sin(2π·f·t) → B₁',
    howItWorksAr:
      'يُرسل الجهاز تياراً متردداً مضبوط التردد (f) عبر ملف الإثارة داخل المجس، فيتولد حول الملف مجال مغناطيسي أولي متناوب B₁ دون الحاجة لأي تلامس أو سائل كابلنت.',
    howItWorksEn:
      'The instrument drives alternating current at frequency f through the probe coil, establishing an oscillating primary magnetic field B₁ with zero couplant required.',
    flawExtractionRoleAr:
      'ضبط التردد f يحدد عمق الفحص: تردد عالٍ للشروخ السطحية، ومنخفض للتآكل الداخلي/الخارجي للأنابيب.',
    flawExtractionRoleEn:
      'Frequency f sets penetration: high kHz focuses on hairline surface cracks; low kHz reaches OD wall loss.',
  },
  {
    stepNumber: 2,
    id: 'induced_eddy_skin',
    titleAr: '2. حث التيارات الدوامية والظاهرة السطحية (δ)',
    titleEn: '2. Induced Eddy Loops & Skin Depth (δ)',
    formula: 'δ = 50 · √(ρ / (f · μᵣ)) [mm]',
    howItWorksAr:
      'عند اقتراب المجس من المعدن الموصل، تقطع خطوط B₁ إلكترونات السطح وتُولّد حلقات تيارات دوامية مغلقة تقل كثافتها أسياً مع العمق إلى 37% عند δ و5% عند 3δ.',
    howItWorksEn:
      'Cutting the conductive metal induces closed circulating eddy current rings that decay exponentially with depth (37% at δ, 5% at 3δ).',
    flawExtractionRoleAr:
      'نختار التردد بحيث يكون 3δ ≥ سماكة جدار الأنبوب في الفحص الداخلي، لضمان وصول التيارات إلى العيوب الخارجية OD.',
    flawExtractionRoleEn:
      'In tubing, frequency is chosen so 3δ ≥ wall thickness, ensuring eddy loops reach OD corrosion pits.',
  },
  {
    stepNumber: 3,
    id: 'lenz_null_balance',
    titleAr: '3. المجال الثانوي المعاكس (Lenz B₂) والاتزان الصفري',
    titleEn: '3. Lenz Opposing Field (B₂) & Null Balance',
    formula: 'Z₀ = R + j·ωL  |  B_net = B₁ - B₂',
    howItWorksAr:
      'تُنتج التيارات الدوامية مجالاً مغناطيسياً ثانوياً B₂ يعاكس B₁ وفق قانون لينز، مما يخفض حث الملف ويُحدد نقطة اتزان الممانعة Z₀ على شاشة XY. بالضغط على NULL نصفر النقطة في المنطقة السليمة.',
    howItWorksEn:
      'Induced eddy loops generate an opposing field B₂ (Lenz law) that loads coil impedance Z₀. Pressing NULL zeros this baseline on the XY screen.',
    flawExtractionRoleAr:
      'بدون NULL وتدوير إشارة Lift-Off لتصبح أفقية تماماً، سيختلط اهتزاز المجس أو الطلاء مع إشارات العيوب الحقيقية.',
    flawExtractionRoleEn:
      'Without NULL balancing and horizontal Lift-Off rotation, probe wobble and paint thickness mask real defects.',
  },
  {
    stepNumber: 4,
    id: 'flaw_perturbation',
    titleAr: '4. إعاقة الشرخ/التآكل لمسار التيار وانحراف زاوية الطور (θ)',
    titleEn: '4. Flaw Disruption & Phase Lag Extraction (θ)',
    formula: 'ΔZ = ΔR + j·ΔX_L  |  θ = atan2(ΔX_L, ΔR)',
    howItWorksAr:
      'إزاي بيطلع العيب؟ عندما يمر المجس فوق شرخ أو نقر تآكل، ينقطع المسار الدائري للتيار الدوامي ويضطر للالتفاف حول طرف العيب، فتقل شدة التيار ويضعف المجال المعاكس B₂، فتقفز الممانعة ΔZ وترسم حلقة ليساجو (Lissajous) على الشاشة!',
    howItWorksEn:
      'How the flaw appears: Cracks or wall loss interrupt circular eddy loops, forcing current to detour deeper. Opposing flux B₂ drops, causing net impedance ΔZ to spike into a Lissajous loop!',
    flawExtractionRoleAr:
      'تأخر زاوية الطور θ يخبرك بمكان العيب بدقة: في الأنابيب عيب ID زاويته مبكرة (~40°)، وعيب OD زاويته متأخرة (~110°–135°).',
    flawExtractionRoleEn:
      'Phase lag θ pinpoints origin: ID flaws read ~40°, while OD corrosion lags to ~110°–135°.',
  },
  {
    stepNumber: 5,
    id: 'mix_calibration_verdict',
    titleAr: '5. فصل الضوضاء (Mix f₁/f₂) واستخراج نسبة التآكل والقرار',
    titleEn: '5. Dual-Freq Mix & ASME/TEMA Flaw Sizing',
    formula: 'CH_Mix = CH(f₁) - k·CH(f₂)  |  Plug ≥ 40% WT',
    howItWorksAr:
      'يستخدم المفتش قناة المزج الترددي لطرح إشارة ألواح التثبيت الفولاذية، ويقارن زاوية الطور وسعة Vpp بمنحنى المعايرة القياسي (ASME Sec. V Art. 8) لاستخراج نسبة التآكل %WT.',
    howItWorksEn:
      'Multi-frequency mixing subtracts support plate interference; extracted phase angle and Vpp map directly to % wall loss on the ASME Art. 8 calibration curve.',
    flawExtractionRoleAr:
      'القرار الهندسي النهائي: <20% مقبول، 20–39% مراقبة، ≥40% أو أي شرخ مؤكد → سد فوري (PLUG) أو رفض وإصلاح.',
    flawExtractionRoleEn:
      'Final call: <20% Accept, 20–39% Monitor, ≥40% OD/ID wall loss or any crack → Immediate Tube Plug / Reject.',
  },
];

export interface EtTrainingMission {
  id: string;
  stepLabelAr: string;
  stepLabelEn: string;
  titleAr: string;
  titleEn: string;
  objectiveAr: string;
  objectiveEn: string;
  hintAr: string;
  hintEn: string;
  recommendedInstrument: EtInstrumentModelId;
  applyTargetPresetId: string;
  verify: (
    inputs: EtInstrumentInputs,
    output: EtSimulationOutput,
    instrumentId: EtInstrumentModelId
  ) => boolean;
}

export const ET_TRAINING_MISSIONS: readonly EtTrainingMission[] = [
  {
    id: 'mission_cal_100',
    stepLabelAr: 'مهمة 1 • المعايرة الداخلية',
    stepLabelEn: 'Mission 1 • Internal Cal',
    titleAr: 'ضبط زاوية الطور على ثقب 100% (ASME Art. 8)',
    titleEn: 'Calibrate Phase on 100% Through-Wall Hole',
    objectiveAr:
      'اختر الفحص الداخلي بمجس بوبين، انتقل إلى ثقب المعايرة 800 mm، واضبط التردد بين 100–200 kHz لضمان اختراق 3δ لكامل الجدار.',
    objectiveEn:
      'Select Internal Bobbin, position probe at 800 mm (100% hole), and set frequency 100–200 kHz for full-wall 3δ penetration.',
    hintAr: 'استخدم Ectane 3 أو NORTEC 600D واضغط زر القفز 800mm · ID.',
    hintEn: 'Use Ectane 3 or NORTEC 600D and jump to 800mm · ID landmark.',
    recommendedInstrument: 'ectane_3',
    applyTargetPresetId: 'cal_asme_internal',
    verify: (inputs, output) =>
      inputs.domain === 'internal' &&
      Math.abs(inputs.probePositionMm - 800) <= 25 &&
      inputs.frequencyKhz >= 90 &&
      inputs.frequencyKhz <= 240 &&
      output.wallPenetrationRatio >= 0.9,
  },
  {
    id: 'mission_baffle_mix',
    stepLabelAr: 'مهمة 2 • المزج الترددي',
    stepLabelEn: 'Mission 2 • Baffle Mix',
    titleAr: 'إلغاء صفيحة التثبيت وكشف التآكل تحتها (f₁/f₂ Mix)',
    titleEn: 'Suppress Steel Support Baffle via Dual-Freq Mix',
    objectiveAr:
      'تحرك إلى صفيحة التثبيت عند 470 mm، ثم فعّل زر MIX f₁/f₂ لعزل إشارة الحديد وكشف تآكل 36% الفعلي أسفلها.',
    objectiveEn:
      'Move probe to 470 mm support plate and engage MIX f₁/f₂ to suppress plate interference (>70%) and expose hidden 36% fretting.',
    hintAr: 'اضغط مفتاح MIX f₁/f₂ ON على واجهة الجهاز أثناء الوقوف عند 470 mm.',
    hintEn: 'Press MIX f₁/f₂ ON key on the instrument keypad while parked at 470 mm.',
    recommendedInstrument: 'ectane_3',
    applyTargetPresetId: 'baffle_mix_suppress',
    verify: (inputs, output) =>
      inputs.domain === 'internal' &&
      inputs.mixEnabled &&
      Math.abs(inputs.probePositionMm - 470) <= 25 &&
      output.baffleSuppressionPct >= 70,
  },
  {
    id: 'mission_mrpc_plug',
    stepLabelAr: 'مهمة 3 • استخراج العيب الحرج',
    stepLabelEn: 'Mission 3 • MRPC Plugging',
    titleAr: 'فحص نقر OD 52% بمجس دوّار MRPC وإصدار قرار السد',
    titleEn: 'Extract 52% OD Pit via Rotating MRPC (+Point)',
    objectiveAr:
      'اختر جهاز Zetec MIZ-200 مع تقنية Rotating MRPC، افحص النقر الخارجي عند 650 mm، وتأكد من استخراج نسبة >40% وإصدار قرار PLUG_OR_REJECT.',
    objectiveEn:
      'Select Zetec MIZ-200 with Rotating MRPC, inspect 650 mm OD pit, confirm >40% wall loss extraction & PLUG_OR_REJECT verdict.',
    hintAr: 'بدّل التقنية إلى Rotating MRPC وتحقق من خريطة C-Scan 360° عند 650 mm.',
    hintEn: 'Switch to Rotating MRPC and observe the 360° C-Scan map at 650 mm.',
    recommendedInstrument: 'miz_200',
    applyTargetPresetId: 'tema_plug_pitting',
    verify: (inputs, output, inst) =>
      inputs.domain === 'internal' &&
      inputs.mode === 'rotating_mrpc' &&
      inst === 'miz_200' &&
      Math.abs(inputs.probePositionMm - 650) <= 25 &&
      output.codeVerdict === 'PLUG_OR_REJECT',
  },
  {
    id: 'mission_rft_carbon',
    stepLabelAr: 'مهمة 4 • الكربون ستيل RFT',
    stepLabelEn: 'Mission 4 • Carbon Steel RFT',
    titleAr: 'فحص أنابيب الغلايات المغناطيسية بتقنية RFT',
    titleEn: 'Inspect Ferromagnetic Boiler Tube via RFT',
    objectiveAr:
      'اختر سبيكة الصلب الكربوني SA-179، فعّل وضع RFT Ferromagnetic، واضبط التردد منخفضاً (≤ 5 kHz) لاختراق الجدار المزدوج.',
    objectiveEn:
      'Select Carbon Steel SA-179, switch to RFT Ferromagnetic mode, and set frequency ≤ 5 kHz for through-wall transmission.',
    hintAr: 'في المواد المغناطيسية μr=85 يفشل ET التقليدي، لذا نستخدم RFT عند 2.5 kHz.',
    hintEn: 'Standard ET fails at μr=85; switch to RFT at ~2.5 kHz.',
    recommendedInstrument: 'ectane_3',
    applyTargetPresetId: 'rft_carbon_boiler',
    verify: (inputs) =>
      inputs.domain === 'internal' &&
      inputs.mode === 'rft_carbon_steel' &&
      inputs.alloyId === 'carbon_steel_sa179' &&
      inputs.frequencyKhz <= 5,
  },
  {
    id: 'mission_ext_weld_liftoff',
    stepLabelAr: 'مهمة 5 • اللحام المطلي الخارجي',
    stepLabelEn: 'Mission 5 • Painted Weld Scan',
    titleAr: 'فصل طلاء Lift-Off واستخراج شرخ قدم اللحام (External)',
    titleEn: 'Isolate Paint Lift-Off & Extract Weld Toe Crack',
    objectiveAr:
      'انتقل إلى الفحص الخارجي (External) بجهاز NORTEC 600D وتقنية Weld Scan، ضع فجوة الطلاء 0.5–1.5 mm، وافحص الشرخ عند 575 mm.',
    objectiveEn:
      'Switch to External Weld Scan on NORTEC 600D, set paint Lift-Off 0.5–1.5 mm, and extract the vertical weld toe crack at 575 mm.',
    hintAr: 'اضغط HORIZ ALIGN ثم انتقل لموضع 575 mm لمشاهدة المتجه الرأسي الحاد.',
    hintEn: 'Use HORIZ ALIGN and scan 575 mm to observe the vertical crack spike.',
    recommendedInstrument: 'nortec_600d',
    applyTargetPresetId: 'ext_painted_weld',
    verify: (inputs, output) =>
      inputs.domain === 'external' &&
      inputs.mode === 'weld_scan' &&
      inputs.liftOffMm >= 0.4 &&
      Math.abs(inputs.probePositionMm - 575) <= 25 &&
      output.codeVerdict === 'PLUG_OR_REJECT',
  },
  {
    id: 'mission_ext_pec_cui',
    stepLabelAr: 'مهمة 6 • تآكل تحت العزل PEC',
    stepLabelEn: 'Mission 6 • Lyft PEC CUI',
    titleAr: 'فحص تآكل تحت العزل الحراري بجهاز Eddyfi Lyft® PEC',
    titleEn: 'Screen Corrosion Under Insulation via Lyft® PEC',
    objectiveAr:
      'اختر جهاز Eddyfi Lyft PEC مع تقنية pec_cui، اضبط العزل ≥ 1.8 mm، واستخرج منطقة التآكل 44% عند 900 mm.',
    objectiveEn:
      'Select Eddyfi Lyft PEC with pec_cui mode, set cladding lift-off ≥ 1.8 mm, and extract the 44% CUI wall thinning at 900 mm.',
    hintAr: 'تردد النبضة المنخفض (~1.5 kHz) يخترق العزل والغلاف المعدني لقياس السماكة المتبقية.',
    hintEn: 'Low pulse frequency (~1.5 kHz) penetrates thermal insulation to size remaining wall.',
    recommendedInstrument: 'eddyfi_lyft',
    applyTargetPresetId: 'ext_cui_pec',
    verify: (inputs, output, inst) =>
      inputs.domain === 'external' &&
      inputs.mode === 'pec_cui' &&
      inst === 'eddyfi_lyft' &&
      inputs.liftOffMm >= 1.8 &&
      Math.abs(inputs.probePositionMm - 900) <= 25 &&
      output.codeVerdict === 'PLUG_OR_REJECT',
  },
];

export function getAlloyById(id: EtAlloyId): EtAlloySpec {
  return ET_ALLOYS.find((a) => a.id === id) ?? ET_ALLOYS[0];
}

export function computeSkinDepthMm(
  resistivityMicroOhmCm: number,
  frequencyKhz: number,
  relativePermeability: number,
  mode?: EtTechniqueMode
): number {
  const fHz = Math.max(50, frequencyKhz * 1000);
  // In RFT or PEC, effective double-wall / pulsed diffusion bypasses simple DC skin attenuation
  const effPerm =
    mode === 'rft_carbon_steel' || mode === 'pec_cui'
      ? Math.max(1.2, Math.sqrt(relativePermeability))
      : Math.max(1, relativePermeability);
  const delta = 50 * Math.sqrt(resistivityMicroOhmCm / (fHz * effPerm));
  return Number(Math.max(0.015, delta).toFixed(4));
}

function rotatePoint(x: number, y: number, deg: number): EtImpedancePoint {
  const r = (deg * Math.PI) / 180;
  return {
    x: Number((x * Math.cos(r) - y * Math.sin(r)).toFixed(2)),
    y: Number((x * Math.sin(r) + y * Math.cos(r)).toFixed(2)),
  };
}

function sampleSignalAtPosition(
  posMm: number,
  landmarks: readonly EtFlawLandmark[],
  inputs: EtInstrumentInputs,
  alloy: EtAlloySpec,
  skinDepthMm: number
): {
  rawX: number;
  rawY: number;
  nearest: EtFlawLandmark | null;
  nearestDist: number;
  baffleSuppressionPct: number;
} {
  let rawX = 0;
  let rawY = 0;
  let nearest: EtFlawLandmark | null = null;
  let nearestDist = 9999;

  // Lift-off shifts baseline horizontally (along intrinsic 180° axis prior to rotation)
  const liftOffAtten =
    inputs.domain === 'external'
      ? inputs.mode === 'pec_cui'
        ? Math.exp(-0.22 * inputs.liftOffMm)
        : Math.exp(-0.95 * inputs.liftOffMm)
      : Math.pow(inputs.fillFactorPct / 100, 1.35);

  const liftOffVector =
    inputs.domain === 'external' ? -(inputs.liftOffMm * 18) : -((100 - inputs.fillFactorPct) * 0.6);

  const gainScale = Math.pow(10, (inputs.gainDb - 36) / 20);
  let baffleSuppressionPct = 0;

  for (const lm of landmarks) {
    const d = posMm - lm.positionMm;
    const absD = Math.abs(d);
    if (absD < nearestDist) {
      nearestDist = absD;
      nearest = lm;
    }

    const sigma = lm.widthMm * 0.45;
    if (absD > lm.widthMm * 2.2) continue;

    // Penetration factor for OD / subsurface flaws
    const wallT = alloy.typicalWallMm;
    const depthRatio =
      lm.side === 'ID' || lm.side === 'SURFACE' || lm.side === 'COATING'
        ? 1.0
        : Math.min(1.15, Math.max(0.28, (3 * skinDepthMm) / Math.max(0.8, wallT)));

    let amp = lm.baseAmplitudeV * liftOffAtten * depthRatio * gainScale;
    let phaseDeg = lm.intrinsicPhaseDeg;

    if (lm.isSupportPlate && inputs.mixEnabled) {
      // Dual-frequency mixing cancels 88% of carbon steel baffle ring while preserving fretting phase!
      const ratio = Math.abs(inputs.frequencyKhz - inputs.mixFrequencyKhz) / Math.max(20, inputs.frequencyKhz);
      baffleSuppressionPct = Math.round(Math.min(95, 72 + ratio * 25));
      amp = amp * 0.34; // exposes the hidden 36% fretting defect under baffle
      phaseDeg = 114;
    }

    const env = Math.exp(-(d * d) / (2 * sigma * sigma));
    const rad = (phaseDeg * Math.PI) / 180;

    if (inputs.mode === 'bobbin_diff' || inputs.mode === 'weld_scan') {
      // Differential probe produces bipolar figure-8 derivative waveform
      const diffShape = -(d / sigma) * Math.exp(-(d * d) / (2 * sigma * sigma)) * 1.65;
      rawX += diffShape * amp * 11 * Math.cos(rad);
      rawY += diffShape * amp * 11 * Math.sin(rad);
    } else {
      // Absolute / MRPC / RFT / Pencil / PEC single-lobe deflection
      rawX += env * amp * 11 * Math.cos(rad);
      rawY += env * amp * 11 * Math.sin(rad);
    }
  }

  // Add subtle high-pass stabilization & baseline lift-off offset
  const hpFactor = inputs.highPassHz > 5 ? 0.92 : 1.0;
  rawX = (rawX + liftOffVector) * hpFactor;
  rawY = rawY * hpFactor;

  return {
    rawX,
    rawY,
    nearest: nearestDist <= 55 ? nearest : null,
    nearestDist,
    baffleSuppressionPct,
  };
}

export function evaluateEddyCurrentSimulation(
  inputs: EtInstrumentInputs
): EtSimulationOutput {
  const alloy = getAlloyById(inputs.alloyId);
  const skinDepthMm = computeSkinDepthMm(
    alloy.resistivityMicroOhmCm,
    inputs.frequencyKhz,
    alloy.relativePermeability,
    inputs.mode
  );
  const effectiveDepth3DeltaMm = Number((skinDepthMm * 3).toFixed(3));
  const wallThicknessMm = alloy.typicalWallMm;
  const wallPenetrationRatio = Number(
    Math.min(1, effectiveDepth3DeltaMm / Math.max(0.5, wallThicknessMm)).toFixed(2)
  );

  const landmarks =
    inputs.domain === 'internal' ? ET_INTERNAL_LANDMARKS : ET_EXTERNAL_LANDMARKS;

  const sample = sampleSignalAtPosition(
    inputs.probePositionMm,
    landmarks,
    inputs,
    alloy,
    skinDepthMm
  );

  // Subtract Electronic Null/Balance
  const nulledX = sample.rawX - inputs.nullOffsetX;
  const nulledY = sample.rawY - inputs.nullOffsetY;
  const rotatedCursor = rotatePoint(nulledX, nulledY, inputs.phaseRotationDeg);

  // Clamp onto visible instrument screen (-96..96)
  const clampedCursor: EtImpedancePoint = {
    x: Number(Math.max(-96, Math.min(96, rotatedCursor.x)).toFixed(1)),
    y: Number(Math.max(-96, Math.min(96, rotatedCursor.y)).toFixed(1)),
  };

  // Generate local Lissajous persistence loop around current probe position (±44 mm window)
  const lissajousTrail: EtImpedancePoint[] = [];
  for (let offset = -44; offset <= 44; offset += 4) {
    const p = Math.max(0, Math.min(1000, inputs.probePositionMm + offset));
    const s = sampleSignalAtPosition(p, landmarks, inputs, alloy, skinDepthMm);
    const pt = rotatePoint(
      s.rawX - inputs.nullOffsetX,
      s.rawY - inputs.nullOffsetY,
      inputs.phaseRotationDeg
    );
    lissajousTrail.push({
      x: Number(Math.max(-95, Math.min(95, pt.x)).toFixed(1)),
      y: Number(Math.max(-95, Math.min(95, pt.y)).toFixed(1)),
    });
  }

  // Generate Full-Length Strip Chart (0..1000 mm in 20 mm steps)
  const stripChart: EtStripPoint[] = [];
  for (let pos = 0; pos <= 1000; pos += 16) {
    const s = sampleSignalAtPosition(pos, landmarks, inputs, alloy, skinDepthMm);
    const pt = rotatePoint(
      s.rawX - inputs.nullOffsetX,
      s.rawY - inputs.nullOffsetY,
      inputs.phaseRotationDeg
    );
    stripChart.push({
      posMm: pos,
      xV: Number((pt.x / 10).toFixed(2)),
      yV: Number((pt.y / 10).toFixed(2)),
    });
  }

  const loopPeakMag = lissajousTrail.reduce(
    (best, pt) => Math.max(best, Math.hypot(pt.x, pt.y)),
    Math.hypot(rotatedCursor.x, rotatedCursor.y)
  );
  const loopPeakVert = lissajousTrail.reduce(
    (best, pt) => Math.max(best, Math.abs(pt.y)),
    Math.abs(rotatedCursor.y)
  );
  const amplitudeV = Number(Math.min(12, loopPeakMag / 10).toFixed(2));
  const screenFshPct = Math.min(100, Math.round((loopPeakVert / 88) * 100));
  const rawPhaseDeg = Math.round(
    ((Math.atan2(nulledY, nulledX) * 180) / Math.PI + 360) % 360
  );
  const rotatedPhaseDeg = Math.round(
    ((Math.atan2(rotatedCursor.y, rotatedCursor.x) * 180) / Math.PI + 360) % 360
  );

  const effectiveSensitivity = Number(
    (inputs.domain === 'external'
      ? Math.exp(-0.7 * inputs.liftOffMm) * 100
      : inputs.fillFactorPct
    ).toFixed(0)
  );

  const snrDb = Number(
    Math.max(
      4.5,
      Math.min(
        34,
        14 +
          (inputs.fillFactorPct - 75) * 0.25 -
          inputs.liftOffMm * 2.8 +
          (inputs.mixEnabled && sample.nearest?.isSupportPlate ? 7.5 : 0)
      )
    ).toFixed(1)
  );

  const isAlarmTriggered = screenFshPct >= inputs.alarmThresholdPct;

  // Exponential decay curve J(x) = 100 * exp(-x/delta)
  const decayCurve: Array<{ depthMm: number; densityPct: number }> = [];
  const maxPlotDepth = Math.max(1.5, wallThicknessMm * 1.25);
  for (let i = 0; i <= 12; i++) {
    const d = (maxPlotDepth * i) / 12;
    decayCurve.push({
      depthMm: Number(d.toFixed(2)),
      densityPct: Number((100 * Math.exp(-d / Math.max(0.02, skinDepthMm))).toFixed(1)),
    });
  }

  // Code disposition & inside-metal explanation
  const lm = sample.nearest;
  let codeVerdict: 'ACCEPT' | 'MONITOR' | 'PLUG_OR_REJECT' = 'ACCEPT';
  let verdictTitleAr = 'منطقة سليمة — لا توجد إشارات عيوب (Accept)';
  let verdictTitleEn = 'Sound Material — No Rejectable Indications';
  let verdictDetailAr =
    'المعاوقة مستقرة عند نقطة الاتزان ولا توجد انحرافات رأسية تتجاوز عتبة التسجيل.';
  let verdictDetailEn =
    'Coil impedance sits quietly at Null balance with no defect vector above threshold.';

  if (alloy.ferromagnetic && inputs.domain === 'internal' && inputs.mode !== 'rft_carbon_steel') {
    codeVerdict = 'MONITOR';
    verdictTitleAr = 'تنبيه مغناطيسي: مادة حديدية تتطلب RFT أو تشبع مغناطيسي!';
    verdictTitleEn = 'Ferromagnetic Warning: Switch to RFT Mode!';
    verdictDetailAr =
      'النفاذية العالية للصلب الكربوني تحصر التيارات الدوامية في قشرة ضحلة جداً؛ فعّل وضع RFT لاختراق كامل الجدار.';
    verdictDetailEn =
      'High permeability limits standard ET skin depth in carbon steel; switch to RFT mode for full-wall penetration.';
  } else if (lm) {
    codeVerdict = lm.disposition;
    if (lm.disposition === 'PLUG_OR_REJECT') {
      verdictTitleAr = `رفض/سد إلزامي: ${lm.titleAr}`;
      verdictTitleEn = `CRITICAL REJECT / PLUG: ${lm.titleEn}`;
      verdictDetailAr = lm.codeRuleAr;
      verdictDetailEn = lm.codeRuleEn;
    } else if (lm.disposition === 'MONITOR') {
      verdictTitleAr = `مؤشر مسجل للمراقبة: ${lm.titleAr}`;
      verdictTitleEn = `RECORDABLE / MONITOR: ${lm.titleEn}`;
      verdictDetailAr = lm.codeRuleAr;
      verdictDetailEn = lm.codeRuleEn;
    } else {
      verdictTitleAr = `إشارة غير مرفوضة: ${lm.titleAr}`;
      verdictTitleEn = `NON-RELEVANT INDICATION: ${lm.titleEn}`;
      verdictDetailAr = lm.codeRuleAr;
      verdictDetailEn = lm.codeRuleEn;
    }
  }

  const insideMetalPhysicsAr =
    inputs.domain === 'internal'
      ? `في الفحص الداخلي داخل الأنبوب (${alloy.nameAr})، يُولّد ملف المجس مجالاً أولياً يحث حلقات تيارات دوامية دائرية بمحيط الجدار الداخلي ID ثم تتغلغل للخارج OD بعمق قياسي δ = ${skinDepthMm.toFixed(2)} mm. ${
          lm
            ? lm.side === 'ID'
              ? 'بما أن العيب على السطح الداخلي القريب من الملف، فزاوية الطور مبكرة (~40°) والسعة عالية.'
              : lm.isSupportPlate
              ? 'صفيحة التثبيت الفولاذية الخارجية تمتص الفيض بقوة، ومع تفعيل المزج الترددي f1/f2 يتم طرح إشارتها لكشف التآكل أسفلها.'
              : 'بما أن التآكل على القطر الخارجي OD، تتأخر موجة التيار زمنياً حتى تصل للسطح الخارجي فترتد بزاوية طور متأخرة (~110°–135°).'
            : 'توزيع كثافة التيارات الدوامية منتظم حول محيط الجدار وبأقصى تجانس مع معامل امتلاء ' + inputs.fillFactorPct + '%.'
        }`
      : `في الفحص الخارجي (${alloy.nameAr})، يعبر المجال الأولي فجوة الهواء/الطلاء البالغة ${inputs.liftOffMm.toFixed(1)} mm ليحث تيارات دوامية سطحية تنحدر أسياً إلى 37% عند δ = ${skinDepthMm.toFixed(2)} mm و5% عند 3δ = ${effectiveDepth3DeltaMm.toFixed(2)} mm. ${
          lm && lm.isCrack
            ? 'عند مرور المجس فوق الشرخ السطحي تنكسر حلقات التيار الدوامي وتلتف حول طرف الشرخ، فتنخفض شدة المجال الثانوي المعاكس (Lenz) وترتفع المعاوقة الرأسية بشكل حاد.'
            : 'أبقِ زاوية الطور مدوّرة بحيث يصبح مسار الرفع (Lift-Off) أفقياً تماماً لعزل تذبذب الطلاء عن أي شرخ حقيقي.'
        }`;

  const insideMetalPhysicsEn =
    inputs.domain === 'external'
      ? `In External mode on ${alloy.nameEn}, the primary coil field bridges the ${inputs.liftOffMm.toFixed(1)} mm Lift-Off/coating gap to induce surface eddy loops decaying to 37% at δ = ${skinDepthMm.toFixed(2)} mm (5% at 3δ = ${effectiveDepth3DeltaMm.toFixed(2)} mm). ${
          lm && lm.isCrack
            ? 'Surface-breaking cracks force eddy loops to detour deeper around the crack tip, weakening Lenz opposing flux and spiking impedance vertically.'
            : 'Rotate phase angle until Lift-Off projects purely horizontally to separate paint thickness variations from vertical crack vectors.'
        }`
      : `In Internal mode inside ${alloy.nameEn} tubing, the internal coil induces circumferential eddy current rings diffusing outward from ID toward OD with δ = ${skinDepthMm.toFixed(2)} mm. ${
          lm
            ? lm.side === 'ID'
              ? 'Because the discontinuity is on the ID wall near the coil, phase lag is small (~40°) with crisp amplitude.'
              : lm.isSupportPlate
              ? 'The external steel support plate creates massive inductive loading; Dual-Frequency Mixing (f1/f2) subtracts the plate signal to unmask fretting.'
              : 'OD wall loss induces phase lag (~110°–135°) as current diffusion traverses the wall thickness.'
            : `Circumferential eddy current loops remain uniform at ${inputs.fillFactorPct}% coil fill factor.`
        }`;

  const liftOffVec = rotatePoint(-18, 0, inputs.phaseRotationDeg);

  // Estimated extracted wall loss % mapped from phase lag & active landmark
  const estimatedWallLossPct = lm
    ? lm.severityPct
    : Math.min(95, Math.max(0, Math.round((screenFshPct * 0.45) + (rotatedPhaseDeg > 95 && amplitudeV > 1.2 ? 12 : 0))));

  // 360° x 12-axial MRPC / ECA / PEC C-Scan Grid around current probe window
  const cscanGrid: Array<{ posIdx: number; angleDeg: number; intensity: number }> = [];
  for (let p = 0; p < 12; p++) {
    const samplePos = Math.max(0, Math.min(1000, inputs.probePositionMm - 110 + p * 20));
    const s = sampleSignalAtPosition(samplePos, landmarks, inputs, alloy, skinDepthMm);
    const localMag = Math.min(1, Math.hypot(s.rawX, s.rawY) / 72);
    for (let a = 0; a < 6; a++) {
      const angleDeg = a * 60;
      // Localize angular lobe for pits/cracks vs 360° ring for support plate / wall thinning
      const angFocus =
        s.nearest?.isSupportPlate || s.nearest?.side === 'COATING'
          ? 0.92
          : angleDeg === 120 || angleDeg === 180
          ? 1.0
          : 0.25;
      cscanGrid.push({
        posIdx: p,
        angleDeg,
        intensity: Number(Math.min(1, localMag * angFocus).toFixed(2)),
      });
    }
  }

  return {
    alloy,
    skinDepthMm,
    effectiveDepth3DeltaMm,
    wallThicknessMm,
    wallPenetrationRatio,
    effectiveSensitivity,
    activeLandmark: lm,
    distanceToLandmarkMm: sample.nearestDist,
    rawPhaseDeg,
    rotatedPhaseDeg,
    amplitudeV,
    screenFshPct,
    snrDb,
    isAlarmTriggered,
    baffleSuppressionPct: sample.baffleSuppressionPct,
    liftOffShiftX: liftOffVec.x,
    liftOffShiftY: liftOffVec.y,
    lissajousTrail,
    cursorPoint: clampedCursor,
    stripChart,
    codeVerdict,
    verdictTitleAr,
    verdictTitleEn,
    verdictDetailAr,
    verdictDetailEn,
    insideMetalPhysicsAr,
    insideMetalPhysicsEn,
    decayCurve,
    estimatedWallLossPct,
    cscanGrid,
  };
}

export type EtDefectTrainingSignatureId =
  | 'pitting'
  | 'intergranular_corrosion'
  | 'fatigue_scc_crack'
  | 'base_lift_off'
  | 'base_baffle_perm';

export interface EtDefectTrainingSignature {
  id: EtDefectTrainingSignatureId;
  category: 'defect' | 'interference';
  shortTag: string;
  labelAr: string;
  labelEn: string;
  phaseWindowLabel: string;
  strokeColor: string;
  baseAngleDeg: number;
  loopShape: 'figure8' | 'wide_lobe' | 'narrow_figure8' | 'flat_line' | 'broad_arc';
  reach: number;
  geometryClueAr: string;
  geometryClueEn: string;
  interpretationVsBaseAr: string;
  interpretationVsBaseEn: string;
  recommendedStepIndex: number;
}

export const ET_DEFECT_TRAINING_SIGNATURES: readonly EtDefectTrainingSignature[] = [
  {
    id: 'pitting',
    category: 'defect',
    shortTag: 'PIT 128°',
    labelAr: 'تآكل نقري (Pitting Corrosion)',
    labelEn: 'Pitting Corrosion (OD Pit)',
    phaseWindowLabel: '122° – 138°',
    strokeColor: '#fb7185',
    baseAngleDeg: 128,
    loopShape: 'figure8',
    reach: 72,
    geometryClueAr: 'حلقة رقم 8 مميزة وممدودة بزاوية متأخرة (الربع الثاني أعلى اليسار)',
    geometryClueEn: 'Sharp figure-8 loop tilted upward-left at ~128° lag',
    interpretationVsBaseAr:
      'يميزه تأخر الطور الحاد عن سطح الرفع الأفقي (180°)؛ كلما زاد عمق النقر الخارجي اقتربت الزاوية نحو 135° مع اتساع الفصين.',
    interpretationVsBaseEn:
      'Clearly rises vertically away from 180° Lift-Off; deeper OD pits rotate slightly further left (~125°–138°) with high Vpp.',
    recommendedStepIndex: 2,
  },
  {
    id: 'intergranular_corrosion',
    category: 'defect',
    shortTag: 'IGC 111°',
    labelAr: 'التآكل بين الحبيبات (Intergranular Corrosion - IGC)',
    labelEn: 'Intergranular Corrosion (IGC)',
    phaseWindowLabel: '104° – 118°',
    strokeColor: '#c084fc',
    baseAngleDeg: 111,
    loopShape: 'wide_lobe',
    reach: 62,
    geometryClueAr: 'فص عريض متكتل وغير حاد بسبب تشتت التيار عبر حدود الحبيبات المتآكلة',
    geometryClueEn: 'Wide, rounded lobe caused by distributed grain-boundary degradation',
    interpretationVsBaseAr:
      'على عكس تداخل المعدن الأساسي (الأفقي أو المرتد للأسفل)، يُنتج IGC حلقة عريضة مرفوعة بزاوية 105°–118° وسعة متوسطة، ولا يختفي مع Mix الترددين.',
    interpretationVsBaseEn:
      'Unlike flat base-metal interference, IGC produces a wide, multi-lobe excursion at 105°–118° that persists even after f1/f2 mixing.',
    recommendedStepIndex: 2,
  },
  {
    id: 'fatigue_scc_crack',
    category: 'defect',
    shortTag: 'CRACK 52°',
    labelAr: 'شرخ إجهادي / طولي (Fatigue / SCC Crack)',
    labelEn: 'ID Fatigue / Axial SCC Crack',
    phaseWindowLabel: '42° – 88°',
    strokeColor: '#fbbf24',
    baseAngleDeg: 52,
    loopShape: 'narrow_figure8',
    reach: 76,
    geometryClueAr: 'انحراف ضيق وحاد السهم شبه عمودي يبرز بوضوح فوق خط الأساس',
    geometryClueEn: 'Narrow, razor-sharp upright spike orthogonal to Lift-Off',
    interpretationVsBaseAr:
      'أعلى نسبة إشارة عمودية إلى أفقية! زاويته المبكرة (~42°–88°) وشكل الإبرة الضيق يفصلانه فوراً عن التذبذب الحركي للمجس أو تغير التوصيلية.',
    interpretationVsBaseEn:
      'Highest vertical-to-horizontal projection: tight phase (~42°–88°) and sharp spike immediately separate it from probe wobble.',
    recommendedStepIndex: 3,
  },
  {
    id: 'base_lift_off',
    category: 'interference',
    shortTag: 'LIFT-OFF 180°',
    labelAr: 'تداخل أساسي: رفع المجس والطلاء (Lift-Off / Wobble)',
    labelEn: 'Base Interference: Lift-Off / Probe Wobble',
    phaseWindowLabel: '175° – 185°',
    strokeColor: '#38bdf8',
    baseAngleDeg: 180,
    loopShape: 'flat_line',
    reach: 68,
    geometryClueAr: 'خط أفقي مسطح تماماً على محور R دون أي مركبة عمودية X_L',
    geometryClueEn: 'Purely horizontal excursion along R axis (ΔX_L ≈ 0)',
    interpretationVsBaseAr:
      'هذا ليس عيباً في المعدن! بمجرد تدوير الشاشة أفقياً (HORIZ ALIGN)، تتحرك سماكة الطلاء أو اهتزاز المجس أفقياً فقط دون تفعيل بوابة الإنذار العمودية.',
    interpretationVsBaseEn:
      'Not a material flaw! Once horizontally phase-aligned, paint steps and probe wobble travel purely horizontally without tripping vertical defect gates.',
    recommendedStepIndex: 0,
  },
  {
    id: 'base_baffle_perm',
    category: 'interference',
    shortTag: 'BASE/PERM 160°',
    labelAr: 'تداخل أساسي: صفيحة التثبيت / تغير النفاذية (Permeability)',
    labelEn: 'Base Interference: Support Baffle / Permeability Drift',
    phaseWindowLabel: '152° – 168°',
    strokeColor: '#94a3b8',
    baseAngleDeg: 160,
    loopShape: 'broad_arc',
    reach: 70,
    geometryClueAr: 'قوس عريض منخفض الزاوية ناتج عن تغير نفاذية الحديد أو لوح الدعم',
    geometryClueEn: 'Broad low-phase inductive drift from steel baffle or μr variation',
    interpretationVsBaseAr:
      'إشارة ضخمة قد تخفي النقرات والتآكل تحتها؛ الحل الهندسي هو تفعيل المزج الترددي (MIX f1/f2) لطرح هذا التداخل وكشف العيوب الحقيقية المخفية.',
    interpretationVsBaseEn:
      'Large structural/permeability noise that masks real fretting; engage Dual-Freq Mix (f1/f2) to subtract it while leaving defects upright.',
    recommendedStepIndex: 1,
  },
];

export interface EtDefectInterpretationStep {
  stepIndex: number;
  titleAr: string;
  titleEn: string;
  focusSignatureId: EtDefectTrainingSignatureId;
  actionCueAr: string;
  actionCueEn: string;
  compareDefectVsBaseAr: string;
  compareDefectVsBaseEn: string;
}

export const ET_DEFECT_INTERPRETATION_STEPS: readonly EtDefectInterpretationStep[] = [
  {
    stepIndex: 0,
    titleAr: 'الخطوة 1: عزل تداخل الرفع والطلاء (Lift-Off 180°)',
    titleEn: 'Step 1: Isolate Base Lift-Off & Wobble (180° Horizontal)',
    focusSignatureId: 'base_lift_off',
    actionCueAr: 'دوّر زاوية الطور حتى ينطبق خط LIFT-OFF الأزرق تماماً على المحور الأفقي R.',
    actionCueEn: 'Rotate phase until the blue LIFT-OFF trajectory lies purely flat along horizontal R.',
    compareDefectVsBaseAr:
      'تداخل الرفع يتحرك أفقياً فقط (ΔY ≈ 0)، بينما الشروخ والنقرات تمتلك مركبة رأسية صاعدة واضحة.',
    compareDefectVsBaseEn:
      'Lift-off/wobble moves horizontally (ΔY ≈ 0), whereas real cracks and corrosion jump vertically upward.',
  },
  {
    stepIndex: 1,
    titleAr: 'الخطوة 2: كشف تداخل صفيحة الدعم والنفاذية (160°)',
    titleEn: 'Step 2: Cancel Support Baffle & Permeability Interference',
    focusSignatureId: 'base_baffle_perm',
    actionCueAr: 'لاحظ القوس الرمادي العريض عند ~160° وفعّل زر MIX f₁/f₂ لإلغائه.',
    actionCueEn: 'Observe the wide gray inductive arc at ~160° and toggle MIX f₁/f₂ to cancel it.',
    compareDefectVsBaseAr:
      'صفيحة التثبيت وتفاوت النفاذية المغناطيسية يميلان قرب الأفقي (~160°)، بينما التآكل تحت اللوح يرتفع نحو 110°–125° بعد المزج.',
    compareDefectVsBaseEn:
      'Steel baffle/permeability drifts stay low (~160°); hidden fretting under the baffle remains vertical at ~110°–125° after mixing.',
  },
  {
    stepIndex: 2,
    titleAr: 'الخطوة 3: قراءة طور النقر (Pitting) والتآكل بين الحبيبات (IGC)',
    titleEn: 'Step 3: Read Pitting (128°) vs Intergranular Corrosion (111°)',
    focusSignatureId: 'pitting',
    actionCueAr: 'قارن الزاوية وشكل الفص: نقر OD (أحمر ضيق 128°) مقابل IGC (بنفسجي عريض 111°).',
    actionCueEn: 'Compare phase & lobe width: Pitting (rose tight figure-8 ~128°) vs IGC (violet broad lobe ~111°).',
    compareDefectVsBaseAr:
      'كل من Pitting وIGC يتمركزان في الربع العلوي الأيسر (105°–138°)، ما يفصلهما جذرياً عن خط تداخل المعدن الأساسي (160°–180°).',
    compareDefectVsBaseEn:
      'Both Pitting and IGC sit firmly in the upper-left quadrant (105°–138°), cleanly separated from base-metal interference (160°–180°).',
  },
  {
    stepIndex: 3,
    titleAr: 'الخطوة 4: تمييز الشرخ الحاد (Crack) وإصدار القرار',
    titleEn: 'Step 4: Confirm Tight Crack Spike & Issue Code Disposition',
    focusSignatureId: 'fatigue_scc_crack',
    actionCueAr: 'الشروخ (ذهبي 42°–88°) تصنع إشارة إبرية ضيقة وحادة تتجاوز عتبة الإنذار العمودية.',
    actionCueEn: 'Cracks (amber 42°–88°) form tight, narrow spikes piercing the vertical alarm gate.',
    compareDefectVsBaseAr:
      'الشكل الإبري الحاد للشرخ في الربع العلوي الأيمن يثبت وجود انقطاع مستمر في التيار الدوامي ويوجب السد/الرفض الفوري.',
    compareDefectVsBaseEn:
      'A narrow, upright figure-8 spike confirms a tight crack interruption—mandating immediate Plug/Reject.',
  },
];

export function buildDefectOverlayPoints(
  sig: EtDefectTrainingSignature,
  phaseRotationDeg: number
): string {
  const pts: string[] = [];
  const steps = 24;
  const baseRad = (sig.baseAngleDeg * Math.PI) / 180;
  const rotRad = (phaseRotationDeg * Math.PI) / 180;

  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * 2 - 1; // -1 .. +1
    let u = 0;
    let v = 0;

    if (sig.loopShape === 'flat_line') {
      u = (t + 1) * 0.5 * sig.reach;
      v = Math.sin(t * Math.PI) * 3.5;
    } else if (sig.loopShape === 'wide_lobe') {
      const ang = ((i / steps) * Math.PI * 2);
      const env = (1 - Math.cos(ang)) * 0.5;
      u = env * sig.reach;
      v = Math.sin(ang) * sig.reach * 0.34;
    } else if (sig.loopShape === 'broad_arc') {
      const ang = ((i / steps) * Math.PI * 2);
      const env = (1 - Math.cos(ang)) * 0.5;
      u = env * sig.reach;
      v = Math.sin(ang) * sig.reach * 0.22;
    } else {
      // figure8 or narrow_figure8
      const lobeSpread = sig.loopShape === 'narrow_figure8' ? 0.14 : 0.28;
      u = Math.sin(t * Math.PI) * sig.reach;
      v = Math.sin(t * Math.PI * 2) * sig.reach * lobeSpread;
    }

    // Orient along baseAngleDeg, then apply user phaseRotationDeg
    const rawX = u * Math.cos(baseRad) - v * Math.sin(baseRad);
    const rawY = u * Math.sin(baseRad) + v * Math.cos(baseRad);

    const rotX = rawX * Math.cos(rotRad) - rawY * Math.sin(rotRad);
    const rotY = rawX * Math.sin(rotRad) + rawY * Math.cos(rotRad);

    const sx = 120 + Math.max(-96, Math.min(96, rotX));
    const sy = 110 - Math.max(-92, Math.min(92, rotY));
    pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
  }

  return pts.join(' ');
}

/* ============================================================================
 * COMPLETE EDDY CURRENT CALIBRATION ENGINE (ASME Sec V Art. 8 · ASTM E309/E1004)
 * ============================================================================ */

export type EtCalStandardId = 'asme_tubing_sb163' | 'surface_edm_iacs';

export type EtCalZoneType =
  | 'zero_ref'
  | 'hole_100_tw'
  | 'fbh_80_od'
  | 'fbh_60_od'
  | 'fbh_40_od'
  | 'groove_20_id'
  | 'tsp_ring'
  | 'liftoff_shim'
  | 'edm_notch_02'
  | 'edm_notch_05'
  | 'edm_notch_10'
  | 'iacs_coupon';

export interface EtCalibrationTargetZone {
  id: string;
  standardId: EtCalStandardId;
  zoneType: EtCalZoneType;
  positionMm: number;
  widthMm: number;
  wallLossPct: number;
  depthMm: number;
  side: 'REF' | 'TW' | 'OD' | 'ID' | 'TSP' | 'SHIM' | 'SURFACE' | 'IACS';
  rawAngleDeg: number;
  baseVolt: number;
  labelAr: string;
  labelEn: string;
  specDetailAr: string;
  specDetailEn: string;
}

export const ET_ASME_TUBING_CAL_ZONES: readonly EtCalibrationTargetZone[] = [
  {
    id: 'cal_zero_ref',
    standardId: 'asme_tubing_sb163',
    zoneType: 'zero_ref',
    positionMm: 85,
    widthMm: 50,
    wallLossPct: 0,
    depthMm: 0,
    side: 'REF',
    rawAngleDeg: 0,
    baseVolt: 0.1,
    labelAr: 'منطقة مرجعية سليمة (Zero Null)',
    labelEn: 'Flaw-Free Null Reference Zone',
    specDetailAr: 'المعدن الأساسي الخالي من العيوب — تُضغط هنا نقطة التصفير NULL (0,0)',
    specDetailEn: 'Clean parent tube wall — press NULL / Balance here to zero X=0, Y=0',
  },
  {
    id: 'cal_100_tw',
    standardId: 'asme_tubing_sb163',
    zoneType: 'hole_100_tw',
    positionMm: 220,
    widthMm: 28,
    wallLossPct: 100,
    depthMm: 1.65,
    side: 'TW',
    rawAngleDeg: 22,
    baseVolt: 6.4,
    labelAr: 'ثقب معايرة نافذ 100% TW (Ø1.32 mm)',
    labelEn: '100% Through-Wall Drilled Hole (Ø1.32 mm)',
    specDetailAr: 'ASME Sec V Art. 8: يُدوَّر الطور ليقرأ 40° وتُضبط السعة على 8.0 Vpp (80% FSH)',
    specDetailEn: 'ASME Sec V Art. 8: Rotate phase to 40° and scale gain to 8.0 Vpp (80% FSH)',
  },
  {
    id: 'cal_80_od',
    standardId: 'asme_tubing_sb163',
    zoneType: 'fbh_80_od',
    positionMm: 360,
    widthMm: 30,
    wallLossPct: 80,
    depthMm: 1.32,
    side: 'OD',
    rawAngleDeg: 62,
    baseVolt: 5.1,
    labelAr: 'ثقب مسطح القاع 80% OD FBH',
    labelEn: '80% OD Flat-Bottom Hole (FBH)',
    specDetailAr: 'نقطة منحنى المعايرة 80% — طور متوقع ~80°',
    specDetailEn: 'Calibration curve 80% point — expected calibrated phase ~80°',
  },
  {
    id: 'cal_60_od',
    standardId: 'asme_tubing_sb163',
    zoneType: 'fbh_60_od',
    positionMm: 495,
    widthMm: 32,
    wallLossPct: 60,
    depthMm: 0.99,
    side: 'OD',
    rawAngleDeg: 85,
    baseVolt: 4.1,
    labelAr: 'ثقب مسطح القاع 60% OD FBH',
    labelEn: '60% OD Flat-Bottom Hole (FBH)',
    specDetailAr: 'نقطة منحنى المعايرة 60% — طور متوقع ~103°',
    specDetailEn: 'Calibration curve 60% point — expected calibrated phase ~103°',
  },
  {
    id: 'cal_40_od',
    standardId: 'asme_tubing_sb163',
    zoneType: 'fbh_40_od',
    positionMm: 625,
    widthMm: 34,
    wallLossPct: 40,
    depthMm: 0.66,
    side: 'OD',
    rawAngleDeg: 106,
    baseVolt: 2.9,
    labelAr: 'تآكل خارجي 40% OD (حد السد TEMA)',
    labelEn: '40% OD Calibration Holes (TEMA Plug Limit)',
    specDetailAr: 'نقطة 40% الحرجة — طور متوقع ~124° وعندها يتخذ قرار السد',
    specDetailEn: 'Critical 40% limit point — calibrated phase ~124° triggers plugging limit',
  },
  {
    id: 'cal_20_id',
    standardId: 'asme_tubing_sb163',
    zoneType: 'groove_20_id',
    positionMm: 755,
    widthMm: 32,
    wallLossPct: 20,
    depthMm: 0.33,
    side: 'ID',
    rawAngleDeg: 12,
    baseVolt: 2.3,
    labelAr: 'أخدود داخلي 20% ID 360° Groove',
    labelEn: '20% ID 360° Calibration Groove',
    specDetailAr: 'نقطة السطح الداخلي ID — طور مبكر ~30° بفارق ~94° عن 40% OD',
    specDetailEn: 'ID wall point — early phase ~30° yielding >90° separation from OD',
  },
  {
    id: 'cal_tsp_ring',
    standardId: 'asme_tubing_sb163',
    zoneType: 'tsp_ring',
    positionMm: 900,
    widthMm: 52,
    wallLossPct: 35,
    depthMm: 0.58,
    side: 'TSP',
    rawAngleDeg: 142,
    baseVolt: 7.2,
    labelAr: 'حلقة لوح الدعم الفولاذي TSP Ring',
    labelEn: 'Carbon Steel Support Plate (TSP) Ring',
    specDetailAr: 'تُعاير هنا قناة المزج f1/f2 لطرح إشارة الدعم الحديدي بنسبة ≥80%',
    specDetailEn: 'Calibrate f1/f2 Dual-Freq Mix channel here to cancel ≥80% baffle signal',
  },
];

export const ET_SURFACE_EDM_CAL_ZONES: readonly EtCalibrationTargetZone[] = [
  {
    id: 'surf_zero_ref',
    standardId: 'surface_edm_iacs',
    zoneType: 'zero_ref',
    positionMm: 95,
    widthMm: 50,
    wallLossPct: 0,
    depthMm: 0,
    side: 'REF',
    rawAngleDeg: 0,
    baseVolt: 0.1,
    labelAr: 'سطح المعدن المرجعي السليم (Zero Balance)',
    labelEn: 'Clean Reference Coupon (Zero Balance)',
    specDetailAr: 'ضع المجس على المعدن النظيف واضغط NULL لضبط نقطة الصفر (0,0)',
    specDetailEn: 'Seat probe flat on clean metal and press NULL to center flying dot',
  },
  {
    id: 'surf_liftoff_shim',
    standardId: 'surface_edm_iacs',
    zoneType: 'liftoff_shim',
    positionMm: 245,
    widthMm: 46,
    wallLossPct: 0,
    depthMm: 0,
    side: 'SHIM',
    rawAngleDeg: 162,
    baseVolt: 4.2,
    labelAr: 'شريحة عزل غير موصلة (Lift-Off Shim 0.5mm)',
    labelEn: 'Non-Conductive PTFE Lift-Off Shim (0.5 mm)',
    specDetailAr: 'دوّر زاوية الطور حتى يتحرك متجه Lift-Off أفقياً تماماً (180° ± 4°)',
    specDetailEn: 'Rotate phase until Lift-Off excursion lies flat horizontal (180° ± 4°)',
  },
  {
    id: 'surf_edm_02',
    standardId: 'surface_edm_iacs',
    zoneType: 'edm_notch_02',
    positionMm: 420,
    widthMm: 28,
    wallLossPct: 20,
    depthMm: 0.2,
    side: 'SURFACE',
    rawAngleDeg: 74,
    baseVolt: 2.6,
    labelAr: 'شق معايرة شراري دقيق 0.2 mm EDM Notch',
    labelEn: '0.2 mm (0.008") Fine EDM Surface Notch',
    specDetailAr: 'عتبة الكشف الدنيا لهياكل الطيران واللحامات الحرجة (~92° عمودي)',
    specDetailEn: 'Minimum detection threshold notch (~92° upright above Lift-Off)',
  },
  {
    id: 'surf_edm_05',
    standardId: 'surface_edm_iacs',
    zoneType: 'edm_notch_05',
    positionMm: 585,
    widthMm: 30,
    wallLossPct: 50,
    depthMm: 0.5,
    side: 'SURFACE',
    rawAngleDeg: 72,
    baseVolt: 4.5,
    labelAr: 'شق معايرة قياسي 0.5 mm EDM Notch',
    labelEn: '0.5 mm (0.020") Standard EDM Surface Notch',
    specDetailAr: 'نقطة فحص التدرج الخطي للارتفاع العمودي (ΔY ~ 50% FSH)',
    specDetailEn: 'Mid-scale linearity check point (~50% FSH vertical excursion)',
  },
  {
    id: 'surf_edm_10',
    standardId: 'surface_edm_iacs',
    zoneType: 'edm_notch_10',
    positionMm: 745,
    widthMm: 32,
    wallLossPct: 100,
    depthMm: 1.0,
    side: 'SURFACE',
    rawAngleDeg: 70,
    baseVolt: 6.4,
    labelAr: 'شق معايرة مرجعي 1.0 mm EDM Notch (80% FSH)',
    labelEn: '1.0 mm (0.040") Primary EDM Notch (80% FSH Target)',
    specDetailAr: 'اضبط الكسب Gain dB ليصل الشق العمودي إلى ~8.0 Vpp (80% FSH)',
    specDetailEn: 'Adjust Gain dB so vertical crack peak reaches ~8.0 Vpp (80% FSH)',
  },
  {
    id: 'surf_iacs_coupon',
    standardId: 'surface_edm_iacs',
    zoneType: 'iacs_coupon',
    positionMm: 905,
    widthMm: 48,
    wallLossPct: 0,
    depthMm: 0,
    side: 'IACS',
    rawAngleDeg: 132,
    baseVolt: 3.8,
    labelAr: 'شاهد موصلية قياسي (%IACS ASTM E1004)',
    labelEn: 'Certified %IACS Conductivity Block (ASTM E1004)',
    specDetailAr: 'التحقق من انزياح الموصلية الكهربائية للسبيكة ±0.5% IACS',
    specDetailEn: 'Verify electrical conductivity locus within ±0.5% IACS tolerance',
  },
];

export interface EtCalibrationInputs {
  standardId: EtCalStandardId;
  alloyId: EtAlloyId;
  frequencyKhz: number;
  mixFrequencyKhz: number;
  gainDb: number;
  phaseRotationDeg: number;
  shimThicknessMm: number;
  probePositionMm: number;
  nullCapturedX: number;
  nullCapturedY: number;
  nullApplied: boolean;
  mixEnabled: boolean;
  mixAngleOffsetDeg: number;
  recordedCurveZones: readonly string[];
}

export interface EtCalibrationStepStatus {
  id: 'step_freq' | 'step_null' | 'step_liftoff' | 'step_phase' | 'step_gain' | 'step_curve_mix';
  stepNumber: number;
  passed: boolean;
  titleAr: string;
  titleEn: string;
  targetSpecAr: string;
  targetSpecEn: string;
  currentReadoutAr: string;
  currentReadoutEn: string;
}

export interface EtCalibrationCurvePoint {
  zoneId: string;
  label: string;
  wallLossPct: number;
  depthMm: number;
  phaseDeg: number;
  vpp: number;
  recorded: boolean;
}

export interface EtCalibrationOutput {
  alloy: EtAlloySpec;
  recommendedF90Khz: number;
  skinDepthMm: number;
  effective3DeltaMm: number;
  activeZone: EtCalibrationTargetZone | null;
  rawX: number;
  rawY: number;
  cursorX: number;
  cursorY: number;
  lissajousLoop: EtImpedancePoint[];
  displayedPhaseDeg: number;
  vpp: number;
  fshPct: number;
  liftOffHorizontalAngleDeg: number;
  liftOffErrorDeg: number;
  hole100PhaseDeg: number;
  primaryGainVpp: number;
  tspSuppressionPct: number;
  steps: EtCalibrationStepStatus[];
  passedCount: number;
  readinessPct: number;
  isFullyCalibrated: boolean;
  calCurvePoints: EtCalibrationCurvePoint[];
}

export function computeRecommendedF90Khz(
  resistivityMicroOhmCm: number,
  wallThicknessMm: number
): number {
  // ASME tubing heuristic f90 ≈ 3 * rho(uOhm*cm) / t(mm)^2 (in kHz)
  const raw = (3 * resistivityMicroOhmCm) / Math.max(0.4, wallThicknessMm * wallThicknessMm);
  return Math.round(Math.max(5, Math.min(600, raw)));
}

function sampleCalZoneVector(
  posMm: number,
  zones: readonly EtCalibrationTargetZone[],
  inputs: EtCalibrationInputs,
  alloy: EtAlloySpec,
  skinDepthMm: number
): { rawX: number; rawY: number; nearest: EtCalibrationTargetZone | null; suppressionPct: number } {
  let rawX = 0;
  let rawY = 0;
  let nearest: EtCalibrationTargetZone | null = null;
  let minDist = 9999;
  let suppressionPct = 0;

  const gainScale = Math.pow(10, (inputs.gainDb - 36) / 20);
  const shimLiftVec = -inputs.shimThicknessMm * 22;

  for (const z of zones) {
    const d = posMm - z.positionMm;
    const absD = Math.abs(d);
    if (absD < minDist) {
      minDist = absD;
      nearest = z;
    }
    const sigma = z.widthMm * 0.45;
    if (absD > z.widthMm * 2.2) continue;

    // Include baseline alloy conductivity impedance bias prior to nulling
    const depthPen =
      z.side === 'OD'
        ? Math.min(1.1, Math.max(0.32, (3 * skinDepthMm) / Math.max(0.8, alloy.typicalWallMm)))
        : 1.0;

    let amp = z.baseVolt * depthPen * gainScale;
    const rad = (z.rawAngleDeg * Math.PI) / 180;

    if (z.zoneType === 'tsp_ring' && inputs.mixEnabled) {
      const freqSpread = Math.abs(inputs.frequencyKhz - inputs.mixFrequencyKhz) / Math.max(20, inputs.frequencyKhz);
      const angleAlign = Math.max(0.25, 1 - Math.abs(inputs.mixAngleOffsetDeg) / 35);
      suppressionPct = Math.round(Math.min(96, (68 + freqSpread * 28) * angleAlign));
      amp *= 1 - suppressionPct / 100;
    }

    if (z.zoneType === 'zero_ref') {
      continue;
    }

    if (z.zoneType === 'liftoff_shim' || z.zoneType === 'iacs_coupon') {
      const env = Math.exp(-(d * d) / (2 * sigma * sigma));
      rawX += env * amp * 11 * Math.cos(rad);
      rawY += env * amp * 11 * Math.sin(rad);
    } else {
      // Classic bipolar figure-8 differential calibration response
      const env = -(d / sigma) * Math.exp(-(d * d) / (2 * sigma * sigma)) * 1.65;
      rawX += env * amp * 11 * Math.cos(rad);
      rawY += env * amp * 11 * Math.sin(rad);
    }
  }

  // Constant coil impedance offset from metal & lift-off before electronic NULL
  const baseCoilOffsetX = 18 + (alloy.conductivityIacs * 0.45) + shimLiftVec;
  const baseCoilOffsetY = 14 + (alloy.ferromagnetic ? 18 : 4);

  return {
    rawX: rawX + baseCoilOffsetX,
    rawY: rawY + baseCoilOffsetY,
    nearest: minDist <= 55 ? nearest : null,
    suppressionPct,
  };
}

export function evaluateEtCalibrationState(inputs: EtCalibrationInputs): EtCalibrationOutput {
  const alloy = getAlloyById(inputs.alloyId);
  const zones =
    inputs.standardId === 'asme_tubing_sb163' ? ET_ASME_TUBING_CAL_ZONES : ET_SURFACE_EDM_CAL_ZONES;

  const recommendedF90Khz =
    inputs.standardId === 'asme_tubing_sb163'
      ? computeRecommendedF90Khz(alloy.resistivityMicroOhmCm, alloy.typicalWallMm)
      : alloy.id === 'al_7075_t6'
      ? 240
      : 200;

  const skinDepthMm = computeSkinDepthMm(
    alloy.resistivityMicroOhmCm,
    inputs.frequencyKhz,
    alloy.relativePermeability
  );
  const effective3DeltaMm = Number((skinDepthMm * 3).toFixed(3));

  const centerSample = sampleCalZoneVector(inputs.probePositionMm, zones, inputs, alloy, skinDepthMm);

  const nulledX = inputs.nullApplied
    ? centerSample.rawX - inputs.nullCapturedX
    : centerSample.rawX;
  const nulledY = inputs.nullApplied
    ? centerSample.rawY - inputs.nullCapturedY
    : centerSample.rawY;

  const rotCenter = rotatePoint(nulledX, nulledY, inputs.phaseRotationDeg);
  const cursorX = Number(Math.max(-96, Math.min(96, rotCenter.x)).toFixed(1));
  const cursorY = Number(Math.max(-96, Math.min(96, rotCenter.y)).toFixed(1));

  // Lissajous sweep around probePositionMm
  const lissajousLoop: EtImpedancePoint[] = [];
  for (let off = -42; off <= 42; off += 4) {
    const p = Math.max(0, Math.min(1000, inputs.probePositionMm + off));
    const s = sampleCalZoneVector(p, zones, inputs, alloy, skinDepthMm);
    const nx = inputs.nullApplied ? s.rawX - inputs.nullCapturedX : s.rawX;
    const ny = inputs.nullApplied ? s.rawY - inputs.nullCapturedY : s.rawY;
    const rp = rotatePoint(nx, ny, inputs.phaseRotationDeg);
    lissajousLoop.push({
      x: Number(Math.max(-95, Math.min(95, rp.x)).toFixed(1)),
      y: Number(Math.max(-95, Math.min(95, rp.y)).toFixed(1)),
    });
  }

  const peakMag = lissajousLoop.reduce((m, pt) => Math.max(m, Math.hypot(pt.x, pt.y)), Math.hypot(rotCenter.x, rotCenter.y));
  const peakVert = lissajousLoop.reduce((m, pt) => Math.max(m, Math.abs(pt.y)), Math.abs(rotCenter.y));
  const vpp = Number(Math.min(12.0, peakMag / 10).toFixed(2));
  const fshPct = Math.min(100, Math.round((peakVert / 80) * 100));
  const displayedPhaseDeg = Math.round(((Math.atan2(cursorY, cursorX) * 180) / Math.PI + 360) % 360);

  // Target verification metrics independent of cursor location
  const liftOffRawDeg = inputs.standardId === 'asme_tubing_sb163' ? 164 : 162;
  const liftOffHorizontalAngleDeg = Math.round(((liftOffRawDeg + inputs.phaseRotationDeg) % 360 + 360) % 360);
  const liftOffErr0 = Math.min(liftOffHorizontalAngleDeg, 360 - liftOffHorizontalAngleDeg);
  const liftOffErr180 = Math.abs(liftOffHorizontalAngleDeg - 180);
  const liftOffErrorDeg = Math.min(liftOffErr0, liftOffErr180);

  const primaryZone = zones.find(
    (z) => z.zoneType === (inputs.standardId === 'asme_tubing_sb163' ? 'hole_100_tw' : 'edm_notch_10')
  )!;
  const hole100PhaseDeg = Math.round(((primaryZone.rawAngleDeg + inputs.phaseRotationDeg) % 360 + 360) % 360);
  const gainScale = Math.pow(10, (inputs.gainDb - 36) / 20);
  const primaryGainVpp = Number((primaryZone.baseVolt * gainScale).toFixed(2));

  // TSP check
  const tspFreqSpread = Math.abs(inputs.frequencyKhz - inputs.mixFrequencyKhz) / Math.max(20, inputs.frequencyKhz);
  const tspSuppressionPct = inputs.mixEnabled
    ? Math.round(Math.min(96, (72 + tspFreqSpread * 24) * Math.max(0.3, 1 - Math.abs(inputs.mixAngleOffsetDeg) / 35)))
    : 0;

  // Step-by-Step Pass/Fail checks
  const freqLower = Math.max(10, recommendedF90Khz * 0.55);
  const freqUpper = recommendedF90Khz * 1.65;
  const stepFreqPass = inputs.frequencyKhz >= freqLower && inputs.frequencyKhz <= freqUpper;

  const zeroRefSample = sampleCalZoneVector(zones[0].positionMm, zones, inputs, alloy, skinDepthMm);
  const zeroResX = inputs.nullApplied ? Math.abs(zeroRefSample.rawX - inputs.nullCapturedX) : 99;
  const zeroResY = inputs.nullApplied ? Math.abs(zeroRefSample.rawY - inputs.nullCapturedY) : 99;
  const stepNullPass = inputs.nullApplied && zeroResX <= 4.5 && zeroResY <= 4.5;

  const stepLiftoffPass = liftOffErrorDeg <= 8;
  const stepPhasePass =
    inputs.standardId === 'asme_tubing_sb163'
      ? Math.abs(hole100PhaseDeg - 40) <= 6
      : Math.abs(hole100PhaseDeg - 90) <= 8;

  const stepGainPass = primaryGainVpp >= 7.0 && primaryGainVpp <= 9.0;

  const recordedCount = inputs.recordedCurveZones.length;
  const stepCurveMixPass =
    inputs.standardId === 'asme_tubing_sb163'
      ? inputs.mixEnabled && tspSuppressionPct >= 75 && recordedCount >= 3
      : recordedCount >= 3;

  const steps: EtCalibrationStepStatus[] = [
    {
      id: 'step_freq',
      stepNumber: 1,
      passed: stepFreqPass,
      titleAr: '1. ضبط التردد الأساسي f وعمق الاختراق 3δ',
      titleEn: '1. Set Operating Frequency f & 3δ Depth',
      targetSpecAr: `اضبط f ضمن [${Math.round(freqLower)}–${Math.round(freqUpper)} kHz] (الموصى: ${recommendedF90Khz} kHz)`,
      targetSpecEn: `Set f within ${Math.round(freqLower)}–${Math.round(freqUpper)} kHz (f90 ≈ ${recommendedF90Khz} kHz)`,
      currentReadoutAr: `f = ${inputs.frequencyKhz} kHz · δ = ${skinDepthMm.toFixed(2)} mm`,
      currentReadoutEn: `f = ${inputs.frequencyKhz} kHz · δ = ${skinDepthMm.toFixed(2)} mm`,
    },
    {
      id: 'step_null',
      stepNumber: 2,
      passed: stepNullPass,
      titleAr: '2. التصفير الإلكتروني (Null Balance) بالمنطقة السليمة',
      titleEn: '2. Electronic Null / Balance on Clean Reference',
      targetSpecAr: 'قف عند المنطقة المرجعية واضغط NULL (انحراف < 4.5 وحدة)',
      targetSpecEn: 'Park on clean reference zone and press NULL (residual < 4.5)',
      currentReadoutAr: stepNullPass ? 'مُصفّر بنجاح (0, 0) ✓' : 'غير مُصفّر — اضغط NULL',
      currentReadoutEn: stepNullPass ? 'Balanced (0, 0) ✓' : 'Unbalanced — Press NULL',
    },
    {
      id: 'step_liftoff',
      stepNumber: 3,
      passed: stepLiftoffPass,
      titleAr: '3. محاذاة رفع المجس أفقياً (Lift-Off 180°/0°)',
      titleEn: '3. Align Lift-Off Vector Horizontally (180°/0°)',
      targetSpecAr: 'أدر الطور لتصبح زاوية الرفع أفقية ضمن ±8° من 180°',
      targetSpecEn: 'Rotate phase until Lift-Off sits within ±8° of 180° horizontal',
      currentReadoutAr: `زاوية الرفع = ${liftOffHorizontalAngleDeg}° (خطأ ${liftOffErrorDeg}°)`,
      currentReadoutEn: `Lift-Off = ${liftOffHorizontalAngleDeg}° (error ${liftOffErrorDeg}°)`,
    },
    {
      id: 'step_phase',
      stepNumber: 4,
      passed: stepPhasePass,
      titleAr:
        inputs.standardId === 'asme_tubing_sb163'
          ? '4. معايرة زاوية الطور على ثقب 100% TW عند 40°'
          : '4. توجيه شرخ 1.0 mm EDM عمودياً عند ~90°',
      titleEn:
        inputs.standardId === 'asme_tubing_sb163'
          ? '4. Set 100% Through-Wall Hole Phase to 40° (ASME)'
          : '4. Orient 1.0 mm EDM Notch Upright (~90°)',
      targetSpecAr:
        inputs.standardId === 'asme_tubing_sb163'
          ? 'اضبط طور ثقب 100% TW بين 34°–46°'
          : 'اضبط طور شق 1.0mm بين 82°–98°',
      targetSpecEn:
        inputs.standardId === 'asme_tubing_sb163'
          ? 'Target 100% TW phase = 40° (±6°)'
          : 'Target 1.0mm EDM phase = 90° (±8°)',
      currentReadoutAr: `طور المرجع = ${hole100PhaseDeg}°`,
      currentReadoutEn: `Reference Phase = ${hole100PhaseDeg}°`,
    },
    {
      id: 'step_gain',
      stepNumber: 5,
      passed: stepGainPass,
      titleAr: '5. معايرة الحساسية والجهد (Gain dB → 8.0 Vpp)',
      titleEn: '5. Calibrate Sensitivity Gain (7.0–9.0 Vpp / 80% FSH)',
      targetSpecAr: 'اضبط Gain dB لتقرأ إشارة المرجع الأساسية 7.0–9.0 Vpp',
      targetSpecEn: 'Adjust Gain dB so primary notch/hole reads 7.0–9.0 Vpp',
      currentReadoutAr: `${primaryGainVpp.toFixed(1)} Vpp (${inputs.gainDb} dB)`,
      currentReadoutEn: `${primaryGainVpp.toFixed(1)} Vpp (${inputs.gainDb} dB)`,
    },
    {
      id: 'step_curve_mix',
      stepNumber: 6,
      passed: stepCurveMixPass,
      titleAr:
        inputs.standardId === 'asme_tubing_sb163'
          ? '6. تفعيل مزج f1/f2 لقمع الدعم وتوثيق 3+ نقاط بالمنحنى'
          : '6. تسجيل 3+ نقاط لإنشاء منحنى المعايرة المعتمد',
      titleEn:
        inputs.standardId === 'asme_tubing_sb163'
          ? '6. Verify f1/f2 Support Mix (≥75%) & Log 3+ Curve Points'
          : '6. Capture 3+ Reference Notches on Calibration Curve',
      targetSpecAr:
        inputs.standardId === 'asme_tubing_sb163'
          ? 'فعّل MIX (قمع ≥75%) وسجّل ≥3 نقاط من البلوك القياسي'
          : 'سجّل ≥3 نقاط معايرة بالمنحنى (0.2 / 0.5 / 1.0 mm)',
      targetSpecEn:
        inputs.standardId === 'asme_tubing_sb163'
          ? 'Enable MIX (≥75% TSP suppression) & capture ≥3 curve points'
          : 'Capture ≥3 EDM notch points on calibration curve',
      currentReadoutAr:
        inputs.standardId === 'asme_tubing_sb163'
          ? `قمع TSP: ${tspSuppressionPct}% · نقاط مسجلة: ${recordedCount}`
          : `نقاط مسجلة: ${recordedCount}`,
      currentReadoutEn:
        inputs.standardId === 'asme_tubing_sb163'
          ? `TSP Mix: ${tspSuppressionPct}% · Logged: ${recordedCount}`
          : `Logged Points: ${recordedCount}`,
    },
  ];

  const passedCount = steps.filter((s) => s.passed).length;
  const readinessPct = Math.round((passedCount / steps.length) * 100);

  // Build Phase-vs-%Wall-Loss Calibration Curve Points
  const calCurvePoints: EtCalibrationCurvePoint[] = zones
    .filter((z) => z.wallLossPct > 0 || z.zoneType === 'edm_notch_02')
    .map((z) => {
      const calPhase = Math.round(((z.rawAngleDeg + inputs.phaseRotationDeg) % 360 + 360) % 360);
      const v = Number((z.baseVolt * gainScale).toFixed(2));
      return {
        zoneId: z.id,
        label: z.side === 'TW' ? '100% TW' : z.side === 'TSP' ? 'TSP' : `${z.wallLossPct}%`,
        wallLossPct: z.wallLossPct,
        depthMm: z.depthMm,
        phaseDeg: calPhase,
        vpp: v,
        recorded: inputs.recordedCurveZones.includes(z.id),
      };
    })
    .sort((a, b) => a.wallLossPct - b.wallLossPct);

  return {
    alloy,
    recommendedF90Khz,
    skinDepthMm,
    effective3DeltaMm,
    activeZone: centerSample.nearest,
    rawX: Number(centerSample.rawX.toFixed(1)),
    rawY: Number(centerSample.rawY.toFixed(1)),
    cursorX,
    cursorY,
    lissajousLoop,
    displayedPhaseDeg,
    vpp,
    fshPct,
    liftOffHorizontalAngleDeg,
    liftOffErrorDeg,
    hole100PhaseDeg,
    primaryGainVpp,
    tspSuppressionPct,
    steps,
    passedCount,
    readinessPct,
    isFullyCalibrated: passedCount === steps.length,
    calCurvePoints,
  };
}


