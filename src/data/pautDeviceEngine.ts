import type { ExtendedWeldFlawId, InspectionCodeId, UltrasonicWaveMode } from './utWeldDefectsCatalog';
import type { WeldGrooveType } from '../utils/pautWeldOverlayRenderer';

export type PautDevicePageId =
  | 'ut_settings'
  | 'probe_part'
  | 'focal_law'
  | 'gates_alarms'
  | 'calibration'
  | 'weld_geometry'
  | 'scan_display';

export type PautRectificationMode = 'full_wave' | 'rf' | 'half_pos' | 'half_neg';
export type PautFocusType = 'true_depth' | 'half_path' | 'projection';
export type PautColorPaletteId = 'omniscan_classic' | 'rainbow' | 'hot_metal' | 'grayscale';

export interface PautDevicePageMeta {
  id: PautDevicePageId;
  fkey: string;
  labelAr: string;
  labelEn: string;
  hwMenuPath: string;
  summaryAr: string;
  summaryEn: string;
}

export const PAUT_DEVICE_PAGES: readonly PautDevicePageMeta[] = [
  {
    id: 'ut_settings',
    fkey: 'F1',
    labelAr: 'إعدادات UT والنبض',
    labelEn: 'UT Settings',
    hwMenuPath: 'UT > General / Pulser / Receiver',
    summaryAr: 'ضبط الكسب dB، جهد النبض (40-115V)، التردد/الفلتر، تقويم الموجة RF/FW، والرفض Reject.',
    summaryEn: 'Adjust Gain dB, Pulser Voltage (40-115V), PRF, Bandpass Filter, Rectification (FW/RF), & Reject.',
  },
  {
    id: 'probe_part',
    fkey: 'F2',
    labelAr: 'المجس والقطعة',
    labelEn: 'Probe & Part',
    hwMenuPath: 'Probe/Part > Transducer / Geometry',
    summaryAr: 'اختيار طقم المجس والويدج، سمك المعدن، سرعة الصوت، معامل التوهين، وإزاحة المرجع X0.',
    summaryEn: 'Select Probe & Wedge kit, Wall Thickness, Material Velocity, Attenuation, & Index Offset X0.',
  },
  {
    id: 'focal_law',
    fkey: 'F3',
    labelAr: 'قوانين التركيز Law',
    labelEn: 'Focal Law',
    hwMenuPath: 'Focal Law > Beam Configuration',
    summaryAr: 'برمجة نوع المسح (S-Scan / E-Scan)، نوع الموجة (S/L)، نطاق الزوايا، الفتحة 16/32/64E، والبؤرة F.',
    summaryEn: 'Configure Sectorial/Linear law, Shear/Long wave, Angle sweep, Active Aperture, & Focus Depth.',
  },
  {
    id: 'gates_alarms',
    fkey: 'F4',
    labelAr: 'البوابات والإنذار',
    labelEn: 'Gates & Alarms',
    hwMenuPath: 'Gate/Alarm > Gate A / Gate B',
    summaryAr: 'تحديد بداية وعرض وعتبة Gate A و Gate B لمراقبة تجاوز الإشارة وإطلاق إنذار العيب تلقائياً.',
    summaryEn: 'Set Gate A & Gate B Start, Width, Threshold %, and Peak/Edge alarm crossing logic.',
  },
  {
    id: 'calibration',
    fkey: 'F5',
    labelAr: 'المعايرة TCG/IIW',
    labelEn: 'Calibration',
    hwMenuPath: 'Wizard > Calibrate (V1 / ACG / TCG / Enc)',
    summaryAr: 'معايرة تأخير الويدج، سرعة المعدن، موازنة الزوايا ACG، منحنى TCG/DAC (3 نقاط)، وعجلة الترميز.',
    summaryEn: 'Run Wedge Delay, Shear Velocity, ACG Angular Equalization, 3-Pt TCG/DAC, & Encoder Cal.',
  },
  {
    id: 'weld_geometry',
    fkey: 'F6',
    labelAr: 'اللحام والتراكب',
    labelEn: 'Weld & Overlay',
    hwMenuPath: 'Part > Weld Groove & Skip Mirror',
    summaryAr: 'تشكيل شطف اللحام (Single-V / Double-V / J-Bevel)، زاوية الشطف، تراكب اللحام وانعكاس 1T/2T.',
    summaryEn: 'Configure Weld Groove profile, Bevel angle, Cap/Root geometry, Weld Overlay, & 1T/2T Skip.',
  },
  {
    id: 'scan_display',
    fkey: 'F7',
    labelAr: 'المسح والعرض',
    labelEn: 'Scan & Display',
    hwMenuPath: 'Display / Scan > Layout / Palette / File',
    summaryAr: 'تبديل تخطيط الشاشات (A+B+C+S / S-ZOOM)، لوحة الألوان، محاور المؤشر Δh/ΔL، وتجميد/حفظ القراءات.',
    summaryEn: 'Switch View Layouts, Color Palettes, Δh/ΔL Calipers, Peak Hold Memory, & Dossier Save.',
  },
];

export type PautParamSlotIndex = 0 | 1 | 2 | 3;

export interface PautPageParamDef {
  slot: PautParamSlotIndex;
  softkey: 'S1' | 'S2' | 'S3' | 'S4';
  paramKey: string;
  labelAr: string;
  labelEn: string;
  softkeyAr: string;
  softkeyEn: string;
  dialHintAr: string;
  dialHintEn: string;
}

export const PAUT_PAGE_PARAM_MAP: Record<PautDevicePageId, readonly PautPageParamDef[]> = {
  ut_settings: [
    {
      slot: 0,
      softkey: 'S1',
      paramKey: 'gain',
      labelAr: 'الكسب الأساسي Gain dB',
      labelEn: 'Receiver Gain (dB)',
      softkeyAr: 'S1: الكسب dB',
      softkeyEn: 'S1: Gain dB',
      dialHintAr: 'أدر البكرة ±0.5/2.0 dB · ENTER: +6dB Scan',
      dialHintEn: 'Dial ±0.5/2.0 dB · ENTER: +6dB Scan',
    },
    {
      slot: 1,
      softkey: 'S2',
      paramKey: 'pulser_v',
      labelAr: 'جهد النابض Pulser V & PRF',
      labelEn: 'Pulser Voltage & PRF',
      softkeyAr: 'S2: جهد النبض',
      softkeyEn: 'S2: Pulser V',
      dialHintAr: 'أدر البكرة لتعديل PRF · ENTER: تبديل 40/80/115V',
      dialHintEn: 'Dial tunes PRF · ENTER cycles 40/80/115V',
    },
    {
      slot: 2,
      softkey: 'S3',
      paramKey: 'rectification',
      labelAr: 'تقويم الموجة RF / FW',
      labelEn: 'Rectification (FW / RF)',
      softkeyAr: 'S3: تقويم RF',
      softkeyEn: 'S3: Rectify',
      dialHintAr: 'أدر البكرة أو ENTER لتبديل FW / RF / +HW / -HW',
      dialHintEn: 'Dial or ENTER switches FW / RF / +HW / -HW',
    },
    {
      slot: 3,
      softkey: 'S4',
      paramKey: 'reject',
      labelAr: 'قص الضجيج Reject %',
      labelEn: 'Signal Reject (%)',
      softkeyAr: 'S4: قص Reject',
      softkeyEn: 'S4: Reject %',
      dialHintAr: 'أدر البكرة ±1%/±4% لقص ضجيج الحبيبات',
      dialHintEn: 'Dial ±1%/±4% suppresses grass floor',
    },
  ],
  probe_part: [
    {
      slot: 0,
      softkey: 'S1',
      paramKey: 'probe_kit',
      labelAr: 'طقم المجس والويدج',
      labelEn: 'Probe & Wedge Kit',
      softkeyAr: 'S1: المجس',
      softkeyEn: 'S1: Probe Kit',
      dialHintAr: 'أدر البكرة أو ENTER لتبديل 5L64 / 10L32 / 2.25L16',
      dialHintEn: 'Dial or ENTER cycles 5L64 / 10L32 / 2.25L16',
    },
    {
      slot: 1,
      softkey: 'S2',
      paramKey: 'thickness',
      labelAr: 'سماكة المعدن T (mm)',
      labelEn: 'Part Thickness T (mm)',
      softkeyAr: 'S2: السماكة T',
      softkeyEn: 'S2: Thick T',
      dialHintAr: 'أدر البكرة لتغيير السماكة 10–45 mm',
      dialHintEn: 'Dial steps wall thickness 10–45 mm',
    },
    {
      slot: 2,
      softkey: 'S3',
      paramKey: 'index_x0',
      labelAr: 'بُعد الويدج Index X0',
      labelEn: 'Wedge Index Offset X0',
      softkeyAr: 'S3: مسافة X0',
      softkeyEn: 'S3: Index X0',
      dialHintAr: 'أدر البكرة لتحريك المجس 18–58 mm عن اللحام',
      dialHintEn: 'Dial slides wedge 18–58 mm from weld CL',
    },
    {
      slot: 3,
      softkey: 'S4',
      paramKey: 'velocity_atten',
      labelAr: 'سرعة الصوت والتوهين',
      labelEn: 'Velocity & Attenuation',
      softkeyAr: 'S4: السرعة V',
      softkeyEn: 'S4: Velocity',
      dialHintAr: 'أدر البكرة لتعديل التوهين · ENTER: تبديل سرعة الفولاذ',
      dialHintEn: 'Dial adjusts dB/mm · ENTER cycles velocity',
    },
  ],
  focal_law: [
    {
      slot: 0,
      softkey: 'S1',
      paramKey: 'law_wave',
      labelAr: 'نوع المسح والموجة S/L',
      labelEn: 'Scan Law & Wave Mode',
      softkeyAr: 'S1: الموجة S/L',
      softkeyEn: 'S1: Law/Wave',
      dialHintAr: 'أدر البكرة لتبديل Shear/Long · ENTER: S-Scan/E-Scan',
      dialHintEn: 'Dial toggles S/L Wave · ENTER toggles S/E-Scan',
    },
    {
      slot: 1,
      softkey: 'S2',
      paramKey: 'angle_cursor',
      labelAr: 'زاوية الشعاع الفعالة (°)',
      labelEn: 'Sector Cursor Angle (°)',
      softkeyAr: 'S2: الزاوية °',
      softkeyEn: 'S2: Angle °',
      dialHintAr: 'أدر البكرة لتحريك شعاع S-Scan بين 40°–70°',
      dialHintEn: 'Dial steers active ray across 40°–70° fan',
    },
    {
      slot: 2,
      softkey: 'S3',
      paramKey: 'aperture',
      labelAr: 'الفتحة النشطة (16–64E)',
      labelEn: 'Active Aperture (16–64E)',
      softkeyAr: 'S3: العناصر E',
      softkeyEn: 'S3: Aperture',
      dialHintAr: 'أدر البكرة لتحريك العنصر الأول · ENTER: تبديل 16/32/64E',
      dialHintEn: 'Dial shifts first element · ENTER cycles 16/32/64E',
    },
    {
      slot: 3,
      softkey: 'S4',
      paramKey: 'focus_depth',
      labelAr: 'عمق البؤرة F (mm)',
      labelEn: 'Focal Depth F (mm)',
      softkeyAr: 'S4: البؤرة F',
      softkeyEn: 'S4: Focus F',
      dialHintAr: 'أدر البكرة لضبط عمق البؤرة · ENTER: تبديل True/Half',
      dialHintEn: 'Dial adjusts focus F · ENTER switches focus type',
    },
  ],
  gates_alarms: [
    {
      slot: 0,
      softkey: 'S1',
      paramKey: 'gate_a_start',
      labelAr: 'بداية بوابة A (mm)',
      labelEn: 'Gate A Start (mm)',
      softkeyAr: 'S1: بداية A',
      softkeyEn: 'S1: A Start',
      dialHintAr: 'أدر البكرة لتحريك بداية Gate A في المسار الصوتي',
      dialHintEn: 'Dial moves Gate A start position (5–50 mm)',
    },
    {
      slot: 1,
      softkey: 'S2',
      paramKey: 'gate_a_width',
      labelAr: 'عرض بوابة A (mm)',
      labelEn: 'Gate A Width (mm)',
      softkeyAr: 'S2: عرض A',
      softkeyEn: 'S2: A Width',
      dialHintAr: 'أدر البكرة لتوسيع أو تضييق Gate A (8–60 mm)',
      dialHintEn: 'Dial adjusts Gate A capture width (8–60 mm)',
    },
    {
      slot: 2,
      softkey: 'S3',
      paramKey: 'gate_a_thresh',
      labelAr: 'عتبة إنذار Gate A (%)',
      labelEn: 'Gate A Threshold (%)',
      softkeyAr: 'S3: عتبة A%',
      softkeyEn: 'S3: A Thresh',
      dialHintAr: 'أدر البكرة لرفع/خفض عتبة الإنذار · ENTER: ضبط 40%',
      dialHintEn: 'Dial adjusts alarm level · ENTER snaps to 40%',
    },
    {
      slot: 3,
      softkey: 'S4',
      paramKey: 'gate_b_thresh',
      labelAr: 'عتبة وبداية Gate B (%)',
      labelEn: 'Gate B Start & Threshold',
      softkeyAr: 'S4: بوابة B',
      softkeyEn: 'S4: Gate B',
      dialHintAr: 'أدر البكرة لضبط عتبة Gate B لمراقبة صدى القاع',
      dialHintEn: 'Dial adjusts Gate B backwall threshold %',
    },
  ],
  calibration: [
    {
      slot: 0,
      softkey: 'S1',
      paramKey: 'cal_wedge',
      labelAr: '1. تأخير الويدج (IIW)',
      labelEn: '1. Wedge Delay (µs)',
      softkeyAr: 'S1: تأخير الويدج',
      softkeyEn: 'S1: Wedge Cal',
      dialHintAr: 'أدر البكرة لضبط µs · ENTER: تنفيذ معايرة الويدج ✓',
      dialHintEn: 'Dial trims µs · ENTER captures Wedge Delay ✓',
    },
    {
      slot: 1,
      softkey: 'S2',
      paramKey: 'cal_vel',
      labelAr: '2. سرعة الصوت V (m/s)',
      labelEn: '2. Sound Velocity (m/s)',
      softkeyAr: 'S2: السرعة V',
      softkeyEn: 'S2: Vel Cal',
      dialHintAr: 'أدر البكرة لتعديل V · ENTER: تأكيد معايرة IIW ✓',
      dialHintEn: 'Dial adjusts V · ENTER verifies IIW R100/R200 ✓',
    },
    {
      slot: 2,
      softkey: 'S3',
      paramKey: 'cal_tcg',
      labelAr: '3. منحنى ACG + 3-Pt TCG',
      labelEn: '3. ACG + 3-Pt TCG',
      softkeyAr: 'S3: معايرة TCG',
      softkeyEn: 'S3: TCG Cal',
      dialHintAr: 'ENTER: تسجيل نقاط TCG الثلاث (1/4T..3/4T) ✓',
      dialHintEn: 'ENTER logs 3-point TCG equalization curve ✓',
    },
    {
      slot: 3,
      softkey: 'S4',
      paramKey: 'cal_encoder',
      labelAr: '4. عجلة الترميز 100mm',
      labelEn: '4. Wheel Encoder 100mm',
      softkeyAr: 'S4: ترميز Enc',
      softkeyEn: 'S4: Enc Cal',
      dialHintAr: 'ENTER: معايرة نبضات الـ Encoder على شوط 100mm ✓',
      dialHintEn: 'ENTER verifies 12.0 tick/mm encoder stroke ✓',
    },
  ],
  weld_geometry: [
    {
      slot: 0,
      softkey: 'S1',
      paramKey: 'specimen_geom',
      labelAr: 'شكل العينة وقطر الأنبوب',
      labelEn: 'Specimen & Pipe OD',
      softkeyAr: 'S1: مسطح/أنبوب',
      softkeyEn: 'S1: Flat/Pipe',
      dialHintAr: 'أدر البكرة لتغيير OD · ENTER: تبديل Flat / Curved',
      dialHintEn: 'Dial cycles OD · ENTER switches Flat / Curved',
    },
    {
      slot: 1,
      softkey: 'S2',
      paramKey: 'groove_type',
      labelAr: 'نوع شطف اللحام Groove',
      labelEn: 'Weld Groove Profile',
      softkeyAr: 'S2: الشطف V/X',
      softkeyEn: 'S2: Groove',
      dialHintAr: 'أدر البكرة أو ENTER لتبديل Single-V / Double-V / J',
      dialHintEn: 'Dial or ENTER cycles Single-V / Double-V / J',
    },
    {
      slot: 2,
      softkey: 'S3',
      paramKey: 'bevel_angle',
      labelAr: 'زاوية الشطف Bevel (°)',
      labelEn: 'Bevel Angle (°)',
      softkeyAr: 'S3: زاوية الشطف',
      softkeyEn: 'S3: Bevel °',
      dialHintAr: 'أدر البكرة أو ENTER لتبديل 25° / 30° / 37.5°',
      dialHintEn: 'Dial or ENTER switches 25° / 30° / 37.5°',
    },
    {
      slot: 3,
      softkey: 'S4',
      paramKey: 'overlays',
      labelAr: 'تراكب اللحام وانعكاس 2T',
      labelEn: 'Weld Overlay & 1T/2T',
      softkeyAr: 'S4: 1T/2T Skip',
      softkeyEn: 'S4: Overlay',
      dialHintAr: 'أدر البكرة لتبديل Skip 2T · ENTER: إظهار/إخفاء اللحام',
      dialHintEn: 'Dial toggles 2T Skip · ENTER toggles Weld Overlay',
    },
  ],
  scan_display: [
    {
      slot: 0,
      softkey: 'S1',
      paramKey: 'layout_mode',
      labelAr: 'تخطيط شاشات العرض',
      labelEn: 'Screen View Layout',
      softkeyAr: 'S1: الشاشات',
      softkeyEn: 'S1: Layout',
      dialHintAr: 'أدر البكرة أو ENTER لتبديل A+B+C+S / A+S+C / S-ZOOM',
      dialHintEn: 'Dial or ENTER cycles A+B+C+S / A+S+C / S-ZOOM',
    },
    {
      slot: 1,
      softkey: 'S2',
      paramKey: 'color_palette',
      labelAr: 'لوحة الألوان Color Map',
      labelEn: 'Thermal Color Palette',
      softkeyAr: 'S2: الألوان',
      softkeyEn: 'S2: Palette',
      dialHintAr: 'أدر البكرة أو ENTER لتبديل Classic / Rainbow / Hot / Gray',
      dialHintEn: 'Dial or ENTER cycles Classic / Rainbow / Hot / Gray',
    },
    {
      slot: 2,
      softkey: 'S3',
      paramKey: 'encoder_y',
      labelAr: 'محور المسح Encoder Y',
      labelEn: 'Encoder Scan Axis Y',
      softkeyAr: 'S3: محور Y',
      softkeyEn: 'S3: Enc Y',
      dialHintAr: 'أدر البكرة لتحريك المجس طولياً 10–90 mm على اللحام',
      dialHintEn: 'Dial scans probe longitudinally 10–90 mm',
    },
    {
      slot: 3,
      softkey: 'S4',
      paramKey: 'peak_save',
      labelAr: 'ذاكرة الذروة والحفظ',
      labelEn: 'Peak Hold & Save Data',
      softkeyAr: 'S4: حفظ Peak',
      softkeyEn: 'S4: Peak/Save',
      dialHintAr: 'أدر البكرة لتبديل PEAK MEM · ENTER: حفظ اللقطة',
      dialHintEn: 'Dial toggles PEAK MEM · ENTER saves snapshot',
    },
  ],
};

export type PautMetalScenarioId =
  | 'corner_trap_root'
  | 'specular_bevel_lof'
  | 'tip_diffraction_crack'
  | 'lamination_shadow'
  | 'volumetric_porosity_scatter'
  | 'austenitic_grain_attenuation'
  | 'couplant_surface_loss'
  | 'multi_leg_cap_ghost';

export interface PautMetalScenarioSpec {
  id: PautMetalScenarioId;
  titleAr: string;
  titleEn: string;
  categoryTagAr: string;
  categoryTagEn: string;
  flawId: ExtendedWeldFlawId | 'sound_weld';
  recommendedAngleDeg: number;
  recommendedWaveMode: UltrasonicWaveMode;
  recommendedAperture: 16 | 32 | 64;
  recommendedFocusMm: number;
  recommendedProbeKit: '5L64_A12' | '10L32_A15' | '225L16_A10';
  recommendedGainDb: number;
  recommendedStandoffMm: number;
  recommendedGroove: WeldGrooveType;
  requiresSkipMirror: boolean;
  requiresCouplant: boolean;
  simulatedGrainNoisePct: number;
  simulatedAttenuationDbPerMm: number;
  physicsInsideMetalAr: string;
  physicsInsideMetalEn: string;
  calibrationStrategyAr: string;
  calibrationStrategyEn: string;
  beamBehaviorSummaryAr: string;
  beamBehaviorSummaryEn: string;
}

export const PAUT_METAL_SCENARIOS: readonly PautMetalScenarioSpec[] = [
  {
    id: 'corner_trap_root',
    titleAr: '1. انحباس الزاوية وتحول الموجة بجذر اللحام (Corner Trap)',
    titleEn: '1. Root Corner Trap & Mode Conversion',
    categoryTagAr: 'انعكاس ركني 90°',
    categoryTagEn: '90° Corner Trap',
    flawId: 'root_crack',
    recommendedAngleDeg: 60,
    recommendedWaveMode: 'shear',
    recommendedAperture: 32,
    recommendedFocusMm: 20,
    recommendedProbeKit: '5L64_A12',
    recommendedGainDb: 42,
    recommendedStandoffMm: 35,
    recommendedGroove: 'single_v',
    requiresSkipMirror: true,
    requiresCouplant: true,
    simulatedGrainNoisePct: 4,
    simulatedAttenuationDbPerMm: 0.04,
    physicsInsideMetalAr:
      'تصطدم الموجة القصية بزاوية 45°–60° بالتقاء الشرخ الرأسي مع القاع المعدني (زاوية قائمة 90°) فتنعكس مرتين وتعود مباشرةً للمجس بأعلى طاقة، مع تولّد موجة طولية محوّلة عند الزوايا دون 33°.',
    physicsInsideMetalEn:
      'Shear waves at 45°–60° strike the 90° root-to-backwall corner, bouncing back along the exact incoming path with peak corner-trap amplitude.',
    calibrationStrategyAr:
      'اضبط التركيز على عمق 1T (20mm)، وفعّل منحنى TCG مع تراكب شكل اللحام للتمييز بين شرخ الجذر وانعكاس قطرة الجذر الطبيعية (Root Drop-through).',
    calibrationStrategyEn:
      'Focus at 1T (20mm), activate TCG equalization, and keep Weld Overlay ON to separate true root cracks from benign root bead geometry.',
    beamBehaviorSummaryAr: 'انعكاس مزدوج قوي (Corner Trap >85% FSH) عند التقاء Leg 1 بالقاع',
    beamBehaviorSummaryEn: 'High-energy double bounce (>85% FSH) at 1T root-backwall junction',
  },
  {
    id: 'specular_bevel_lof',
    titleAr: '2. الانعكاس المرآوي المائل — خطأ الزاوية ونقص الانصهار',
    titleEn: '2. Specular Bevel Mirror Loss (Sidewall LOF)',
    categoryTagAr: 'انعكاس مرآوي حرج',
    categoryTagEn: 'Specular Critical Angle',
    flawId: 'lack_of_fusion',
    recommendedAngleDeg: 60,
    recommendedWaveMode: 'shear',
    recommendedAperture: 32,
    recommendedFocusMm: 14,
    recommendedProbeKit: '5L64_A12',
    recommendedGainDb: 44,
    recommendedStandoffMm: 38,
    recommendedGroove: 'single_v',
    requiresSkipMirror: true,
    requiresCouplant: true,
    simulatedGrainNoisePct: 4,
    simulatedAttenuationDbPerMm: 0.04,
    physicsInsideMetalAr:
      'وجه نقص الانصهار أملس كالمرآة ومطابق لزاوية الشطف (30° من الرأسي). إذا سقطت الأشعة بزاوية 60° (متعامدة 90° على الشطف) يرتد الصدى بقوة؛ أما بزاوية 45° فتهرب الموجة بعيداً في المعدن (Off-Axis) ويختفي العيب!',
    physicsInsideMetalEn:
      'A 30° bevel LOF acts like a flat mirror: a 60° beam strikes at 90° normal and returns strongly, whereas a 45° beam reflects off-axis away from the array.',
    calibrationStrategyAr:
      'استخدم المسح القطاعي S-Scan من 40° إلى 70° مع فتحة 32E ومطابقة زاوية الشطف (90° - Bevel°) لتغطية كامل وجه الانصهار في المسارين 1T و 2T.',
    calibrationStrategyEn:
      'Sweep a 40°–70° S-Scan fan with 32E aperture so the 60° law hits the 30° bevel normally; inspect both Leg 1 and Leg 2.',
    beamBehaviorSummaryAr: 'تتطلب تعامداً (θ + β = 90°) وإلا يضيع الصدى بعيداً عن المجس',
    beamBehaviorSummaryEn: 'Requires perpendicular incidence (θ + β = 90°) or mirror bounce misses probe',
  },
  {
    id: 'tip_diffraction_crack',
    titleAr: '3. حيود قمة الشرخ لتحجيم الارتفاع الدقيق Δh',
    titleEn: '3. Crack Tip Diffraction & Δh Sizing',
    categoryTagAr: 'حيود موجي دقيق',
    categoryTagEn: 'Tip Diffraction Sizing',
    flawId: 'haz_underbead_crack',
    recommendedAngleDeg: 60,
    recommendedWaveMode: 'shear',
    recommendedAperture: 16,
    recommendedFocusMm: 10,
    recommendedProbeKit: '10L32_A15',
    recommendedGainDb: 52,
    recommendedStandoffMm: 32,
    recommendedGroove: 'single_v',
    requiresSkipMirror: true,
    requiresCouplant: true,
    simulatedGrainNoisePct: 5,
    simulatedAttenuationDbPerMm: 0.05,
    physicsInsideMetalAr:
      'عندما تضرب الموجة الطرف العلوي للشرخ، تتصرف الحافة الحادة كمصدر نقطي يطلق موجة كروية ضعيفة (-12 إلى -18 dB أقل من الجذر) تسمح بوضع مؤشر U1/U2 لقياس الارتفاع الحقيقي Δh بدقة مليمترية.',
    physicsInsideMetalEn:
      'When the wavefront grazes the sharp upper crack tip, spherical diffracted wavelets (-12 to -18 dB weaker) radiate back for millimeter Δh sizing.',
    calibrationStrategyAr:
      'ارفع التردد إلى 10MHz (طقم 10L32-A15) وزد الكسب +6 إلى +10 dB فوق المرجع لإبراز نبضة قمة الشرخ الضعيفة بوضوح فوق الضجيج.',
    calibrationStrategyEn:
      'Switch to high-resolution 10MHz probe (10L32-A15) and add +6 to +10 dB sizing gain to isolate the weak tip echo on A/S-Scan.',
    beamBehaviorSummaryAr: 'موجات كروية ضعيفة من حافتي الشرخ تحدد ارتفاعه Δh بدقة',
    beamBehaviorSummaryEn: 'Spherical tip wavelets separate upper & lower crack edges for Δh sizing',
  },
  {
    id: 'lamination_shadow',
    titleAr: '4. تورق معدن الأساس ومنطقة الظل الصوتي الكامل',
    titleEn: '4. Base Plate Lamination & Acoustic Shadow',
    categoryTagAr: 'حجب وظل صوتي',
    categoryTagEn: 'Acoustic Shadow Zone',
    flawId: 'base_lamination',
    recommendedAngleDeg: 45,
    recommendedWaveMode: 'longitudinal',
    recommendedAperture: 32,
    recommendedFocusMm: 12,
    recommendedProbeKit: '5L64_A12',
    recommendedGainDb: 40,
    recommendedStandoffMm: 44,
    recommendedGroove: 'single_v',
    requiresSkipMirror: false,
    requiresCouplant: true,
    simulatedGrainNoisePct: 3,
    simulatedAttenuationDbPerMm: 0.04,
    physicsInsideMetalAr:
      'الفجوة الهوائية الأفقية للتورق تحجب مرور 99% من الطاقة الصوتية بسبب فرق المعاوقة بين الفولاذ والهواء، مما يُسقط صدى القاع الخلفي ويُنشئ منطقة ظل صوتي عمياء تحت التورق تخفي أي عيب لحام خلفها.',
    physicsInsideMetalEn:
      'An air-filled horizontal lamination reflects >99% of acoustic energy due to steel-to-air impedance mismatch, casting a blind acoustic shadow behind it.',
    calibrationStrategyAr:
      'افحص معدن الأساس على جانبي اللحام (HAZ + Parent Plate) قبل فحص اللحام نفسه باستخدام E-Scan خطي أو موجة L-Wave للتأكد من خلوه من التورق الحاجب للشعاع.',
    calibrationStrategyEn:
      'Pre-scan parent metal on both weld shoulders using Linear E-Scan or L-Wave to verify no laminations block the Leg 1/Leg 2 weld path.',
    beamBehaviorSummaryAr: 'تلاشي صدى القاع وظل صوتي 100% يمنع وصول الشعاع لما خلف التورق',
    beamBehaviorSummaryEn: 'Backwall echo disappears and 100% shadow blocks downstream weld volume',
  },
  {
    id: 'volumetric_porosity_scatter',
    titleAr: '5. التشتت الحجمي لمسامات الغاز والخبث متعددة القمم',
    titleEn: '5. Volumetric Omni-Scatter (Porosity & Slag)',
    categoryTagAr: 'تشتت حجمي 360°',
    categoryTagEn: '360° Volumetric Scatter',
    flawId: 'porosity_cluster',
    recommendedAngleDeg: 55,
    recommendedWaveMode: 'shear',
    recommendedAperture: 32,
    recommendedFocusMm: 13,
    recommendedProbeKit: '5L64_A12',
    recommendedGainDb: 48,
    recommendedStandoffMm: 34,
    recommendedGroove: 'single_v',
    requiresSkipMirror: true,
    requiresCouplant: true,
    simulatedGrainNoisePct: 6,
    simulatedAttenuationDbPerMm: 0.05,
    physicsInsideMetalAr:
      'المسامات الكروية والخبث تبعثر الموجة في كل الاتجاهات؛ لذا لا يختفي صداها بتغير زاوية المجس أو تدويره (Swivel)، لكن سعتها متوسطة وتعطي نبضة عريضة متعددة القمم (Grass/Cluster) في شاشة A-Scan.',
    physicsInsideMetalEn:
      'Spherical cavities scatter energy omnidirectionally; echoes persist across wide swivel/angle swings with lower amplitude and jagged multi-peak RF structure.',
    calibrationStrategyAr:
      'تحقق من ثبات الصدى عند تغيير الزاوية ±15° واستعمل تدرج الألوان الكامل + عرض B-Scan لقياس تجمع العنقود ومقارنته بحدود الطول 6mm في ASME.',
    calibrationStrategyEn:
      'Verify omnidirectional persistence across ±15° angle shifts and check C/B-Scan cluster length against ASME 6mm volumetric limits.',
    beamBehaviorSummaryAr: 'انعكاس متشعب في كل الزوايا بقوة متوسطة وشكل متعرج متعدد الذرى',
    beamBehaviorSummaryEn: 'Omnidirectional weak-to-medium jagged cluster echo stable over angle changes',
  },
  {
    id: 'austenitic_grain_attenuation',
    titleAr: '6. توهين الحبيبات الخشنة في الستانلس والسمك الثقيل (Grain Scatter)',
    titleEn: '6. Coarse Grain Attenuation & Skewing (Stainless/Heavy Wall)',
    categoryTagAr: 'توهين وتشتت الحبيبات',
    categoryTagEn: 'Rayleigh Grain Attenuation',
    flawId: 'lack_of_fusion',
    recommendedAngleDeg: 50,
    recommendedWaveMode: 'longitudinal',
    recommendedAperture: 64,
    recommendedFocusMm: 22,
    recommendedProbeKit: '225L16_A10',
    recommendedGainDb: 54,
    recommendedStandoffMm: 36,
    recommendedGroove: 'double_v',
    requiresSkipMirror: true,
    requiresCouplant: true,
    simulatedGrainNoisePct: 22,
    simulatedAttenuationDbPerMm: 0.14,
    physicsInsideMetalAr:
      'في لحامات الستانلس ستيل الأوستنيتي، تشتت البلورات الخشنة الموجة القصية 5MHz بشدة (التشتت يتناسب مع الأس الرابع للتردد f⁴) وترفع ضجيج العشب (Grass Noise) مما يحجب العيب وينحرف بالشعاع.',
    physicsInsideMetalEn:
      'Coarse dendritic grains in austenitic stainless steel scatter high-frequency shear waves (α ∝ f⁴), raising structural grass noise and skewing beam angle.',
    calibrationStrategyAr:
      'استبدل المجس إلى تردد منخفض 2.25MHz مع فتحة عريضة 64E والموجات الطولية L-Wave (أقل حساسية لانحراف الحبيبات) مع معايرة TCG على بلوك من نفس المادة.',
    calibrationStrategyEn:
      'Drop frequency to 2.25MHz (2.25L16-A10), maximize aperture to 64E, switch to L-Wave mode, and build material-matched TCG.',
    beamBehaviorSummaryAr: 'ارتفاع ضجيج الخلفية وضعف الاختراق ما لم يُستخدم 2.25MHz + L-Wave',
    beamBehaviorSummaryEn: 'High structural grass floor; requires 2.25MHz L-Wave & 64E aperture to penetrate',
  },
  {
    id: 'couplant_surface_loss',
    titleAr: '7. فقدان سائل التزاوج (Couplant) وخشونة السطح المعدني',
    titleEn: '7. Air-Gap Couplant Loss & Rough Surface Attenuation',
    categoryTagAr: 'فقدان التزاوج -28dB',
    categoryTagEn: 'Coupling Impedance Loss',
    flawId: 'root_crack',
    recommendedAngleDeg: 60,
    recommendedWaveMode: 'shear',
    recommendedAperture: 32,
    recommendedFocusMm: 20,
    recommendedProbeKit: '5L64_A12',
    recommendedGainDb: 46,
    recommendedStandoffMm: 35,
    recommendedGroove: 'single_v',
    requiresSkipMirror: true,
    requiresCouplant: false,
    simulatedGrainNoisePct: 12,
    simulatedAttenuationDbPerMm: 0.06,
    physicsInsideMetalAr:
      'وجود فجوة هوائية دقيقة بين الويدج والفولاذ يُفقد 99.9% من الموجة عند السطح بسبب التفاوت الضخم في المعاوقة الصوتية (Z_air ≈ 0.0004 مقابل Z_steel ≈ 46 MRayl)، فتختفي جميع الإشارات داخل المعدن!',
    physicsInsideMetalEn:
      'Even a microscopic air gap causes 99.9% reflection at the wedge-steel boundary (Z_air 0.0004 vs Z_steel 46 MRayl), starving internal weld echoes.',
    calibrationStrategyAr:
      'استخدم جل تزاوج مستمر واضبط تعويض النقل Transfer Correction (+4 إلى +6 dB) إذا كان السطح الميداني أخشن من بلوك المعايرة IIW المصقول.',
    calibrationStrategyEn:
      'Maintain continuous couplant gel film and apply Transfer Correction gain (+4 to +6 dB) if field roughness exceeds polished IIW V1.',
    beamBehaviorSummaryAr: 'توقف شبه تام لدخول الطاقة إلى المعدن (-28 dB) حتى إعادة الكابلنت',
    beamBehaviorSummaryEn: 'Severe -28 dB transmission drop at interface until couplant film is restored',
  },
  {
    id: 'multi_leg_cap_ghost',
    titleAr: '8. المسار المتعدد 1T/2T وتمييز أصداء تاج اللحام الهندسية',
    titleEn: '8. Multi-Leg 2T Skip & Geometric Cap Ghost Echoes',
    categoryTagAr: 'تحليل مسارات 1T/2T',
    categoryTagEn: '1T/2T Skip Disambiguation',
    flawId: 'toe_undercut',
    recommendedAngleDeg: 65,
    recommendedWaveMode: 'shear',
    recommendedAperture: 32,
    recommendedFocusMm: 36,
    recommendedProbeKit: '5L64_A12',
    recommendedGainDb: 44,
    recommendedStandoffMm: 46,
    recommendedGroove: 'double_v',
    requiresSkipMirror: true,
    requiresCouplant: true,
    simulatedGrainNoisePct: 4,
    simulatedAttenuationDbPerMm: 0.04,
    physicsInsideMetalAr:
      'الشعاع المرتد عن القاع (Leg 2 بين 1T و 2T) يضرب قمة التاج العلوي للحام. إذا لم يُضبط تراكب شكل اللحام ومعايرة السمك T بدقة، قد يخلط الفاحص بين الحزز (Undercut) وصدى حافة التاج الطبيعي (Cap Geometry).',
    physicsInsideMetalEn:
      'Second-leg rays (1T→2T) strike the upper cap toe. Precise wall thickness T and Weld Overlay are vital to distinguish Toe Undercut from normal cap geometry.',
    calibrationStrategyAr:
      'عاير مسافة الويدج بدقة، فعّل وضع انعكاس 1T/2T في شاشة S-Scan، ومدّ البؤرة والـ TCG لتغطي عمق المسار الثاني 2T (حتى 40mm).',
    calibrationStrategyEn:
      'Calibrate exact plate thickness T, enable 1T/2T Skip Mirror overlay on S-Scan, and verify TCG covers Leg 2 depth up to 2T.',
    beamBehaviorSummaryAr: 'صدى يظهر في النصف السفلي من S-Scan (بين 1T و 2T) يمثل التاج العلوي',
    beamBehaviorSummaryEn: 'Indication plots inside Leg 2 mirror band (1T→2T) mapping directly to upper toe',
  },
];

export type PautAdvisorFixId =
  | 'fix_wedge_delay'
  | 'fix_velocity'
  | 'fix_tcg'
  | 'fix_encoder'
  | 'fix_couplant'
  | 'fix_optimal_angle'
  | 'fix_aperture_nearfield'
  | 'fix_wave_freq_grain'
  | 'fix_gate_a'
  | 'fix_skip_mirror'
  | 'fix_all';

export interface PautAdvisorTip {
  id: string;
  severity: 'critical' | 'warning' | 'optimal';
  categoryAr: string;
  categoryEn: string;
  titleAr: string;
  titleEn: string;
  explanationAr: string;
  explanationEn: string;
  fixLabelAr?: string;
  fixLabelEn?: string;
  fixId?: PautAdvisorFixId;
}

export interface PautCalibrationAdvisorInput {
  probeKitId: '5L64_A12' | '10L32_A15' | '225L16_A10';
  freqMhz: number;
  apertureElements: 16 | 32 | 64;
  focalDepthMm: number;
  nearFieldLengthMm: number;
  selectedAngleDeg: number;
  optimalAngleDeg: number;
  waveMode: UltrasonicWaveMode;
  materialVelocityMs: number;
  plateThicknessMm: number;
  gainDb: number;
  gateAThresholdPct: number;
  calWedgeDone: boolean;
  calVelDone: boolean;
  calTcgDone: boolean;
  calEncoderDone: boolean;
  couplantApplied: boolean;
  showSkipMirror: boolean;
  isWeldOverlayVisible: boolean;
  activeScenario: PautMetalScenarioSpec;
  activeFlawId: ExtendedWeldFlawId | 'sound_weld';
}

export interface PautCalibrationAdvisorResult {
  optimizationScorePct: number;
  statusLevel: 'optimal' | 'needs_tuning' | 'critical';
  statusLabelAr: string;
  statusLabelEn: string;
  tips: PautAdvisorTip[];
}

export function evaluatePautCalibrationAdvisor(
  input: PautCalibrationAdvisorInput
): PautCalibrationAdvisorResult {
  const tips: PautAdvisorTip[] = [];
  let deductions = 0;

  // 1. Couplant Coupling Check
  if (!input.couplantApplied) {
    deductions += 30;
    tips.push({
      id: 'tip_couplant',
      severity: 'critical',
      categoryAr: 'التزاوج الصوتي',
      categoryEn: 'Coupling',
      titleAr: 'فقدان سائل التزاوج (Air Gap -28 dB)',
      titleEn: 'Missing Acoustic Couplant (-28 dB Loss)',
      explanationAr:
        'الهواء بين الويدج والمعدن يعكس 99.9% من الموجات الصوتية لفرق المعاوقة الشاسع (Z_steel / Z_air > 100,000). ضع الكابلنت فوراً لاستعادة الإشارة.',
      explanationEn:
        'Air between wedge and steel reflects 99.9% of energy due to acoustic impedance mismatch. Apply couplant gel immediately.',
      fixLabelAr: 'تطبيق سائل الكابلنت',
      fixLabelEn: 'Apply Couplant Gel',
      fixId: 'fix_couplant',
    });
  }

  // 2. Wedge Delay Calibration Check
  if (!input.calWedgeDone) {
    deductions += 14;
    tips.push({
      id: 'tip_wedge',
      severity: 'warning',
      categoryAr: 'معايرة الويدج',
      categoryEn: 'Wedge Delay',
      titleAr: 'لم تتم معايرة تأخير الويدج (IIW R100)',
      titleEn: 'Wedge Delay Uncalibrated (IIW R100)',
      explanationAr:
        'زمن انتقال الموجة داخل بلاستيك الـ Rexolite يختلف باختلاف زاوية الانكسار (40°–70°). معايرة الويدج تضمن قراءة العمق Z بدقة موحدة عبر جميع الزوايا.',
      explanationEn:
        'Rexolite wedge path length varies across 40°–70° laws. Wedge delay calibration aligns zero-depth across the entire S-Scan fan.',
      fixLabelAr: 'معايرة تأخير الويدج',
      fixLabelEn: 'Calibrate Wedge Delay',
      fixId: 'fix_wedge_delay',
    });
  }

  // 3. Velocity Calibration Check
  if (!input.calVelDone) {
    deductions += 14;
    tips.push({
      id: 'tip_vel',
      severity: 'warning',
      categoryAr: 'سرعة الصوت',
      categoryEn: 'Velocity',
      titleAr: 'لم يتم التحقق من سرعة المعدن (V = 3240 m/s)',
      titleEn: 'Material Velocity Unverified (V = 3240 m/s)',
      explanationAr:
        'أي خطأ في سرعة الصوت (مثلاً استخدام 5920 بدلاً من 3240 في موجة القص) يضاعف خطأ قياس العمق والمسار الصوتي S بنسبة تصل إلى 45%.',
      explanationEn:
        'Incorrect acoustic velocity skews Snell refraction angles and depth calculation by up to 45%. Verify on IIW R100/R200 arcs.',
      fixLabelAr: 'ضبط ومعايرة السرعة',
      fixLabelEn: 'Verify Velocity',
      fixId: 'fix_velocity',
    });
  }

  // 4. TCG / Sensitivity Check
  if (!input.calTcgDone) {
    deductions += 12;
    tips.push({
      id: 'tip_tcg',
      severity: 'warning',
      categoryAr: 'موازنة TCG',
      categoryEn: 'TCG Equalization',
      titleAr: 'منحنى TCG غير مفعّل — تفاوت السعة مع العمق',
      titleEn: 'TCG Inactive — Depth Attenuation Uncompensated',
      explanationAr:
        'الموجة في المسار الثاني (Leg 2) تضعف بسبب التباعد الهندسي والتوهين. معايرة 3 نقاط (1/4T, 1/2T, 3/4T) تجعل صدى العيوب متساوياً على 80% FSH في كل الأعماق.',
      explanationEn:
        'Beam spread and attenuation weaken deeper echoes in Leg 2. 3-Point TCG normalizes 1/4T, 1/2T, and 3/4T reflectors to 80% FSH.',
      fixLabelAr: 'تفعيل ومعايرة TCG',
      fixLabelEn: 'Calibrate 3-Pt TCG',
      fixId: 'fix_tcg',
    });
  }

  // 5. Encoder Calibration Check
  if (!input.calEncoderDone) {
    deductions += 8;
    tips.push({
      id: 'tip_encoder',
      severity: 'warning',
      categoryAr: 'عجلة الترميز',
      categoryEn: 'Encoder',
      titleAr: 'معايرة Encoder Y مطلوبة لدقة طول العيب ΔL',
      titleEn: 'Wheel Encoder Calibration Needed for ΔL Sizing',
      explanationAr:
        'تسجيل خريطة C-Scan وتحديد طول العيب بطريقة -6 dB يتطلب معايرة نبضات عجلة الترميز (12 tick/mm) على مسافة معلومة 100mm.',
      explanationEn:
        'Accurate -6 dB flaw length ΔL and C-Scan mapping depend on calibrating encoder ticks/mm over a known 100mm stroke.',
      fixLabelAr: 'معايرة Encoder',
      fixLabelEn: 'Calibrate Encoder',
      fixId: 'fix_encoder',
    });
  }

  // 6. Focus Beyond Near Field (Fresnel Zone Physics!)
  if (input.focalDepthMm > input.nearFieldLengthMm * 1.05) {
    deductions += 12;
    tips.push({
      id: 'tip_nearfield',
      severity: 'warning',
      categoryAr: 'فيزياء البؤرة والمجال القريب',
      categoryEn: 'Near Field & Focusing',
      titleAr: `عمق البؤرة (${input.focalDepthMm}mm) يتجاوز المجال القريب (N = ${input.nearFieldLengthMm.toFixed(1)}mm)`,
      titleEn: `Focal Depth (${input.focalDepthMm}mm) Exceeds Near Field (N = ${input.nearFieldLengthMm.toFixed(1)}mm)`,
      explanationAr:
        'قاعدة PAUT الذهبية: التركيز الإلكتروني لا يعمل خارج حدود المجال القريب N = A²/4λ. زد الفتحة النشطة إلى 64E لتمديد المجال القريب أو قرّب البؤرة داخل N.',
      explanationEn:
        'Phased array focusing physically only converges within the Near Field N = A²/4λ. Increase active aperture to 64E or reduce focus depth.',
      fixLabelAr: 'توسيع الفتحة وضبط البؤرة',
      fixLabelEn: 'Optimize Aperture & Focus',
      fixId: 'fix_aperture_nearfield',
    });
  }

  // 7. Austenitic Grain / Heavy Wall Frequency Recommendation
  if (
    input.activeScenario.id === 'austenitic_grain_attenuation' &&
    (input.freqMhz > 3.5 || input.waveMode !== 'longitudinal')
  ) {
    deductions += 15;
    tips.push({
      id: 'tip_austenitic',
      severity: 'critical',
      categoryAr: 'توهين الحبيبات الخشنة',
      categoryEn: 'Coarse Grain Strategy',
      titleAr: 'التردد العالي أو الموجة القصية تتشتت في الحبيبات الخشنة للستانلس',
      titleEn: 'High Freq / Shear Wave Scatters in Austenitic Grains',
      explanationAr:
        'التوهين الحبيبي يتناسب مع f⁴؛ التبديل لمجس 2.25MHz مع موجة طولية L-Wave وفتحة 64E يخفض ضجيج الخشب (Grass) ويضاعف اختراق الشعاع.',
      explanationEn:
        'Rayleigh grain scattering scales with f⁴. Switching to 2.25MHz L-Wave with 64E dramatically boosts SNR in austenitic/heavy welds.',
      fixLabelAr: 'ضبط 2.25MHz + L-Wave + 64E',
      fixLabelEn: 'Apply 2.25MHz + L-Wave + 64E',
      fixId: 'fix_wave_freq_grain',
    });
  }

  // 8. Specular Angle Alignment Check
  const targetAngle =
    input.activeFlawId === 'sound_weld'
      ? input.activeScenario.recommendedAngleDeg
      : input.optimalAngleDeg;
  if (Math.abs(input.selectedAngleDeg - targetAngle) > 10 && input.activeFlawId !== 'sound_weld') {
    deductions += 10;
    tips.push({
      id: 'tip_angle',
      severity: 'warning',
      categoryAr: 'توجيه الزاوية المثلى',
      categoryEn: 'Beam Angle Alignment',
      titleAr: `زاوية المؤشر الحالية (${input.selectedAngleDeg}°) بعيدة عن المثلى (${targetAngle}°)`,
      titleEn: `Active Law (${input.selectedAngleDeg}°) Off-Optimal Target (${targetAngle}°)`,
      explanationAr:
        'للحصول على أعلى صدى مرآوي وتقليل فقدان الانعكاس الجانبي، وجّه مؤشر S-Scan نحو الزاوية العمودية على وجه العيب أو زاوية الجذر.',
      explanationEn:
        'Align the active sectorial cursor angle to maximize specular reflection from the flaw facet or corner trap.',
      fixLabelAr: `توجيه الزاوية إلى ${targetAngle}°`,
      fixLabelEn: `Set Beam to ${targetAngle}°`,
      fixId: 'fix_optimal_angle',
    });
  }

  // 9. Skip Mirror / Gate A Check
  if (input.activeScenario.requiresSkipMirror && !input.showSkipMirror) {
    deductions += 6;
    tips.push({
      id: 'tip_skip',
      severity: 'warning',
      categoryAr: 'المسار الثاني 2T',
      categoryEn: '1T/2T Skip Coverage',
      titleAr: 'تفعيل انعكاس 1T/2T ضروري لتغطية النصف العلوي وتاج اللحام',
      titleEn: 'Enable 1T/2T Mirror to Cover Upper Cap & Bevel',
      explanationAr:
        'الوصول إلى جذر وتاج الشطف بالكامل يتطلب متابعة انعكاس الشعاع المرتد عن القاع (Leg 2) وتفعيل شكل اللحام في S-Scan.',
      explanationEn:
        'Full fusion-zone volumetric coverage relies on tracking Leg 2 reflected beam paths with Weld Overlay active.',
      fixLabelAr: 'تفعيل انعكاس 1T/2T',
      fixLabelEn: 'Enable 1T/2T Mirror',
      fixId: 'fix_skip_mirror',
    });
  }

  if (input.gateAThresholdPct > 75 || input.gateAThresholdPct < 15) {
    deductions += 5;
    tips.push({
      id: 'tip_gatea',
      severity: 'warning',
      categoryAr: 'عتبة البوابة Gate A',
      categoryEn: 'Gate A Threshold',
      titleAr: `عتبة Gate A (${input.gateAThresholdPct}%) خارج النطاق القياسي (30%–50%)`,
      titleEn: `Gate A Threshold (${input.gateAThresholdPct}%) Outside Optimal Range (30%–50%)`,
      explanationAr:
        'تعيين عتبة Gate A عند 40% FSH يمنع الإنذارات الكاذبة من ضجيج الحبيبات ويلتقط كافة العيوب فوق حد التسجيل.',
      explanationEn:
        'Setting Gate A at ~40% FSH suppresses baseline grain grass while reliably triggering alarms on recordable echoes.',
      fixLabelAr: 'ضبط Gate A على 40%',
      fixLabelEn: 'Set Gate A to 40%',
      fixId: 'fix_gate_a',
    });
  }

  // Add optimal praise tip if score >= 90
  const score = Math.max(0, Math.min(100, 100 - deductions));
  if (tips.length === 0) {
    tips.push({
      id: 'tip_all_good',
      severity: 'optimal',
      categoryAr: 'جاهزية مثالية',
      categoryEn: 'Calibration Optimal',
      titleAr: 'المعايرة وإعدادات الجهاز مثالية 100% ومطابقة للأكواد الدولية',
      titleEn: '100% Optimal PAUT Calibration & Acoustic Setup',
      explanationAr:
        'جميع خطوات المعايرة (الويدج، السرعة، TCG، الـ Encoder)، نطاق الزوايا، والبؤرة داخل المجال القريب مضبوطة بدقة لتحقيق أعلى نسبة إشارة إلى ضجيج (SNR).',
      explanationEn:
        'Wedge delay, shear velocity, 3-pt TCG, encoder ticks, focal depth within N, and Gate A threshold are fully aligned for maximum SNR.',
    });
  }

  return {
    optimizationScorePct: score,
    statusLevel: score >= 88 ? 'optimal' : score >= 60 ? 'needs_tuning' : 'critical',
    statusLabelAr: score >= 88 ? 'معايرة مثالية ✓' : score >= 60 ? 'يحتاج تحسين الضبط' : 'خلل حرج في المعايرة',
    statusLabelEn: score >= 88 ? 'Optimal Setup ✓' : score >= 60 ? 'Needs Tuning' : 'Critical Misconfiguration',
    tips,
  };
}
