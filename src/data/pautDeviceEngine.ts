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

// =============================================================================
// EVIDENT OMNISCAN X4 SOFTWARE ENGINE (TFM · PCI · TWIN TFM/PCI · TOFD · SCANPLAN)
// =============================================================================

export type OmniScanX4TechId =
  | 'paut_sscan'
  | 'paut_escan'
  | 'tfm'
  | 'pci'
  | 'twin_tfm_pci'
  | 'paut_tofd';

export type OmniScanX4TfmWaveSet = 'TT-T' | 'TT-TT' | 'TL-T' | 'LL-L';

export interface OmniScanX4TechSpec {
  id: OmniScanX4TechId;
  shortLabel: string;
  titleAr: string;
  titleEn: string;
  badgeAr: string;
  badgeEn: string;
  summaryAr: string;
  summaryEn: string;
  bestForAr: string;
  bestForEn: string;
}

export const OMNISCAN_X4_TECHNOLOGIES: readonly OmniScanX4TechSpec[] = [
  {
    id: 'paut_sscan',
    shortLabel: 'PAUT S-Scan',
    titleAr: 'المسح القطاعي المصفوفي (PAUT S-Scan)',
    titleEn: 'PAUT Sectorial S-Scan (40°–70°)',
    badgeAr: 'مسح سريع 1T/2T',
    badgeEn: 'Fast 1T/2T Sweep',
    summaryAr: 'كنس زاوي إلكتروني متعدد المسارات 1T/2T لتغطية شطف اللحام والجذر بمعايرة TCG القياسية.',
    summaryEn: 'Electronic multi-angle fan sweep covering fusion bevel and root in Leg 1/Leg 2 with standard TCG.',
    bestForAr: 'فحص لحامات المواسير والألواح الكربونية الإنتاجي سريع الإنجاز.',
    bestForEn: 'High-productivity code welds (ASME VIII, API 1104, AWS D1.1).',
  },
  {
    id: 'paut_escan',
    shortLabel: 'PAUT E-Scan',
    titleAr: 'المسح الخطي الإلكتروني (PAUT E-Scan)',
    titleEn: 'PAUT Electronic Linear E-Scan',
    badgeAr: 'تآكل + تورق',
    badgeEn: 'Corrosion / Lamination',
    summaryAr: 'تحريك الفتحة النشطة إلكترونياً على طول المصفوفة بزاوية ثابتة 0° أو مائلة بدون تحريك المجس جانبياً.',
    summaryEn: 'Steps active element sub-aperture linearly along the array at a fixed beam angle.',
    bestForAr: 'كشف التآكل الجداري والتورق في معدن الأساس والمناطق المتأثرة بالحرارة.',
    bestForEn: 'Wall thickness corrosion mapping, laminations, and HAZ pre-scans.',
  },
  {
    id: 'tfm',
    shortLabel: 'TFM (FMC)',
    titleAr: 'التركيز الكلي الشامل (TFM — Full Matrix Capture)',
    titleEn: 'TFM (Total Focusing Method)',
    badgeAr: 'تركيز كل بكسل',
    badgeEn: 'Pixel-Level Focus',
    summaryAr: 'يجمع المصفوفة الكاملة FMC (إرسال كل عنصر واستقبال الكل) ويُركز كل نقطة داخل منطقة ROI مع مسارات TT-T / TT-TT.',
    summaryEn: 'Acquires Full Matrix Capture (FMC) and synthetically focuses every pixel inside the ROI grid.',
    bestForAr: 'توصيف العيوب المعقدة، التشققات المتفرعة، وتحجيم العيوب الدقيقة بدقة تحت مليمترية.',
    bestForEn: 'Sub-millimeter sizing of complex planar flaws, root geometry, and volumetric clusters.',
  },
  {
    id: 'pci',
    shortLabel: 'PCI (Phase Coherence)',
    titleAr: 'التصوير بتماسك الطور (PCI — Phase Coherence Imaging)',
    titleEn: 'PCI (Phase Coherence Imaging)',
    badgeAr: 'مقاوم للتشبع!',
    badgeEn: 'No Saturation',
    summaryAr: 'يعتمد على تماسك طور الموجات المرتدة (-1 إلى +1) بدلاً من السعة dB، مما يُظهر أطراف الشروخ الدقيقة HTHA و SCC و Hook Cracks دون تشبع أو حاجة لإعداد TCG معقد.',
    summaryEn: 'Computes statistical phase coherence across receiving elements rather than raw dB amplitude—never saturates and sharpens crack tips.',
    bestForAr: 'الشروخ الإجهادية SCC، شروخ الخطاف Hook Cracks في الأنابيب، تضرر الهيدروجين HTHA، وقياس Δh الدقيق.',
    bestForEn: 'Tight Hook Cracks, Stress Corrosion Cracking (SCC), HTHA micro-fissures, and tip-diffraction sizing.',
  },
  {
    id: 'twin_tfm_pci',
    shortLabel: 'Twin TFM / PCI',
    titleAr: 'التصوير المزدوج المتقابل (Twin TFM / PCI)',
    titleEn: 'Twin TFM / PCI (Dual-Probe Symmetric)',
    badgeAr: 'جدارين متناظرين',
    badgeEn: 'Dual-Side Symmetric',
    summaryAr: 'تشغيل مجسّين متقابلين على جانبي اللحام في وقت واحد بوضعي التوصيل والـ Tandem لالتقاط شروخ الجدران الرأسية واللحامات السميكة.',
    summaryEn: 'Dual opposing phased array probes on both sides of the weld combining pitch-catch and pulse-echo TFM/PCI.',
    bestForAr: 'الجدران السميكة Heavy Wall، الوصلات الضيقة Narrow-Gap، ونقص الانصهار العمودي.',
    bestForEn: 'Heavy-wall pressure vessels, narrow-gap welds, and vertically oriented sidewall LOF.',
  },
  {
    id: 'paut_tofd',
    shortLabel: 'PAUT + TOFD',
    titleAr: 'المدمج PAUT + TOFD (حيود زمن الطيران)',
    titleEn: 'Combined PAUT + TOFD D-Scan',
    badgeAr: 'موجة جانبية + قاع',
    badgeEn: 'Lateral + Backwall',
    summaryAr: 'يدمج صورة S-Scan/TFM مع مسح حيود TOFD بمجسّين لتأكيد العمق وارتفاع العيب عبر الموجة الجانبية، القاع، وطور الانعكاس.',
    summaryEn: 'Combines phased array sector imaging with symmetric TOFD D-Scan showing Lateral Wave, tip diffraction phase inversion, and Backwall.',
    bestForAr: 'مطابقة اختبارات ASME Sec V Art. 4 للمراجل وخطوط الأنابيب الحرجة.',
    bestForEn: 'Mandatory code verification of critical pressure welds (ASME Sec V Art. 4).',
  },
];

export interface OmniScanX4TfmWaveSetMeta {
  id: OmniScanX4TfmWaveSet;
  pathDescAr: string;
  pathDescEn: string;
  recommendedForAr: string;
  recommendedForEn: string;
  aimGainFactor: number;
  maxPathFactor: number;
}

export const OMNISCAN_X4_TFM_WAVESETS: readonly OmniScanX4TfmWaveSetMeta[] = [
  {
    id: 'TT-T',
    pathDescAr: 'مسار مباشر قصي (S-S) + انعكاس أحادي للعيوب الرأسية والمائلة',
    pathDescEn: 'Self-tandem Shear half-skip path ideal for vertical & root defects',
    recommendedForAr: 'شروخ الجذر، شروخ الخطاف Hook Cracks، ونقص الانصهار الجانبي',
    recommendedForEn: 'Root cracks, ERW hook cracks, & bevel LOF',
    aimGainFactor: 1.08,
    maxPathFactor: 1.5,
  },
  {
    id: 'TT-TT',
    pathDescAr: 'مسار انعكاس كامل (Full-Skip Shear) لتصوير تاج اللحام والشطف العلوي',
    pathDescEn: 'Full-skip shear path illuminating upper bevel & cap toe',
    recommendedForAr: 'الحزز العلوي Undercut وعيوب منتصف وتاج اللحام',
    recommendedForEn: 'Cap toe undercut & upper bevel planar fusion defects',
    aimGainFactor: 0.96,
    maxPathFactor: 2.0,
  },
  {
    id: 'TL-T',
    pathDescAr: 'تحويل موجي (Shear ↔ Longitudinal) لتقوية صدى الشروخ الملساء المائلة',
    pathDescEn: 'Mode-converted Shear/Longitudinal self-tandem for vertical planar walls',
    recommendedForAr: 'عدم الانصهار الرأسي الضيق Narrow-Gap Weld LOF',
    recommendedForEn: 'Vertically oriented planar defects & narrow-gap sidewalls',
    aimGainFactor: 0.89,
    maxPathFactor: 1.65,
  },
  {
    id: 'LL-L',
    pathDescAr: 'موجات طولية نقية L-Wave لتفادي تشتت الحبيبات الخشنة',
    pathDescEn: 'Pure Longitudinal path resisting coarse-grain scattering & beam skew',
    recommendedForAr: 'لحامات الستانلس ستيل الأوستنيتي وسبائك النيكل Inconel',
    recommendedForEn: 'Austenitic stainless steel & Inconel coarse-grain welds',
    aimGainFactor: 0.84,
    maxPathFactor: 1.3,
  },
];

export interface ScanPlanX4Input {
  techId: OmniScanX4TechId;
  waveSet: OmniScanX4TfmWaveSet;
  roiWidthMm: number;
  roiHeightMm: number;
  sparseFiringEnabled: boolean;
  apertureElements: 16 | 32 | 64;
  specimenGeometry: 'flat' | 'curved';
  pipeOdMm: number;
  wallThicknessMm: number;
  flawId: ExtendedWeldFlawId | 'sound_weld';
}

export interface ScanPlanX4Metrics {
  aimCoveragePct: number;
  pixelPitchMm: number;
  totalRoiPixels: number;
  frameRateHz: number;
  pciSnrGainDb: number;
  curvedCorrectionRatio: number;
  beamSkewStatusAr: string;
  beamSkewStatusEn: string;
  recommendationAr: string;
  recommendationEn: string;
}

export function evaluateOmniScanX4ScanPlan(input: ScanPlanX4Input): ScanPlanX4Metrics {
  const waveMeta =
    OMNISCAN_X4_TFM_WAVESETS.find((w) => w.id === input.waveSet) ?? OMNISCAN_X4_TFM_WAVESETS[0];
  const areaMm2 = Math.max(80, input.roiWidthMm * input.roiHeightMm);
  const pixelPitchMm = input.apertureElements === 64 ? 0.25 : input.apertureElements === 32 ? 0.35 : 0.45;
  const totalRoiPixels = Math.round(areaMm2 / (pixelPitchMm * pixelPitchMm));

  // Evident OmniScan X4 Sparse Firing achieves up to 3x faster TFM/PCI frame rates
  const baseFps =
    input.techId === 'paut_sscan' || input.techId === 'paut_escan'
      ? 120
      : Math.max(8, Math.round(145000 / Math.max(1800, totalRoiPixels) * (64 / Math.max(16, input.apertureElements))));
  const sparseMultiplier =
    input.sparseFiringEnabled && (input.techId === 'tfm' || input.techId === 'pci' || input.techId === 'twin_tfm_pci')
      ? 2.85
      : 1.0;
  const frameRateHz = Math.min(180, Math.max(8, Math.round(baseFps * sparseMultiplier)));

  const radiusMm = input.pipeOdMm * 0.5;
  const curvedCorrectionRatio =
    input.specimenGeometry === 'curved'
      ? Number((1 + input.wallThicknessMm / Math.max(40, input.pipeOdMm)).toFixed(3))
      : 1.0;

  let aimBase = 86 * waveMeta.aimGainFactor;
  if (input.techId === 'twin_tfm_pci') aimBase += 9;
  if (input.techId === 'pci') aimBase += 6;
  if (input.specimenGeometry === 'curved' && input.pipeOdMm <= 120 && input.waveSet === 'TT-TT') {
    aimBase -= 10; // Steep ID curvature attenuates 2nd skip slightly
  }
  const aimCoveragePct = Math.min(99, Math.max(58, Math.round(aimBase)));

  const pciSnrGainDb =
    input.techId === 'pci' || input.techId === 'twin_tfm_pci'
      ? 14
      : input.techId === 'tfm'
      ? 8
      : 4;

  const isTightPlanar =
    input.flawId === 'root_crack' ||
    input.flawId === 'haz_underbead_crack' ||
    input.flawId === 'crater_star_crack' ||
    input.flawId === 'lack_of_fusion';

  const recommendationAr =
    input.techId === 'pci' && isTightPlanar
      ? 'ممتاز: وضع PCI يلغي تشبع السعة dB ويُبرز حواف الشرخ الدقيق بوضوح ±0.2mm.'
      : input.techId === 'tfm' && !input.sparseFiringEnabled && frameRateHz < 25
      ? 'نصيحة X4: فعّل Sparse Firing أو قلّص ROI لمضاعفة سرعة المسح لـ 3×.'
      : input.specimenGeometry === 'curved'
      ? `تم تعويض انحناء الأنبوب OD=${input.pipeOdMm}mm بنسبة تصحيح ${curvedCorrectionRatio}× داخل خريطة AIM.`
      : 'تغطية AIM البؤرية مثالية داخل منطقة اللحام.';

  const recommendationEn =
    input.techId === 'pci' && isTightPlanar
      ? 'Optimal: PCI removes dB amplitude saturation and pins crack tips within ±0.2 mm.'
      : input.techId === 'tfm' && !input.sparseFiringEnabled && frameRateHz < 25
      ? 'X4 Tip: Enable Sparse Firing or tighten the ROI box to boost frame rate up to 3x.'
      : input.specimenGeometry === 'curved'
      ? `Curved ray-tracing active for OD=${input.pipeOdMm}mm (arc compensation ratio ${curvedCorrectionRatio}x).`
      : 'AIM sensitivity contour covers 100% of active weld fusion bevels.';

  return {
    aimCoveragePct,
    pixelPitchMm,
    totalRoiPixels,
    frameRateHz,
    pciSnrGainDb,
    curvedCorrectionRatio,
    beamSkewStatusAr:
      input.waveSet === 'LL-L'
        ? 'مقاوم لانحراف الحبيبات الخشنة ✓'
        : input.specimenGeometry === 'curved'
        ? `مسار منحني OD ${input.pipeOdMm}mm معوّض`
        : 'مسار خطي قياسي 3240 m/s',
    beamSkewStatusEn:
      input.waveSet === 'LL-L'
        ? 'Grain Skew Immune (L-Wave) ✓'
        : input.specimenGeometry === 'curved'
        ? `Curved Ray-Trace OD ${input.pipeOdMm}mm`
        : 'Planar Shear Path 3240 m/s',
    recommendationAr,
    recommendationEn,
  };
}

// =============================================================================
// FLAT PLATE VS CURVED PIPE CALIBRATION ENGINE (IIW V1 / ASME SDH / CURVED PIPE)
// =============================================================================

export type PautCalBlockType =
  | 'flat_iiw_v1'
  | 'flat_asme_sdh'
  | 'curved_pipe_sdh'
  | 'curved_api_notch';

export type PautCurvedScanAxis = 'circumferential' | 'axial';
export type PautWedgeContourType = 'flat_standard' | 'curved_aod_matched';

export interface OmniScanX4CalibrationInput {
  mode: 'flat' | 'curved';
  blockType: PautCalBlockType;
  pipeOdMm: number;
  wallThicknessMm: number;
  beamAngleDeg: number;
  materialVelocityMs: number;
  scanAxis: PautCurvedScanAxis;
  wedgeContour: PautWedgeContourType;
  scannerType: 'manual_wheel' | 'axseam';
  curvedCompensationOn: boolean;
  stepWedgeDone: boolean;
  stepVelocityDone: boolean;
  stepAcgDone: boolean;
  stepTcgDone: boolean;
  stepEncoderDone: boolean;
}

export interface OmniScanX4CalibrationResult {
  isContouredMatch: boolean;
  wedgeAirGapMm: number;
  couplantLossDb: number;
  flatHalfSkipMm: number;
  flatFullSkipMm: number;
  curvedHalfSkipArcMm: number;
  curvedFullSkipArcMm: number;
  uncompensatedDepthErrorMm: number;
  compensatedDepthAccuracyMm: number;
  tcgDepthsMm: [number, number, number];
  tcgGainOffsetsDb: [number, number, number];
  acgSpreadDb: number;
  wedgeDelayNominalUs: number;
  encoderTicksPerMm: number;
  encoderStrokeMeasuredMm: number;
  completionPct: number;
  readyToTransfer: boolean;
  warningAr: string | null;
  warningEn: string | null;
}

export function evaluateOmniScanX4Calibration(
  input: OmniScanX4CalibrationInput
): OmniScanX4CalibrationResult {
  const T = Math.max(6, Math.min(50, input.wallThicknessMm));
  const rad = (Math.max(30, Math.min(75, input.beamAngleDeg)) * Math.PI) / 180;
  const flatHalfSkipMm = Number((T * Math.tan(rad)).toFixed(2));
  const flatFullSkipMm = Number((2 * flatHalfSkipMm).toFixed(2));

  // Curved OD geometry effect (circumferential beam enters OD radius R & hits ID radius r = R - T)
  const R = Math.max(40, input.pipeOdMm * 0.5);
  const r = Math.max(15, R - T);
  const effectiveRatio = input.mode === 'curved' ? R / r : 1.0;

  // Law of sines in concentric annulus: sin(beta_ID) = (R/r) * sin(theta_OD)
  const sinId = Math.min(0.96, effectiveRatio * Math.sin(rad));
  const idAngleRad = Math.asin(sinId);
  const centralAngleRad =
    input.mode === 'curved' && input.scanAxis === 'circumferential'
      ? Math.max(0.01, idAngleRad - rad)
      : (T * Math.tan(rad)) / R;
  const curvedHalfSkipArcMm =
    input.mode === 'flat'
      ? flatHalfSkipMm
      : Number((R * centralAngleRad + (input.scanAxis === 'axial' ? T * 0.04 : 0)).toFixed(2));
  const curvedFullSkipArcMm = Number((curvedHalfSkipArcMm * 2).toFixed(2));

  // Wedge contour vs flat surface coupling gap
  const wedgeFootprintMm = 26;
  const sagittaGapMm =
    input.mode === 'curved' && input.wedgeContour === 'flat_standard'
      ? Number((R - Math.sqrt(Math.max(1, R * R - (wedgeFootprintMm / 2) ** 2))).toFixed(2))
      : 0.04;

  const isContouredMatch =
    input.mode === 'flat'
      ? input.wedgeContour === 'flat_standard'
      : input.wedgeContour === 'curved_aod_matched';

  const couplantLossDb =
    input.mode === 'curved' && input.wedgeContour === 'flat_standard'
      ? Number((sagittaGapMm * 14.5).toFixed(1))
      : input.mode === 'flat' && input.wedgeContour === 'curved_aod_matched'
      ? 6.4
      : 0.0;

  // Error if user calibrates curved pipe using flat depth formula without OmniScan X4 Curved Ray-Tracing
  const rawCurvedShiftMm =
    input.mode === 'flat'
      ? 0
      : Number(Math.max(0.6, ((T * T) / Math.max(60, input.pipeOdMm)) * (1 + Math.sin(rad))).toFixed(2));
  const uncompensatedDepthErrorMm = input.curvedCompensationOn ? 0.15 : rawCurvedShiftMm;
  const compensatedDepthAccuracyMm = input.mode === 'curved' && !input.curvedCompensationOn ? rawCurvedShiftMm : 0.15;

  // 3-Point TCG depths (1/4T, 1/2T, 3/4T) and dB compensation gains
  const d1 = Number((T * 0.25).toFixed(1));
  const d2 = Number((T * 0.5).toFixed(1));
  const d3 = Number((T * 0.75).toFixed(1));
  const pathAttenDb = (depth: number) =>
    Number(((depth / Math.cos(rad)) * 0.19 + (input.mode === 'curved' ? 0.8 : 0)).toFixed(1));

  const tcgGainOffsetsDb: [number, number, number] = [pathAttenDb(d1), pathAttenDb(d2), pathAttenDb(d3)];
  const acgSpreadDb = input.mode === 'curved' ? 4.8 : 3.4;
  const wedgeDelayNominalUs =
    input.mode === 'curved' && input.wedgeContour === 'curved_aod_matched' ? 2.65 : 2.4;

  const encoderTicksPerMm = input.scannerType === 'axseam' ? 20.0 : 12.0;
  const encoderStrokeMeasuredMm = input.stepEncoderDone ? 100.0 : 94.2;

  const stepsDone =
    Number(input.stepWedgeDone) +
    Number(input.stepVelocityDone) +
    Number(input.stepAcgDone) +
    Number(input.stepTcgDone) +
    Number(input.stepEncoderDone);
  const completionPct = Math.round((stepsDone / 5) * 100);
  const readyToTransfer = stepsDone === 5 && isContouredMatch && (input.mode === 'flat' || input.curvedCompensationOn);

  let warningAr: string | null = null;
  let warningEn: string | null = null;
  if (input.mode === 'curved' && input.wedgeContour === 'flat_standard') {
    warningAr = `تحذير: استخدام ويدج فلات على أنبوب كيرف OD=${input.pipeOdMm}mm يترك فجوة هوائية ${sagittaGapMm}mm وفقد إشارة -${couplantLossDb}dB! بدّل إلى ويدج AOD مقوّس.`;
    warningEn = `Warning: Flat wedge on curved OD=${input.pipeOdMm}mm pipe leaves a ${sagittaGapMm}mm air gap (-${couplantLossDb}dB loss). Fit an AOD-contoured wedge!`;
  } else if (input.mode === 'curved' && !input.curvedCompensationOn) {
    warningAr = `تنبيه هندسي: بدون تفعيل تعويض الكيرف OD/ID في OmniScan X4، ينحرف حساب عمق العيب بمقدار ±${rawCurvedShiftMm}mm!`;
    warningEn = `Geometry Alert: Without OmniScan X4 OD/ID Curved Compensation ON, flaw depth error drifts by ±${rawCurvedShiftMm}mm!`;
  } else if (input.mode === 'flat' && input.wedgeContour === 'curved_aod_matched') {
    warningAr = 'ملاحظة: الويدج المقوّس AOD يتأرجح على سطح الفلات! اختر الويدج القياسي المسطح لمعايرة IIW V1.';
    warningEn = 'Note: An AOD-contoured wedge rocks on a flat plate. Select Flat Standard wedge for IIW V1 / ASME flat block.';
  }

  return {
    isContouredMatch,
    wedgeAirGapMm: sagittaGapMm,
    couplantLossDb,
    flatHalfSkipMm,
    flatFullSkipMm,
    curvedHalfSkipArcMm,
    curvedFullSkipArcMm,
    uncompensatedDepthErrorMm,
    compensatedDepthAccuracyMm,
    tcgDepthsMm: [d1, d2, d3],
    tcgGainOffsetsDb,
    acgSpreadDb,
    wedgeDelayNominalUs,
    encoderTicksPerMm,
    encoderStrokeMeasuredMm,
    completionPct,
    readyToTransfer,
    warningAr,
    warningEn,
  };
}

// =============================================================================
// EVIDENT OMNISCAN X4 GUIDED TRAINING MISSIONS
// =============================================================================

export interface OmniScanX4TrainingMission {
  id: string;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  targetTech: OmniScanX4TechId;
  targetWaveSet: OmniScanX4TfmWaveSet;
  targetGeometry: 'flat' | 'curved';
  targetFlaw: ExtendedWeldFlawId | 'sound_weld';
  requiresSparseFiring?: boolean;
  requiresCurvedCal?: boolean;
  objectiveAr: string;
  objectiveEn: string;
  procedureStepsAr: readonly string[];
  procedureStepsEn: readonly string[];
  xpReward: number;
}

export const OMNISCAN_X4_TRAINING_MISSIONS: readonly OmniScanX4TrainingMission[] = [
  {
    id: 'x4_mission_flat_cal',
    titleAr: 'تدريب 1: المعايرة الكاملة لبلوك فلات IIW V1 + 3-Pt TCG',
    titleEn: 'Mission 1: Flat Plate Full Calibration (IIW V1 + 3-Pt TCG)',
    categoryAr: 'معايرة فلات',
    categoryEn: 'Flat Calibration',
    targetTech: 'paut_sscan',
    targetWaveSet: 'TT-T',
    targetGeometry: 'flat',
    targetFlaw: 'root_crack',
    objectiveAr: 'أتمم المعايرة الخمسية على العينة المسطحة (تأخير الويدج، سرعة 3240m/s، موازنة ACG، 3 نقاط TCG عند 80% FSH، ومعايرة Encoder 100mm).',
    objectiveEn: 'Execute all 5 calibration stages on Flat IIW/SDH blocks (Wedge Delay, 3240 m/s Velocity, ACG, 3-Point TCG @ 80% FSH, 100mm Encoder).',
    procedureStepsAr: [
      'اختر عينة فلات (Flat) والويدج القياسي SA12-N55S.',
      'اضبط سرعة القص 3240 m/s وتحقق من قوس R100.',
      'نفّذ ACG لموازنة الزوايا 40°–70° ثم سجّل ثقوب TCG الثلاثة.',
      'حرّك الماسح 100mm لمعايرة النبضات وانقل الضبط للجهاز.',
    ],
    procedureStepsEn: [
      'Select Flat Plate geometry & standard SA12-N55S wedge.',
      'Verify 3240 m/s shear velocity on IIW V1 R100/R200 arcs.',
      'Run ACG across 40°–70° and capture 1/4T, 1/2T, 3/4T SDH TCG.',
      'Run 100mm wheel encoder stroke and transfer calibration to instrument.',
    ],
    xpReward: 150,
  },
  {
    id: 'x4_mission_curved_cal',
    titleAr: 'تدريب 2: معايرة الأنابيب المنحنية OD Ø219mm (فحص الكيرف)',
    titleEn: 'Mission 2: Curved Pipe Ø219mm Calibration (AOD Wedge & ID/OD)',
    categoryAr: 'معايرة كيرف',
    categoryEn: 'Curved Pipe Cal',
    targetTech: 'paut_sscan',
    targetWaveSet: 'TT-T',
    targetGeometry: 'curved',
    targetFlaw: 'lack_of_fusion',
    requiresCurvedCal: true,
    objectiveAr: 'انتقل لمعايرة الكيرف Ø219mm، ركّب ويدج مقوّس AOD لمنع فجوة الهواء، فعّل تعويض انحناء OD/ID، وعاير ثقوب SDH المنحنية.',
    objectiveEn: 'Switch to Curved Pipe Ø219mm, fit an AOD-contoured wedge, turn ON OD/ID Curved Ray-Tracing compensation, and calibrate Curved SDH TCG.',
    procedureStepsAr: [
      'بدّل العينة إلى كيرف OD=219mm في معمل المعايرة.',
      'استبدل الويدج المسطح بويدج AOD مقوّس لإزالة الفجوة الهوائية.',
      'فعّل تعويض انحناء OD/ID لتصحيح مسار الشعاع والـ Skip.',
      'أكمل خطوات TCG والماسح AxSEAM 100mm.',
    ],
    procedureStepsEn: [
      'Switch block geometry to Curved Pipe OD=219mm.',
      'Fit AOD-contoured wedge to eliminate air-gap coupling loss.',
      'Enable OmniScan X4 Curved OD/ID ray-tracing compensation.',
      'Capture 3-Pt Curved SDH TCG & verify AxSEAM 100mm stroke.',
    ],
    xpReward: 200,
  },
  {
    id: 'x4_mission_pci_hook',
    titleAr: 'تدريب 3: كشف الشروخ الدقيقة بتقنية PCI بدون تشبع',
    titleEn: 'Mission 3: Tight Root & Hook Crack Tip Sizing via PCI',
    categoryAr: 'PCI تماسك الطور',
    categoryEn: 'PCI Mode',
    targetTech: 'pci',
    targetWaveSet: 'TT-T',
    targetGeometry: 'curved',
    targetFlaw: 'haz_underbead_crack',
    objectiveAr: 'فعّل وضع PCI مع مسار TT-T لعزل طرف الشرخ العلوي والسفلي بدقة وقياس الارتفاع Δh دون تشبع السعة.',
    objectiveEn: 'Engage Phase Coherence Imaging (PCI) with TT-T wave set to resolve micro-crack tips cleanly without amplitude saturation.',
    procedureStepsAr: [
      'اختر تقنية PCI (Phase Coherence Imaging) من شريط سوفت X4.',
      'اضبط مسار الموجة على TT-T (Self-Tandem).',
      'وجّه عيب شرخ منطقة HAZ أو الجذر وقِس ارتفاع Δh بالـ Calipers.',
    ],
    procedureStepsEn: [
      'Select PCI (Phase Coherence Imaging) in X4 Software mode bar.',
      'Configure wave set to TT-T for clean corner + tip coherence.',
      'Inspect HAZ crack and measure Δh with upper/lower tip dots.',
    ],
    xpReward: 180,
  },
  {
    id: 'x4_mission_tfm_sparse',
    titleAr: 'تدريب 4: تحسين ScanPlan AIM وتفعيل Sparse Firing لسرعة 3×',
    titleEn: 'Mission 4: ScanPlan AIM & TFM Sparse Firing (3x Speed Boost)',
    categoryAr: 'TFM + ScanPlan',
    categoryEn: 'ScanPlan AIM',
    targetTech: 'tfm',
    targetWaveSet: 'TT-T',
    targetGeometry: 'flat',
    targetFlaw: 'lack_of_fusion',
    requiresSparseFiring: true,
    objectiveAr: 'اضبط صندوق ROI حول شطف اللحام فقط، وفعّل تقنية Sparse Firing على omniScan X4 لرفع معدل الإطارات فوق 35 Hz مع تغطية AIM > 90%.',
    objectiveEn: 'Trim the TFM ROI box tightly to the weld bevel and activate Sparse Firing to push acquisition above 35 Hz with >90% AIM coverage.',
    procedureStepsAr: [
      'اختر وضع TFM (Full Matrix Capture).',
      'فعّل مفتاح Sparse Firing في لوحة ScanPlan.',
      'اضبط عرض ROI ≤ 32mm لضمان سرعة مسح عالية > 35 Hz.',
    ],
    procedureStepsEn: [
      'Select TFM (FMC) acquisition technology.',
      'Toggle Sparse Firing ON in the ScanPlan AIM control deck.',
      'Tighten ROI width <= 32mm to push real-time frame rate above 35 Hz.',
    ],
    xpReward: 175,
  },
  {
    id: 'x4_mission_twin_tfm',
    titleAr: 'تدريب 5: الفحص المزدوج Twin TFM/PCI للجدار السميك',
    titleEn: 'Mission 5: Twin TFM/PCI Dual-Probe Heavy-Wall Bevel Scan',
    categoryAr: 'مصفوفتان Twin',
    categoryEn: 'Twin TFM/PCI',
    targetTech: 'twin_tfm_pci',
    targetWaveSet: 'TL-T',
    targetGeometry: 'flat',
    targetFlaw: 'lack_of_fusion',
    objectiveAr: 'استخدم مجسين متقابلين Twin TFM/PCI مع مسار TL-T لإضاءة جانبي شطف اللحام السميك بالكامل وإلغاء المنطقة العمياء.',
    objectiveEn: 'Activate Twin TFM/PCI dual symmetric probes with TL-T wave mode to illuminate vertical bevel walls simultaneously.',
    procedureStepsAr: [
      'اختر تقنية Twin TFM / PCI (مصفوفة يمنى + يسرى).',
      'اضبط مسار الموجة على TL-T (تحويل طولي-قصي).',
      'راقب انعكاس الجدار الأيمن والأيسر في شاشة X4 المتزامنة.',
    ],
    procedureStepsEn: [
      'Switch technology to Twin TFM / PCI (Left + Right Probe).',
      'Set wave set to TL-T for vertical planar wall mode conversion.',
      'Verify symmetric bevel illumination inside the X4 reconstruction view.',
    ],
    xpReward: 190,
  },
  {
    id: 'x4_mission_austenitic_ll',
    titleAr: 'تدريب 6: فحص الستانلس ستيل الأوستنيتي بمسار LL-L (مقاوم للحبيبات)',
    titleEn: 'Mission 6: Austenitic Coarse-Grain Pipe Inspection (LL-L Wave Set)',
    categoryAr: 'ستانلس أستنيتي',
    categoryEn: 'Austenitic L-Wave',
    targetTech: 'tfm',
    targetWaveSet: 'LL-L',
    targetGeometry: 'curved',
    targetFlaw: 'root_crack',
    objectiveAr: 'على أنبوب كيرف من الستانلس ستيل الخشن، فعّل مسار LL-L الطولي مع TFM لتقليل ضجيج الحبيبات والحفاظ على استقامة الشعاع.',
    objectiveEn: 'Switch to pure Longitudinal LL-L TFM on a curved stainless steel pipe weld to suppress grain grass and avoid shear skew.',
    procedureStepsAr: [
      'اختر العينة المنحنية Curved Pipe.',
      'اضبط مسار TFM على LL-L (Longitudinal Only).',
      'تحقق من استقرار الإشارة وانخفاض ضجيج الحبيبات في ScanPlan.',
    ],
    procedureStepsEn: [
      'Set specimen geometry to Curved Pipe.',
      'Select pure Longitudinal wave set LL-L in X4 ScanPlan.',
      'Confirm grain skew immunity and clear root indication.',
    ],
    xpReward: 200,
  },
];

// =============================================================================
// OMNISCAN X4 AR / 3D / 4D / 7D GUIDED PRACTICAL CALIBRATION & COVERAGE EXAMS
// =============================================================================

export interface PautX4PracticalScenario {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  objectiveAr: string;
  objectiveEn: string;
  geometry: 'flat' | 'curved';
  pipeOdMm: number;
  wallThicknessMm: number;
  requiredTech: OmniScanX4TechId;
  requiredWaveSet: OmniScanX4TfmWaveSet;
  requiredWedgeContour: PautWedgeContourType;
  requiresCurvedComp: boolean;
  requiresSparseFiring: boolean;
  targetFlawId: ExtendedWeldFlawId | 'sound_weld';
  targetVerdict: 'ACCEPT' | 'REJECT';
  targetFocusDepthMm: number;
  targetAngleDeg: number;
  recommendedDimensionMode: '3d' | '4d' | 'ar' | '7d';
  xpBase: number;
}

export const PAUT_X4_PRACTICAL_SCENARIOS: readonly PautX4PracticalScenario[] = [
  {
    id: 'paut_prac_flat_iiw_root',
    code: 'EXAM-X4-01 · FLAT ASME VIII',
    titleAr: 'اختبار عملي 1: معايرة فلات IIW V1 وفحص شرخ الجذر بالـ S-Scan + AR/4D',
    titleEn: 'Practical Exam 1: Flat IIW V1 Calibration & Root Crack Sweep (AR/4D)',
    objectiveAr:
      'أكمل معايرة الفلات (ويدج مسطح قياسي، سرعة 3240 m/s، موازنة ACG/3-Pt TCG، إنكودر 100mm)، ثم فعّل العرض المكاني AR/4D وامسح العينة لتحديد شرخ الجذر وإصدار قرار REJECT.',
    objectiveEn:
      'Complete flat IIW/SDH calibration (flat standard wedge, 3240 m/s, ACG/3-Pt TCG, 100mm encoder), enable AR/4D spatial verification, sweep across the weld, and reject the Root Crack.',
    geometry: 'flat',
    pipeOdMm: 219,
    wallThicknessMm: 20,
    requiredTech: 'paut_sscan',
    requiredWaveSet: 'TT-T',
    requiredWedgeContour: 'flat_standard',
    requiresCurvedComp: false,
    requiresSparseFiring: false,
    targetFlawId: 'root_crack',
    targetVerdict: 'REJECT',
    targetFocusDepthMm: 18,
    targetAngleDeg: 55,
    recommendedDimensionMode: 'ar',
    xpBase: 220,
  },
  {
    id: 'paut_prac_curved_od219_lof',
    code: 'EXAM-X4-02 · PIPE Ø219 CURVED',
    titleAr: 'اختبار عملي 2: معايرة أنبوب كيرف Ø219mm (ويدج مقوّس AOD + تعويض OD/ID) وفحص LOF بالـ TFM',
    titleEn: 'Practical Exam 2: Curved Pipe Ø219mm Calibration (AOD Wedge + OD/ID Comp) + TFM',
    objectiveAr:
      'انتقل إلى عينة كيرف Ø219mm، طابق الويدج المقوّس AOD لإزالة الفجوة الهوائية، فعّل تعويض انحناء OD/ID، شغّل تقنية TFM + Sparse Firing، ثم تحقّق عبر 4D/AR وسجّل قرار REJECT لنقص الانصهار.',
    objectiveEn:
      'Configure Curved OD Ø219mm with AOD-contoured wedge, activate OD/ID Curved Compensation, switch to TFM + Sparse Firing, inspect in 4D/AR, and reject Sidewall LOF.',
    geometry: 'curved',
    pipeOdMm: 219,
    wallThicknessMm: 20,
    requiredTech: 'tfm',
    requiredWaveSet: 'TT-T',
    requiredWedgeContour: 'curved_aod_matched',
    requiresCurvedComp: true,
    requiresSparseFiring: true,
    targetFlawId: 'lack_of_fusion',
    targetVerdict: 'REJECT',
    targetFocusDepthMm: 14,
    targetAngleDeg: 60,
    recommendedDimensionMode: '4d',
    xpBase: 260,
  },
  {
    id: 'paut_prac_curved_od114_pci',
    code: 'EXAM-X4-03 · PCI HAZ CRACK',
    titleAr: 'اختبار عملي 3: أنبوب كيرف Ø114mm بتقنية PCI (تماسك الطور) بدون تشبع + 7D',
    titleEn: 'Practical Exam 3: Curved Ø114mm PCI Tight Crack Verification + 7D Twin',
    objectiveAr:
      'عاير أنبوب Ø114mm بسمك 16mm باستخدام ويدج AOD وتعويض الكيرف، فعّل تقنية PCI مع مسار TT-T ومصفوفة 64E لالتقاط طرفي شرخ HAZ بدقة دون تشبع السعة.',
    objectiveEn:
      'Calibrate Curved Ø114mm (16mm wall) with AOD wedge + OD/ID comp, switch to PCI + TT-T (64E/32E) for crisp non-saturated crack tip sizing, and verify in 7D.',
    geometry: 'curved',
    pipeOdMm: 114,
    wallThicknessMm: 16,
    requiredTech: 'pci',
    requiredWaveSet: 'TT-T',
    requiredWedgeContour: 'curved_aod_matched',
    requiresCurvedComp: true,
    requiresSparseFiring: false,
    targetFlawId: 'haz_underbead_crack',
    targetVerdict: 'REJECT',
    targetFocusDepthMm: 13,
    targetAngleDeg: 58,
    recommendedDimensionMode: '7d',
    xpBase: 250,
  },
  {
    id: 'paut_prac_twin_7d_slag',
    code: 'EXAM-X4-04 · TWIN TFM/PCI ACCEPT',
    titleAr: 'اختبار عملي 4: فحص جدار سميك بـ Twin TFM/PCI وتقييم شائبة خبث ≤ 6mm (7D)',
    titleEn: 'Practical Exam 4: Heavy-Wall Twin TFM/PCI Evaluation of Minor Slag (7D)',
    objectiveAr:
      'اضبط الجدار السميك المسطح (24mm) مع Twin TFM/PCI ومسار TL-T، تأكد من إضاءة الشطفين ومن التغطية الكاملة بـ X-Ray Weld & AR HUD، ثم أصدر قرار ACCEPT لمطابقة الكود.',
    objectiveEn:
      'Configure heavy flat wall (24mm) with Twin TFM/PCI & TL-T mode, confirm dual-bevel X-Ray/AR coverage across the weld, and grade isolated minor slag as ACCEPT.',
    geometry: 'flat',
    pipeOdMm: 324,
    wallThicknessMm: 24,
    requiredTech: 'twin_tfm_pci',
    requiredWaveSet: 'TL-T',
    requiredWedgeContour: 'flat_standard',
    requiresCurvedComp: false,
    requiresSparseFiring: false,
    targetFlawId: 'slag_inclusion',
    targetVerdict: 'ACCEPT',
    targetFocusDepthMm: 16,
    targetAngleDeg: 55,
    recommendedDimensionMode: '7d',
    xpBase: 240,
  },
];

export interface PautX4PracticalEvalState {
  geometry: 'flat' | 'curved';
  pipeOdMm: number;
  wallThicknessMm: number;
  wedgeContour: PautWedgeContourType;
  curvedCompensationOn: boolean;
  materialVelocityMs: number;
  stepWedgeDone: boolean;
  stepVelocityDone: boolean;
  stepAcgDone: boolean;
  stepTcgDone: boolean;
  stepEncoderDone: boolean;
  couplantApplied: boolean;
  techId: OmniScanX4TechId;
  waveSet: OmniScanX4TfmWaveSet;
  sparseFiringEnabled: boolean;
  apertureElements: 16 | 32 | 64;
  angleStartDeg: number;
  angleEndDeg: number;
  selectedAngleDeg: number;
  dimensionMode: '3d' | '4d' | 'ar' | '7d';
  arHudVisible: boolean;
  xrayWeldMode: boolean;
  time4dProgress01: number;
  scanPathCoveragePct: number; // 0..100 based on encoder Y / index sweep visited buckets
  flawId: ExtendedWeldFlawId | 'sound_weld';
  traineeVerdict: 'ACCEPT' | 'REJECT';
}

export interface PautX4PracticalStepStatus {
  id: string;
  passed: boolean;
  weightPct: number;
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
  hintAr: string;
  hintEn: string;
}

export interface PautX4PracticalEvalResult {
  steps: PautX4PracticalStepStatus[];
  stepsPassedCount: number;
  calibrationQualityPct: number;
  coverageAccuracyPct: number;
  spatialVerificationPct: number;
  overallScorePct: number;
  passed: boolean;
  verdictMatched: boolean;
  tierLabelAr: string;
  tierLabelEn: string;
  xpAwarded: number;
  summaryFeedbackAr: string;
  summaryFeedbackEn: string;
}

export function evaluatePautX4PracticalExam(
  scenario: PautX4PracticalScenario,
  state: PautX4PracticalEvalState
): PautX4PracticalEvalResult {
  const calMetrics = evaluateOmniScanX4Calibration({
    mode: state.geometry,
    blockType: state.geometry === 'curved' ? 'curved_pipe_sdh' : 'flat_iiw_v1',
    pipeOdMm: state.pipeOdMm,
    wallThicknessMm: state.wallThicknessMm,
    beamAngleDeg: state.selectedAngleDeg,
    materialVelocityMs: state.materialVelocityMs,
    scanAxis: 'circumferential',
    wedgeContour: state.wedgeContour,
    scannerType: state.geometry === 'curved' ? 'axseam' : 'manual_wheel',
    curvedCompensationOn: state.curvedCompensationOn,
    stepWedgeDone: state.stepWedgeDone,
    stepVelocityDone: state.stepVelocityDone,
    stepAcgDone: state.stepAcgDone,
    stepTcgDone: state.stepTcgDone,
    stepEncoderDone: state.stepEncoderDone,
  });

  const scanPlanMetrics = evaluateOmniScanX4ScanPlan({
    techId: state.techId,
    waveSet: state.waveSet,
    roiWidthMm: 28,
    roiHeightMm: Math.min(26, state.wallThicknessMm + 2),
    sparseFiringEnabled: state.sparseFiringEnabled,
    apertureElements: state.apertureElements,
    specimenGeometry: state.geometry,
    pipeOdMm: state.pipeOdMm,
    wallThicknessMm: state.wallThicknessMm,
    flawId: state.flawId,
  });

  const geoOk =
    state.geometry === scenario.geometry &&
    (scenario.geometry === 'flat' || Math.abs(state.pipeOdMm - scenario.pipeOdMm) <= 15);
  const wedgeOk = state.wedgeContour === scenario.requiredWedgeContour && calMetrics.isContouredMatch;
  const curvedCompOk = !scenario.requiresCurvedComp || state.curvedCompensationOn;
  const step1Passed = geoOk && wedgeOk && curvedCompOk;

  const expectedVel = state.waveSet === 'LL-L' ? 5920 : 3240;
  const velOk = Math.abs(state.materialVelocityMs - expectedVel) <= 90;
  const step2Passed = state.stepWedgeDone && state.stepVelocityDone && velOk;

  const step3Passed = state.stepAcgDone && state.stepTcgDone;
  const step4Passed = state.stepEncoderDone && state.couplantApplied;

  const techOk = state.techId === scenario.requiredTech;
  const waveOk = state.waveSet === scenario.requiredWaveSet;
  const sparseOk = !scenario.requiresSparseFiring || state.sparseFiringEnabled;
  const fanSpanDeg = Math.max(0, state.angleEndDeg - state.angleStartDeg);
  const scanCoverageClamped = Math.max(0, Math.min(100, Math.round(state.scanPathCoveragePct)));
  const fanCoverageOk = fanSpanDeg >= 20 && state.angleStartDeg <= 45 && state.angleEndDeg >= 65;

  const spatialActiveCount =
    (state.arHudVisible ? 1 : 0) +
    (state.xrayWeldMode ? 1 : 0) +
    (state.dimensionMode === 'ar' || state.dimensionMode === '4d' || state.dimensionMode === '7d' ? 1 : 0) +
    (state.time4dProgress01 >= 0.2 ? 1 : 0);
  const step5Passed = spatialActiveCount >= 2 && techOk && waveOk && sparseOk;

  const verdictMatched = state.traineeVerdict === scenario.targetVerdict;
  const flawTargetMatched = state.flawId === scenario.targetFlawId;
  const step6Passed = fanCoverageOk && scanCoverageClamped >= 70 && flawTargetMatched && verdictMatched;

  // Sub-scores (0..100)
  const calibrationQualityPct = Math.round(
    (geoOk ? 15 : 0) +
      (wedgeOk ? 20 : 0) +
      (curvedCompOk ? 15 : 0) +
      (state.stepWedgeDone ? 10 : 0) +
      (state.stepVelocityDone && velOk ? 15 : 0) +
      (state.stepAcgDone ? 10 : 0) +
      (state.stepTcgDone ? 10 : 0) +
      (state.stepEncoderDone ? 5 : 0)
  );

  const coverageAccuracyPct = Math.round(
    (fanCoverageOk ? 25 : Math.round(Math.min(25, fanSpanDeg))) +
      Math.round((scanCoverageClamped / 100) * 35) +
      Math.round((scanPlanMetrics.aimCoveragePct / 100) * 25) +
      (state.couplantApplied ? 15 : 0)
  );

  const spatialVerificationPct = Math.min(
    100,
    Math.round(
      (state.arHudVisible ? 30 : 0) +
        (state.xrayWeldMode ? 25 : 0) +
        (state.dimensionMode === 'ar' || state.dimensionMode === '4d' || state.dimensionMode === '7d'
          ? 25
          : 10) +
        (state.time4dProgress01 >= 0.2 ? 20 : 0)
    )
  );

  const techAndVerdictScorePct = Math.round(
    (techOk ? 30 : 0) +
      (waveOk ? 20 : 0) +
      (sparseOk ? 15 : 0) +
      (flawTargetMatched ? 10 : 0) +
      (verdictMatched ? 25 : 0)
  );

  const overallScorePct = Math.min(
    100,
    Math.round(
      calibrationQualityPct * 0.38 +
        coverageAccuracyPct * 0.30 +
        spatialVerificationPct * 0.14 +
        techAndVerdictScorePct * 0.18
    )
  );

  const steps: PautX4PracticalStepStatus[] = [
    {
      id: 'step_geometry_wedge',
      passed: step1Passed,
      weightPct: 20,
      titleAr: '1. مطابقة الهندسة (فلات/كيرف) والويدج وتعويض OD/ID',
      titleEn: '1. Geometry, Wedge Contour & OD/ID Curved Compensation',
      detailAr: `الهندسة: ${state.geometry.toUpperCase()} · الفقد الهوائي: -${calMetrics.couplantLossDb}dB · انحراف العمق: ±${calMetrics.uncompensatedDepthErrorMm}mm`,
      detailEn: `Geometry: ${state.geometry.toUpperCase()} · Air gap loss: -${calMetrics.couplantLossDb}dB · Depth drift: ±${calMetrics.uncompensatedDepthErrorMm}mm`,
      hintAr:
        scenario.geometry === 'curved'
          ? `اختر عينة كيرف OD=${scenario.pipeOdMm}mm + ويدج AOD مقوّس + فعّل تعويض انحناء OD/ID.`
          : 'اختر العينة المسطحة Flat والويدج القياسي Flat Standard.',
      hintEn:
        scenario.geometry === 'curved'
          ? `Select Curved OD=${scenario.pipeOdMm}mm + AOD-contoured wedge + turn OD/ID Compensation ON.`
          : 'Select Flat plate geometry and Flat Standard wedge.',
    },
    {
      id: 'step_velocity_delay',
      passed: step2Passed,
      weightPct: 15,
      titleAr: '2. معايرة تأخير الويدج والسرعة الصوتية (3240 / 5920 m/s)',
      titleEn: '2. Wedge Delay & Material Velocity Calibration',
      detailAr: `السرعة الحالية: ${state.materialVelocityMs} m/s (المطلوب ${expectedVel} m/s)`,
      detailEn: `Velocity: ${state.materialVelocityMs} m/s (Target ${expectedVel} m/s)`,
      hintAr: 'نفّذ خطوتي Wedge Delay ثم Velocity Verification بالسرعة المناسبة.',
      hintEn: 'Run Wedge Delay & Material Velocity Verification.',
    },
    {
      id: 'step_acg_tcg',
      passed: step3Passed,
      weightPct: 18,
      titleAr: '3. موازنة الزوايا ACG ومنحنى 3-Point Auto-TCG (80% FSH)',
      titleEn: '3. ACG Equalization & 3-Point TCG Curve (80% FSH)',
      detailAr: `نقاط TCG: ${calMetrics.tcgDepthsMm.join(' / ')} mm · تشتت الزوايا ±${calMetrics.acgSpreadDb}dB`,
      detailEn: `TCG Depths: ${calMetrics.tcgDepthsMm.join(' / ')} mm · ACG ±${calMetrics.acgSpreadDb}dB`,
      hintAr: 'نفّذ خطوة موازنة ACG ثم سجّل نقاط TCG الثلاثة عند 80% FSH.',
      hintEn: 'Execute ACG Equalization and build the 3-Point TCG curve.',
    },
    {
      id: 'step_encoder_couplant',
      passed: step4Passed,
      weightPct: 12,
      titleAr: '4. معايرة عجلة Encoder 100mm وتطبيق سائل الكابلنت',
      titleEn: '4. 100mm Wheel Encoder Calibration & Active Couplant',
      detailAr: `الكابلنت: ${state.couplantApplied ? 'مفعّل ✓' : 'مفقود!'} · الإنكودر: ${calMetrics.encoderStrokeMeasuredMm}mm`,
      detailEn: `Couplant: ${state.couplantApplied ? 'Active ✓' : 'Dry!'} · Encoder: ${calMetrics.encoderStrokeMeasuredMm}mm`,
      hintAr: 'أكمل معايرة الإنكودر 100mm وتأكد من تفعيل سائل الكابلنت.',
      hintEn: 'Calibrate 100mm encoder stroke and verify couplant gel is applied.',
    },
    {
      id: 'step_ar_4d_tech',
      passed: step5Passed,
      weightPct: 18,
      titleAr: '5. إعداد تقنية X4 (TFM/PCI) + التحقق المكاني بالواقع المعزز AR/4D/7D',
      titleEn: '5. X4 Tech Mode (TFM/PCI) & AR/4D/7D Spatial Hologram Inspection',
      detailAr: `التقنية: ${state.techId.toUpperCase()} (${state.waveSet}) · العرض: ${state.dimensionMode.toUpperCase()} · AR HUD: ${state.arHudVisible ? 'ON' : 'OFF'}`,
      detailEn: `Mode: ${state.techId.toUpperCase()} (${state.waveSet}) · Spatial: ${state.dimensionMode.toUpperCase()} · AR HUD: ${state.arHudVisible ? 'ON' : 'OFF'}`,
      hintAr: `اضبط التقنية إلى ${scenario.requiredTech.toUpperCase()} (${scenario.requiredWaveSet})${scenario.requiresSparseFiring ? ' + Sparse Firing' : ''}، وفعّل AR HUD أو X-Ray في المشهد 4D/AR.`,
      hintEn: `Set mode to ${scenario.requiredTech.toUpperCase()} (${scenario.requiredWaveSet})${scenario.requiresSparseFiring ? ' + Sparse Firing' : ''}, and verify AR HUD / X-Ray inside 4D/AR view.`,
    },
    {
      id: 'step_coverage_verdict',
      passed: step6Passed,
      weightPct: 17,
      titleAr: '6. دقة التغطية الميدانية والزوايا + قرار الكود النهائي',
      titleEn: '6. Sweep Coverage Accuracy, Angle Fan & Final Code Verdict',
      detailAr: `التغطية: ${scanCoverageClamped}% · المروحة ${state.angleStartDeg}°–${state.angleEndDeg}° · قرارك: ${state.traineeVerdict}`,
      detailEn: `Sweep: ${scanCoverageClamped}% · Fan ${state.angleStartDeg}°–${state.angleEndDeg}° · Verdict: ${state.traineeVerdict}`,
      hintAr: `امسح العينة أفقياً لتصل التغطية ≥70% بزوايا ${state.angleStartDeg <= 45 && state.angleEndDeg >= 65 ? '✓' : '40°–70°'}، وحمّل العيب المستهدف مع قرار ${scenario.targetVerdict}.`,
      hintEn: `Sweep specimen index/encoder >= 70% coverage with 40°–70° laws, inspect target flaw, and submit ${scenario.targetVerdict}.`,
    },
  ];

  const stepsPassedCount = steps.filter((s) => s.passed).length;
  const passed = overallScorePct >= 75 && calibrationQualityPct >= 70 && verdictMatched;
  const tierLabelAr =
    overallScorePct >= 90 && passed
      ? 'امتياز ميداني Level III ✓'
      : passed
      ? 'ناجح معتمد Level II ✓'
      : 'يحتاج إعادة معايرة واستكمال التغطية';
  const tierLabelEn =
    overallScorePct >= 90 && passed
      ? 'Level III Excellence ✓'
      : passed
      ? 'Level II Certified Pass ✓'
      : 'Recalibration / Coverage Incomplete';

  const xpAwarded = passed ? Math.round(scenario.xpBase * (overallScorePct / 100)) : Math.round(overallScorePct * 0.4);

  const summaryFeedbackAr = passed
    ? `تقييم ممتاز (${overallScorePct}%): جودة المعايرة ${calibrationQualityPct}% ودقة التغطية ${coverageAccuracyPct}% والتحقق المكاني AR/4D/7D ${spatialVerificationPct}% مع قرار كود صحيح (${state.traineeVerdict}).`
    : `الدرجة الحالية ${overallScorePct}% — جودة المعايرة ${calibrationQualityPct}%، التغطية ${coverageAccuracyPct}%. أكمل الخطوات المميزة بعلامة تنبيه ثم أعد الاعتماد.`;

  const summaryFeedbackEn = passed
    ? `Passed (${overallScorePct}%): Calibration quality ${calibrationQualityPct}%, scan coverage ${coverageAccuracyPct}%, AR/4D/7D spatial ${spatialVerificationPct}%, with accurate ${state.traineeVerdict} code call.`
    : `Current score ${overallScorePct}% (Cal ${calibrationQualityPct}%, Coverage ${coverageAccuracyPct}%). Resolve flagged steps and re-submit.`;

  return {
    steps,
    stepsPassedCount,
    calibrationQualityPct,
    coverageAccuracyPct,
    spatialVerificationPct,
    overallScorePct,
    passed,
    verdictMatched,
    tierLabelAr,
    tierLabelEn,
    xpAwarded,
    summaryFeedbackAr,
    summaryFeedbackEn,
  };
}

// =============================================================================
// COMPREHENSIVE PHASED ARRAY WEDGE CATALOG (TYPES, PHYSICS & FIELD USES)
// =============================================================================

export type PautWedgeCategoryId =
  | 'all'
  | 'angle_shear'
  | 'straight_zero'
  | 'curved_aod_cod'
  | 'special_ht_ihc_dma';

export type PautWedgeId =
  | 'SA1-N60S'
  | 'SA2-N55S'
  | 'SA10-N45S'
  | 'SA12-N55S'
  | 'SA15-N60S'
  | 'SA12-0L'
  | 'SA12-N55S-AOD'
  | 'SA12-N55S-COD'
  | 'SA32-N55S-ULTEM'
  | 'SA12-N55S-IHC'
  | 'DMA-DLA-TRL';

export interface PautWedgeSpec {
  id: PautWedgeId;
  seriesCode: string;
  category: Exclude<PautWedgeCategoryId, 'all'>;
  nameAr: string;
  nameEn: string;
  waveMode: 'shear' | 'longitudinal';
  nominalAngleDeg: number;
  sweepRangeDeg: [number, number];
  incidentAngleDeg: number;
  wedgeMaterial: string;
  wedgeVelocityMs: number;
  wedgeDelayUs: number;
  maxTempC: number;
  contourType: PautWedgeContourType;
  targetGeometry: 'flat' | 'curved';
  scanLawMode: 'sectorial' | 'linear';
  compatibleProbeKit: '5L64_A12' | '10L32_A15' | '225L16_A10';
  featuresBadgeAr: string;
  featuresBadgeEn: string;
  descriptionAr: string;
  descriptionEn: string;
  applicationsAr: readonly string[];
  applicationsEn: readonly string[];
  calibrationTipAr: string;
  calibrationTipEn: string;
}

export const PAUT_WEDGE_CATALOG: readonly PautWedgeSpec[] = [
  {
    id: 'SA12-N55S',
    seriesCode: 'SA12 · REXOLITE 55° S',
    category: 'angle_shear',
    nameAr: 'ويدج قياسي مائل SA12-N55S (الأكثر انتشاراً للحامات)',
    nameEn: 'Standard Angle Shear Wedge SA12-N55S (Workhorse Weld Wedge)',
    waveMode: 'shear',
    nominalAngleDeg: 55,
    sweepRangeDeg: [40, 70],
    incidentAngleDeg: 36.2,
    wedgeMaterial: 'Rexolite® 1422',
    wedgeVelocityMs: 2330,
    wedgeDelayUs: 2.4,
    maxTempC: 60,
    contourType: 'flat_standard',
    targetGeometry: 'flat',
    scanLawMode: 'sectorial',
    compatibleProbeKit: '5L64_A12',
    featuresBadgeAr: 'الأكثر استخداماً · V1/SDH',
    featuresBadgeEn: 'ASME/AWS Standard',
    descriptionAr:
      'العمود الفقري لفحص اللحامات بالمصفوفات الطورية مع حساس 5L64-A12؛ يحول الموجة من الريكسوليت إلى موجة قصية بزاوية مركزية 55° ومسح مروحي 40°–70°.',
    descriptionEn:
      'Industry-standard Rexolite wedge paired with 5L64-A12 probes; generates a crisp 55° central shear wave sweeping 40°–70° across weld bevels.',
    applicationsAr: [
      'فحص لحامات الألواح والغلايات الكربونية بسمك 12–40 مم طبقاً لـ ASME VIII و AWS D1.1',
      'كشف شروخ الجذر، عدم الانصهار الجانبي LOF، والشوائب الخبثية عبر المسار المباشر والمنعكس 1T/2T',
    ],
    applicationsEn: [
      'Carbon steel butt-weld inspection (12–40 mm) under ASME Sec VIII & AWS D1.1',
      'Detecting root cracks, sidewall lack of fusion, and slag via Leg 1 & Leg 2 skips',
    ],
    calibrationTipAr: 'عاير تأخير الويدج على قوس R100 ببلوك IIW V1 ثم ساوي 3 نقاط TCG عند 80% FSH.',
    calibrationTipEn: 'Calibrate wedge delay on IIW V1 R100 arc, then equalize 3-pt SDH TCG at 80% FSH.',
  },
  {
    id: 'SA15-N60S',
    seriesCode: 'SA15 · MINI-ANGLE 60° S',
    category: 'angle_shear',
    nameAr: 'ويدج مدمج عالي الدقة SA15-N60S (للسماكات الرقيقة)',
    nameEn: 'Compact High-Res Shear Wedge SA15-N60S (Thin-Wall Precision)',
    waveMode: 'shear',
    nominalAngleDeg: 60,
    sweepRangeDeg: [45, 72],
    incidentAngleDeg: 38.7,
    wedgeMaterial: 'Rexolite® 1422',
    wedgeVelocityMs: 2330,
    wedgeDelayUs: 1.9,
    maxTempC: 60,
    contourType: 'flat_standard',
    targetGeometry: 'flat',
    scanLawMode: 'sectorial',
    compatibleProbeKit: '10L32_A15',
    featuresBadgeAr: 'مساحة ملامسة صغيرة · 10MHz',
    featuresBadgeEn: 'Small Footprint · 10 MHz',
    descriptionAr:
      'ويدج قصير القاعدة مخصص لحساس 10L32-A15 لتقليل المسافة العمياء (Dead Zone) والوصول للأكتاف القريبة من تاج اللحام أو الجدران الرقيقة.',
    descriptionEn:
      'Low-profile short-footprint wedge paired with 10L32-A15 probes, ideal when weld crowns or tight pipe fittings restrict probe approach distance.',
    applicationsAr: [
      'المواسير رقيقة الجدار (5–14 مم) والوصلات ذات الأكتاف الضيقة',
      'تحجيم أطراف الشروخ الدقيقة بطريقة حيود الأطراف Tip Diffraction Δh',
    ],
    applicationsEn: [
      'Thin-wall piping (5–14 mm) and narrow access weld crowns',
      'High-resolution crack tip diffraction sizing (Δh calipers)',
    ],
    calibrationTipAr: 'انتبه لقصر مسار الريكسوليت (1.9 µs)؛ عاير السرعة أولاً على سمك قريب من الشغل.',
    calibrationTipEn: 'Low internal delay (1.9 µs); verify material velocity on a matching thin reference block.',
  },
  {
    id: 'SA10-N45S',
    seriesCode: 'SA10 · DEEP PENETRATION 45° S',
    category: 'angle_shear',
    nameAr: 'ويدج السماكات الثقيلة SA10-N45S (اختراق عميق 2.25MHz)',
    nameEn: 'Heavy-Wall Penetration Wedge SA10-N45S (2.25 MHz)',
    waveMode: 'shear',
    nominalAngleDeg: 45,
    sweepRangeDeg: [35, 65],
    incidentAngleDeg: 30.8,
    wedgeMaterial: 'Rexolite® 1422',
    wedgeVelocityMs: 2330,
    wedgeDelayUs: 3.1,
    maxTempC: 60,
    contourType: 'flat_standard',
    targetGeometry: 'flat',
    scanLawMode: 'sectorial',
    compatibleProbeKit: '225L16_A10',
    featuresBadgeAr: 'اختراق ثقيل > 40 مم',
    featuresBadgeEn: 'Thick Section > 40 mm',
    descriptionAr:
      'مخصص لحساسات 2.25MHz الكبيرة لاختراق الجدران السميكة وتخفيض التوهين في المعادن المشتتة للصوت.',
    descriptionEn:
      'Large aperture low-frequency 2.25 MHz Rexolite wedge delivering strong deep-section energy for heavy pressure vessels.',
    applicationsAr: [
      'أوعية الضغط الثقيلة واللحامات بسمك 35–100 مم',
      'فحص الفولاذ منخفض السبائك والحديد المصبوب عالي التوهين',
    ],
    applicationsEn: [
      'Thick pressure vessel and nozzle welds (35–100 mm)',
      'Attenuative alloy steels requiring maximum acoustic throughput',
    ],
    calibrationTipAr: 'استخدم 64 أو 32 عنصر لتقوية المجال القريب N مع بؤرة عميقة > 25 مم.',
    calibrationTipEn: 'Pair with maximum active aperture to extend Near Field N when focusing past 25 mm depth.',
  },
  {
    id: 'SA1-N60S',
    seriesCode: 'SA1 · SUB-MINIATURE 60° S',
    category: 'angle_shear',
    nameAr: 'ويدج مصغر جداً SA1-N60S (الأماكن المحصورة والتوربينات)',
    nameEn: 'Sub-Miniature Wedge SA1-N60S (Tight Clearances / Boiler Tubes)',
    waveMode: 'shear',
    nominalAngleDeg: 60,
    sweepRangeDeg: [45, 70],
    incidentAngleDeg: 38.7,
    wedgeMaterial: 'Rexolite® 1422',
    wedgeVelocityMs: 2330,
    wedgeDelayUs: 1.6,
    maxTempC: 60,
    contourType: 'flat_standard',
    targetGeometry: 'flat',
    scanLawMode: 'sectorial',
    compatibleProbeKit: '10L32_A15',
    featuresBadgeAr: 'أصغر عرض للمسح اليدوي',
    featuresBadgeEn: 'Ultra-Compact Clearance',
    descriptionAr:
      'أصغر ويدج مائل من سلسلة SA صُمم للدخول بين أنابيب الغلايات المتقاربة واللحامات المجاورة للفلانشات.',
    descriptionEn:
      'Smallest footprint SA angle-beam wedge engineered for boiler waterwall tubes and flange-to-pipe clearance bottlenecks.',
    applicationsAr: [
      'أنابيب الغلايات (Boiler Tubes) ذات المسافات الضيقة',
      'اللحامات القريبة من الكيعان والفلانشات حيث لا تتسع الماسحات',
    ],
    applicationsEn: [
      'Tight-pitch boiler tubes and condenser headers',
      'Socket/flange welds with minimal probe standoff room',
    ],
    calibrationTipAr: 'استخدم كابلنت جيل كثيف وثبت اليد جيداً لعدم تأرجح الويدج الصغير.',
    calibrationTipEn: 'Use viscous gel couplant and maintain steady perpendicular hand pressure.',
  },
  {
    id: 'SA2-N55S',
    seriesCode: 'SA2 · COMPACT WELD 55° S',
    category: 'angle_shear',
    nameAr: 'ويدج اللحام المدمج SA2-N55S (توازن بين الحجم والقوة)',
    nameEn: 'Compact Weld Wedge SA2-N55S (Versatile Field Pipe Wedge)',
    waveMode: 'shear',
    nominalAngleDeg: 55,
    sweepRangeDeg: [40, 70],
    incidentAngleDeg: 36.2,
    wedgeMaterial: 'Rexolite® 1422',
    wedgeVelocityMs: 2330,
    wedgeDelayUs: 2.0,
    maxTempC: 60,
    contourType: 'flat_standard',
    targetGeometry: 'flat',
    scanLawMode: 'sectorial',
    compatibleProbeKit: '5L64_A12',
    featuresBadgeAr: 'متوازن للمواسير الصغيرة',
    featuresBadgeEn: 'Small-Bore Versatile',
    descriptionAr:
      'يجمع بين زاوية 55° القياسية وطول قاعدة مضغوط ليُلائم مواسير 2 إلى 6 بوصة دون فقدان عرض الحزمة.',
    descriptionEn:
      'Bridges compact clearance and full 55° shear coverage for 2-inch to 6-inch process pipe welds.',
    applicationsAr: [
      'لحامات خطوط العمليات 2"–6" عند عدم توافر مسافة X0 كبيرة',
      'فحوصات التآكل الموضعي تحت العزل والتصليحات السريعة',
    ],
    applicationsEn: [
      'Small-to-medium process piping welds (2"–6" NPS)',
      'Limited index-offset pipe-to-elbow welds',
    ],
    calibrationTipAr: 'تأكد من ضبط إزاحة X0 بدقة في صفحة Probe & Part لتطابق قاعدة SA2 القصيرة.',
    calibrationTipEn: 'Enter the exact SA2 short front-face X0 offset in Probe & Part before scanning.',
  },
  {
    id: 'SA12-0L',
    seriesCode: 'SA12-0L · STRAIGHT BEAM 0° L',
    category: 'straight_zero',
    nameAr: 'ويدج مستقيم صفر درجة SA12-0L (فحص التآكل والتورق E-Scan)',
    nameEn: 'Zero-Degree Straight-Beam Wedge SA12-0L (Corrosion & Lamination E-Scan)',
    waveMode: 'longitudinal',
    nominalAngleDeg: 0,
    sweepRangeDeg: [0, 15],
    incidentAngleDeg: 0,
    wedgeMaterial: 'Rexolite® 1422 (Flat Delay)',
    wedgeVelocityMs: 2330,
    wedgeDelayUs: 2.8,
    maxTempC: 60,
    contourType: 'flat_standard',
    targetGeometry: 'flat',
    scanLawMode: 'linear',
    compatibleProbeKit: '5L64_A12',
    featuresBadgeAr: 'موجة طولية 0° · خريطة C-Scan',
    featuresBadgeEn: '0° Linear E-Scan · 5920 m/s',
    descriptionAr:
      'ويدج مستقيم 0° يُدخل الموجات الطولية عمودياً على السطح لتشغيل المسح الخطي E-Scan ورسم خرائط التآكل وتحديد التورق (Lamination).',
    descriptionEn:
      'Flat zero-degree Rexolite delay line launching vertical longitudinal beams for rapid electronic Linear E-Scan thickness & lamination C-Scan mapping.',
    applicationsAr: [
      'تحديد التآكل الداخلي وتآكل الجدار (Corrosion Mapping C-Scan) قبل فحص اللحام',
      'اكتشاف شروخ التورق (Base Metal Lamination) في منطقة HAZ',
    ],
    applicationsEn: [
      'High-speed E-Scan wall-thickness corrosion C-Scan mapping',
      'Pre-weld HAZ delamination & inclusion screening before angle scanning',
    ],
    calibrationTipAr: 'بدّل وضع الموجة إلى Longitudinal (5920 m/s) ووضع المسح إلى Linear E-Scan.',
    calibrationTipEn: 'Switch Wave Mode to Longitudinal (5920 m/s) and Scan Law to Linear E-Scan.',
  },
  {
    id: 'SA12-N55S-AOD',
    seriesCode: 'AOD · AXIAL OD CONTOURED',
    category: 'curved_aod_cod',
    nameAr: 'ويدج مقوّس محوري AOD (للحامات الدائرية Girth Welds)',
    nameEn: 'AOD Contoured Wedge (Axial Curvature for Circumferential Pipe Welds)',
    waveMode: 'shear',
    nominalAngleDeg: 55,
    sweepRangeDeg: [40, 70],
    incidentAngleDeg: 36.2,
    wedgeMaterial: 'Machined Contoured Rexolite',
    wedgeVelocityMs: 2330,
    wedgeDelayUs: 2.65,
    maxTempC: 60,
    contourType: 'curved_aod_matched',
    targetGeometry: 'curved',
    scanLawMode: 'sectorial',
    compatibleProbeKit: '5L64_A12',
    featuresBadgeAr: 'يطابق قطر الأنبوب OD · يمنع الفجوة',
    featuresBadgeEn: 'Zero Air-Gap Pipe Fit',
    descriptionAr:
      'قاعدة مقعّرة مخرطة بدقة لتطابق انحناء السطح الخارجي للأنبوب عند المسح حول اللحام الدائري (Girth Weld) وإزالة فجوة الهواء Sagitta.',
    descriptionEn:
      'Precision-machined saddle curvature matching the pipe Outer Diameter (OD) along the axial probe length for zero-gap acoustic coupling on girth welds.',
    applicationsAr: [
      'فحص اللحامات الدائرية لخطوط الأنابيب Ø114 إلى Ø324 مم بدون فقد إشارة dB',
      'العمل مع ماسحات AxSEAM و COBRA الآلية حول المحيط',
    ],
    applicationsEn: [
      'Pipeline girth welds Ø114–Ø324 mm without sagitta couplant loss',
      'Mandatory match with AxSEAM™ / COBRA™ circumferential pipe scanners',
    ],
    calibrationTipAr: 'فعّل تعويض انحناء OD/ID داخل OmniScan X4 واستخدم بلوك SDH مقوّس مطابق للقطر.',
    calibrationTipEn: 'Activate Curved OD/ID ray-tracing in OmniScan X4 and calibrate on matching Curved SDH block.',
  },
  {
    id: 'SA12-N55S-COD',
    seriesCode: 'COD · CIRCUMFERENTIAL CONTOURED',
    category: 'curved_aod_cod',
    nameAr: 'ويدج مقوّس محيطي COD (للحامات الطولية Long-Seam Pipe Welds)',
    nameEn: 'COD Contoured Wedge (Circumferential Curvature for Long-Seam Welds)',
    waveMode: 'shear',
    nominalAngleDeg: 55,
    sweepRangeDeg: [40, 70],
    incidentAngleDeg: 36.2,
    wedgeMaterial: 'Machined Contoured Rexolite',
    wedgeVelocityMs: 2330,
    wedgeDelayUs: 2.75,
    maxTempC: 60,
    contourType: 'curved_aod_matched',
    targetGeometry: 'curved',
    scanLawMode: 'sectorial',
    compatibleProbeKit: '5L64_A12',
    featuresBadgeAr: 'لحامات ERW / SAW الطولية',
    featuresBadgeEn: 'Long-Seam & Nozzle OD',
    descriptionAr:
      'تقوس جانبي عرضي يجعل مقدمة الويدج تعانق محيط الأنبوب أثناء المسح الموازي للحام الطولي (Long-Seam / ERW Hook Cracks).',
    descriptionEn:
      'Laterally contoured curved wedge shaped so beams shoot circumferentially into longitudinal pipe seam welds and ERW fusion zones.',
    applicationsAr: [
      'فحص اللحامات الطولية ERW / SAW واكتشاف شروخ الخطاف Hook Cracks',
      'تطبيقات مسح التآكل المحيطي على الأسطوانات والأوعية المضغوطة',
    ],
    applicationsEn: [
      'ERW / SAW longitudinal seam inspection and Hook Crack detection',
      'Circumferential ray-tracing across cylindrical boiler drums',
    ],
    calibrationTipAr: 'اضبط محور المسح على Circumferential (محيطي) وتحقق من تعديل مسافة 1T/2T Skip.',
    calibrationTipEn: 'Set Scan Axis to Circumferential in Calibration Wizard to compensate inner wall arc skip.',
  },
  {
    id: 'SA32-N55S-ULTEM',
    seriesCode: 'SA32 · HIGH-TEMP ULTEM™ 150°C',
    category: 'special_ht_ihc_dma',
    nameAr: 'ويدج حراري ULTEM™ عالي الحرارة (حتى 150°C)',
    nameEn: 'High-Temperature ULTEM™ Wedge SA32-N55S (Up to 150°C In-Service)',
    waveMode: 'shear',
    nominalAngleDeg: 55,
    sweepRangeDeg: [40, 68],
    incidentAngleDeg: 38.0,
    wedgeMaterial: 'ULTEM™ PEI Polymer',
    wedgeVelocityMs: 2480,
    wedgeDelayUs: 2.9,
    maxTempC: 150,
    contourType: 'flat_standard',
    targetGeometry: 'flat',
    scanLawMode: 'sectorial',
    compatibleProbeKit: '5L64_A12',
    featuresBadgeAr: 'مقاوم للحرارة 150°C · خطوط شغالة',
    featuresBadgeEn: '150°C Continuous Thermal',
    descriptionAr:
      'مصنوع من بوليمر ULTEM المقاوم للانصهار بدل الريكسوليت القياسي، ما يتيح الفحص أثناء التشغيل (In-Service) حتى 150°C.',
    descriptionEn:
      'Constructed from thermally stable ULTEM™ PEI resin instead of Rexolite, permitting continuous weld inspection on hot in-service lines up to 150°C.',
    applicationsAr: [
      'فحص خطوط البخار والمصافي الساخنة بدون إيقاف الوحدة (On-Stream NDT)',
      'رصد نمو شروخ HTHA والإجهاد الحراري أثناء التشغيل',
    ],
    applicationsEn: [
      'On-stream steam pipe & refinery unit inspection without shutdown',
      'High-temperature HTHA and thermal fatigue crack monitoring',
    ],
    calibrationTipAr: 'لاحظ تغير سرعة الويدج (2480 m/s) وتغير زاوية الانكسار عند ارتفاع الحرارة؛ أعد المعايرة على بلوك ساخن إن أمكن.',
    calibrationTipEn: 'Account for ULTEM acoustic velocity (2480 m/s) and thermal velocity shift at elevated part temps.',
  },
  {
    id: 'SA12-N55S-IHC',
    seriesCode: 'SA12-IHC · IRRIGATION & CARBIDE',
    category: 'special_ht_ihc_dma',
    nameAr: 'ويدج الماسحات الآلية IHC (فتحات مياه + مسامير تثبيت + كربيد)',
    nameEn: 'Scanner-Ready IHC Wedge (Irrigation + Mounting Holes + Carbide Wear Pins)',
    waveMode: 'shear',
    nominalAngleDeg: 55,
    sweepRangeDeg: [40, 70],
    incidentAngleDeg: 36.2,
    wedgeMaterial: 'Rexolite® + Tungsten Carbide Pins',
    wedgeVelocityMs: 2330,
    wedgeDelayUs: 2.4,
    maxTempC: 60,
    contourType: 'curved_aod_matched',
    targetGeometry: 'curved',
    scanLawMode: 'sectorial',
    compatibleProbeKit: '5L64_A12',
    featuresBadgeAr: 'IHC: ري مستمر + مقاومة تآكل',
    featuresBadgeEn: 'IHC: Irrigation + Carbide',
    descriptionAr:
      'مزود بقنوات حقن ماء مستمرة (Irrigation)، ثقوب تثبيت للماسح (Holes)، ودبابيس كربيد التنجستن (Carbide) لمنع تآكل الويدج أثناء المسح الآلي الطويل.',
    descriptionEn:
      'Engineered for automated crawlers with built-in water Irrigation ports, scanner mounting Holes, and tungsten-Carbide wear pins preventing Rexolite abrasion.',
    applicationsAr: [
      'المسح الآلي لمسافات طويلة عبر ماسحات AxSEAM و ChainSCAN و MapSCANNER',
      'الأسطح الخشنة أو المرمّلة حيث يتآكل الويدج العادي بسرعة',
    ],
    applicationsEn: [
      'Long-run automated scans on AxSEAM™, ChainSCAN™, or PipeWIZARD™ rigs',
      'Abrasive mill-scale pipe surfaces requiring carbide wear protection',
    ],
    calibrationTipAr: 'افتح مضخة الكابلنت المائي وتأكد من معايرة الإنكودر 20 tick/mm للـ AxSEAM.',
    calibrationTipEn: 'Verify steady irrigation water flow and set AxSEAM™ encoder resolution to 20.0 ticks/mm.',
  },
  {
    id: 'DMA-DLA-TRL',
    seriesCode: 'DMA / DLA · DUAL MATRIX TRL',
    category: 'special_ht_ihc_dma',
    nameAr: 'ويدج المصفوفة المزدوجة DMA/DLA (للستانلس ستيل الأوستنيتي)',
    nameEn: 'Dual Matrix Array TRL Wedge DMA (Austenitic Stainless & Inconel)',
    waveMode: 'longitudinal',
    nominalAngleDeg: 55,
    sweepRangeDeg: [38, 70],
    incidentAngleDeg: 25.4,
    wedgeMaterial: 'Dual Roof-Angle Rexolite® (TRL)',
    wedgeVelocityMs: 2330,
    wedgeDelayUs: 3.3,
    maxTempC: 80,
    contourType: 'flat_standard',
    targetGeometry: 'flat',
    scanLawMode: 'sectorial',
    compatibleProbeKit: '225L16_A10',
    featuresBadgeAr: 'إرسال/استقبال منفصل · بدون Roof Noise',
    featuresBadgeEn: 'Pitch-Catch L-Wave TRL',
    descriptionAr:
      'ويدج إرسال واستقبال منفصلين (Pitch-Catch TRL) بزاوية سقف مزدوجة لتوليد موجات طولية نقية تخترق لحامات الستانلس ستيل الأوستنيتي والـ Inconel دون تشتت.',
    descriptionEn:
      'Pitch-catch Transmitter-Receiver Longitudinal (TRL) roof-angled wedge built to penetrate coarse-grain austenitic stainless, Inconel, and CRA clad welds.',
    applicationsAr: [
      'فحص لحامات الستانلس ستيل 304/316L وسبائك النيكل (Inconel / Dissimilar Welds)',
      'القضاء على صدى الضجيج الداخلي للويدج ورفع نسبة الإشارة إلى الضوضاء SNR',
    ],
    applicationsEn: [
      'Austenitic stainless steel, Inconel, and Dissimilar Metal Welds (DMW)',
      'Maximizing SNR in coarse-grain dendritic weld structures with L-waves',
    ],
    calibrationTipAr: 'اختر الموجة الطولية (5920 m/s) ومسار LL-L عند التبديل لوضع TFM على X4.',
    calibrationTipEn: 'Set Velocity to 5920 m/s (L-Wave) and choose LL-L wave set in OmniScan X4 TFM.',
  },
];

// =============================================================================
// YOUTUBE OMNISCAN X3/X4 VIDEO TRAINING SYNTHESIS & HARDWARE ANATOMY
// =============================================================================

export interface OmniScanHardwareHotspot {
  id: string;
  labelAr: string;
  labelEn: string;
  tag: string;
  xPct: number;
  yPct: number;
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
  youtubeCueAr: string;
  youtubeCueEn: string;
}

export const OMNISCAN_YOUTUBE_CHASSIS_HOTSPOTS: readonly OmniScanHardwareHotspot[] = [
  {
    id: 'hs_paut_port',
    labelAr: 'منفذ PAUT 128-CH',
    labelEn: '128-CH PAUT Connector',
    tag: 'PORT 01',
    xPct: 26,
    yPct: 8,
    titleAr: 'منفذ المجس الطوري IPEX/OmniScan (أعلى الجهاز)',
    titleEn: 'Top-Mounted 128-CH IPEX PAUT Probe Connector',
    detailAr:
      'يُركّب في أعلى الهيكل مع ذراع تثبيت ميكانيكي (Locking Latch)؛ يغذّي حتى 64 أو 128 عنصر كهرضغطي مع قراءة أوتوماتيكية لهوية المجس والويدج (Probe ID).',
    detailEn:
      'Top ruggedized IPEX connector with locking lever; drives up to 64/128 array elements with automatic Probe Recognition EEPROM detection.',
    youtubeCueAr: 'في شروحات اليوتيوب: تأكد دائماً من لف قفل الموصل حتى صوت التكة قبل تشغيل الجهاز لتفادي فقد العناصر.',
    youtubeCueEn: 'YouTube Field Tip: Seat the IPEX connector squarely and rotate the locking latch before firing focal laws.',
  },
  {
    id: 'hs_ut_enc_ports',
    labelAr: 'منافذ UT1/UT2 & Encoder',
    labelEn: 'UT1/UT2 LEMO & DIN Encoder',
    tag: 'PORT 02',
    xPct: 68,
    yPct: 8,
    titleAr: 'قناتا UT التقليدية (TOFD) + منفذ الإنكودر DIN-17',
    titleEn: 'Dual LEMO-00 UT (TOFD) Ports & 17-Pin Encoder Port',
    detailAr:
      'منفذا LEMO لتشغيل مجسّي TOFD بالتزامن مع الـ PAUT في نفس المسحة، وبجانبهما منفذ DIN-17 لقراءة عجلات الترميز Encoders (12 أو 20 نبضة/مم) ورسم خريطة C-Scan.',
    detailEn:
      'Dual LEMO-00 conventional UT channels allow simultaneous TOFD alongside PAUT, paired with a 17-pin DIN encoder port for B/C-Scan registration.',
    youtubeCueAr: 'شروحات المعايرة على اليوتيوب توضح استخدام LEMO لتزامن TOFD مع الـ PAUT في فحوصات ASME Sec V.',
    youtubeCueEn: 'Tutorial walkthroughs pair PAUT S-Scan with LEMO TOFD D-Scan for single-pass ASME Sec V code compliance.',
  },
  {
    id: 'hs_bumpers_bezel',
    labelAr: 'حواف الحماية والإطار الغائر',
    labelEn: 'Rubber Bumpers & Recessed Bezel',
    tag: 'CHASSIS',
    xPct: 10,
    yPct: 24,
    titleAr: 'واقيات الصدمات المطاطية وإطار الشاشة الغائر IP65',
    titleEn: 'Shock-Absorbing Rubber Corner Bumpers & Recessed Screen Bezel',
    detailAr:
      'هيكل صناعي داكن مزوّد بزوايا مطاطية سميكة تمنع انكسار الشاشة الزجاجية عند السقوط في المواقع (Drop Tested) وتمنع انزلاق الجهاز على المواسير والـ Scaffolding.',
    detailEn:
      'Heavy-duty IP65 rubberized corner bumpers and a deep recessed protective bezel shield the 10.6" glass panel against drops, rain, and couplant splash.',
    youtubeCueAr: 'في المراجعات الميدانية: الحواف الغائرة تسمح بوضع الجهاز على وجهه دون خدش الشاشة.',
    youtubeCueEn: 'Field reviews highlight how the recessed bezel protects the touch glass even when laid face-down on scaffolding.',
  },
  {
    id: 'hs_touch_redcircle',
    labelAr: 'شاشة اللمس + الدائرة الحمراء',
    labelEn: 'MXU Touch Screen & Red-Circle Cue',
    tag: 'TOUCH UI',
    xPct: 43,
    yPct: 50,
    titleAr: 'شاشة 10.6 بوصة باللمس المتعدد ومؤشر الدائرة الحمراء التفاعلي',
    titleEn: '10.6" Capacitive Touchscreen + Signature Red-Circle Touch Feedback',
    detailAr:
      'أبرز ميزة في شروحات اليوتيوب: عند لمس الشاشة سحب البوابات أو عمل Box Zoom من الزاوية للزاوية، تظهر حلقة حمراء نابضة تؤكد موضع الإصبع حتى مع ارتداء قفازات الفحص.',
    detailEn:
      'Signature MXU interaction seen in YouTube walkthroughs: pressing gates, cursors, or corner-to-corner box zoom renders a glowing red touch ring for clear gloved feedback.',
    youtubeCueAr: 'اختصار اليوتيوب الشهير: اسحب من أعلى اليسار لأسفل اليمين لعمل Zoom-In، واسحب بالعكس للعودة (Zoom-Out).',
    youtubeCueEn: 'Pro Tip: Drag top-left to bottom-right for Box Zoom In, and reverse diagonal drag to reset full view.',
  },
  {
    id: 'hs_right_keypad',
    labelAr: 'لوحة المفاتيح + Zoom + البكرة',
    labelEn: 'Physical Keypad, Zoom & Scroll Wheel',
    tag: 'KEYS',
    xPct: 86,
    yPct: 52,
    titleAr: 'الأزرار الصلبة (Zoom, File, Gate, Help, D-Pad & Rotary Wheel)',
    titleEn: 'Glove-Friendly Physical Keypad, Double-Press Zoom & Rotary Wheel',
    detailAr:
      'تشمل مفاتيح التقليب السريع والأسهم الدائرية + البكرة للتحكم الدقيق بـ Gain (0.5 dB) والضغط المزدوج على مفتاح ZOOM لتكبير نافذة S-Scan بملء الشاشة فوراً.',
    detailEn:
      'Dedicated tactile side deck for gloved field work: rotary scroll wheel for 0.5 dB gain precision, 5-way D-Pad, and double-press ZOOM to maximize the active view.',
    youtubeCueAr: 'في فيديوهات الفحص العملي: ضغطة واحدة على Zoom تفتح القائمة، وضغطتان متتاليتان تكبّران الفحص بالكامل.',
    youtubeCueEn: 'Video Walkthroughs: Double-tapping the physical Zoom key toggles single-pane full-screen S-Scan/TFM instantly.',
  },
  {
    id: 'hs_mxu_tabs',
    labelAr: 'شريط MXU السفلي والجانبي',
    labelEn: 'MXU Workflow Tabs & Softkeys',
    tag: 'MXU OS',
    xPct: 43,
    yPct: 86,
    titleAr: 'تسلسل MXU المنهجي من اليسار لليمين (التحضير ← المعايرة ← الفحص)',
    titleEn: 'MXU Tabbed Setup Rail (Part → Probe/Wedge → ScanPlan → Calib → Scan)',
    detailAr:
      'يتبع تسلسل تشغيل ثابتاً يمنع أخطاء المفتش: تحديد هندسة العينة ← اختيار المجس والويدج ← ضبط القوانين البؤرية ← المعايرة الكاملة ← المسح والحفظ بصيغة .OPD.',
    detailEn:
      'Logical left-to-right MXU wizard sequence ensures zero missed parameters before recording .OPD inspection files.',
    youtubeCueAr: 'قاعدة الشروحات: لا تنتقل لخطوة Scan أبداً قبل رؤية علامات ✓ الخضراء على خطوات المعايرة الأربع.',
    youtubeCueEn: 'Instructor Rule: Never start live acquisition until all 4 Calibration wizard gates turn green ✓.',
  },
];

export interface OmniScanYouTubeModule {
  id: string;
  stepNum: string;
  sourceRef: string;
  titleAr: string;
  titleEn: string;
  durationTag: string;
  summaryAr: string;
  summaryEn: string;
  checklistAr: readonly string[];
  checklistEn: readonly string[];
  quickActionLabelAr: string;
  quickActionLabelEn: string;
  actionTarget: 'flat_cal' | 'curved_cal' | 'x4_pci' | 'touch_zoom';
}

export const OMNISCAN_YOUTUBE_REVIEW_MODULES: readonly OmniScanYouTubeModule[] = [
  {
    id: 'yt_chassis_ergonomics',
    stepNum: '01',
    sourceRef: 'OmniScan X3/X4 Hardware Tour · Field Ergonomics',
    titleAr: 'مراجعة شكل الجهاز الحقيقي: الشاشة الزجاجية + المفاتيح الصلبة + المنافذ',
    titleEn: 'Real Hardware Review: Recessed 10.6" Touch Bezel, Bumpers & Side Keypad',
    durationTag: 'CHASSIS & I/O',
    summaryAr:
      'تم تصميم OmniScan X3/X4 للعمل في المواقع الصعبة تحت المطر والغبار؛ يجمع بين شاشة لمس سعوية سريعة (تظهر دائرة حمراء عند الضغط) ولوحة أزرار صلبة بالجهة اليمنى وبكرة دوّارة لضبط الـ Gain والقفازات مبللة بالسائل.',
    summaryEn:
      'Built IP65 tough for scaffold & pipeline rigs: thick corner rubber bumpers protect a 10.6" glare-resistant glass display with red-circle touch feedback, backed by a side tactile keypad and rotary dial for gloved control.',
    checklistAr: [
      'منافذ علوية معزولة: 128-CH IPEX PAUT + قناتا UT1/UT2 LEMO (لـ TOFD) + منفذ DIN-17 Encoder.',
      'بطاريتا Li-Ion قابلتان للتبديل السريع (Hot-Swappable) دون إطفاء الجهاز أثناء الفحص.',
      'مفتاح ZOOM الفيزيائي: ضغطة مزدوجة تكبّر الـ S-Scan أو TFM لملء الشاشة بالكامل.',
    ],
    checklistEn: [
      'Top protected ports: 128-CH IPEX PAUT + dual LEMO UT/TOFD + 17-pin DIN encoder.',
      'Dual Hot-Swappable Li-Ion batteries keep the instrument running across full shifts.',
      'Physical ZOOM button double-press expands the active scan pane to full screen.',
    ],
    quickActionLabelAr: 'افتح الجهاز واضغط ZOOM الآن',
    quickActionLabelEn: 'Launch Hardware & Test ZOOM',
    actionTarget: 'touch_zoom',
  },
  {
    id: 'yt_flat_calibration',
    stepNum: '02',
    sourceRef: 'YouTube Calibration Series · IIW V1 & SDH TCG',
    titleAr: 'كيفية إجراء معايرة الفلات (Flat IIW V1) خطوة بخطوة كما في الشروحات',
    titleEn: 'Complete Flat Plate Calibration Workflow (Wedge Delay → Velocity → ACG → TCG → Encoder)',
    durationTag: 'CALIBRATION FLAT',
    summaryAr:
      'الترتيب القياسي المعتمد في فيديوهات التدريب يمنع تداخل القياسات: ضبط تأخير الويدج على قوس R100، ثم التحقق من سرعة القص (3240 m/s) بين R100/R200، ثم موازنة حساسية الزوايا ACG، وبعدها بناء منحنى TCG على 3 ثقوب SDH عند 80% FSH.',
    summaryEn:
      'Follow the strict instructional calibration order shown on YouTube: Wedge Delay on IIW R100 arc -> Shear Velocity (3240 m/s) -> Angular ACG across 40°–70° -> 3-Pt SDH TCG to 80% FSH -> 100mm Encoder stroke.',
    checklistAr: [
      '1) ضع المجس والويدج SA12-N55S مع الكابلنت على بلوك IIW V1 أمام قوس R100.',
      '2) اضغط Wedge Delay Cal لتوحيد خط الصدى أفقياً عبر الزوايا 40°–70° عند عمق 100 مم.',
      '3) التقط ثقوب 1/4T و 1/2T و 3/4T لبناء منحنى 3-Pt Auto-TCG وتثبيت الحساسية عند 80% FSH.',
    ],
    checklistEn: [
      '1) Couple SA12-N55S onto IIW V1 aimed at the R100 radius arc.',
      '2) Run Wedge Delay calibration to flatten the 100 mm radius line across 40°–70°.',
      '3) Record 1/4T, 1/2T, 3/4T SDH echoes to equalize sensitivity at 80% FSH (TCG).',
    ],
    quickActionLabelAr: 'جرّب معايرة الفلات بالمعمل',
    quickActionLabelEn: 'Run Flat IIW Calibration Lab',
    actionTarget: 'flat_cal',
  },
  {
    id: 'yt_curved_calibration',
    stepNum: '03',
    sourceRef: 'Holloway / Evident Pipe Cal · AOD vs COD Curvature',
    titleAr: 'معايرة المواسير المنحنية (Curved Pipe) والفرق بين AOD و COD',
    titleEn: 'Curved Pipe Calibration (AOD vs COD Contoured Wedges & OD/ID Ray-Tracing)',
    durationTag: 'CALIBRATION CURVED',
    summaryAr:
      'عند فحص أنبوب بقطر OD ≤ 324mm باستخدام ويدج مسطح، تتكون فجوة هوائية Sagitta تحت الويدج تُفقد الإشارة حتى -8 dB وتشوّه زاوية الانعكاس بالمسار الثاني 2T. توضح الشروحات ضرورة تركيب ويدج AOD/COD مقوّس وتفعيل تعويض الكيرف.',
    summaryEn:
      'A flat wedge on a Ø219mm pipe leaves a sagitta air gap causing up to -8 dB coupling loss and skewed Leg-2 skip distances. Tutorials stress fitting an AOD/COD contoured wedge and enabling OmniScan OD/ID curved compensation.',
    checklistAr: [
      'AOD (Axial OD): للمسح حول اللحام الدائري (Girth Weld) للأنبوب.',
      'COD (Circumferential OD): للمسح موازياً للحام الطولي (Long-Seam / ERW).',
      'فعّل Curved OD/ID Ray-Tracing في X4 لإصلاح خطأ العمق Z (من ±2.5mm إلى ±0.15mm).',
    ],
    checklistEn: [
      'AOD (Axial Contoured): fits circumferential girth weld inspections.',
      'COD (Circumferential Contoured): fits longitudinal pipe seam welds.',
      'Turn ON OD/ID Ray-Tracing in X4 to eliminate ±2.5 mm curved depth error.',
    ],
    quickActionLabelAr: 'افتح معمل معايرة الكيرف OD',
    quickActionLabelEn: 'Launch Curved OD Calibration',
    actionTarget: 'curved_cal',
  },
  {
    id: 'yt_x4_tfm_pci',
    stepNum: '04',
    sourceRef: 'Evident OmniScan X4 Launch Review · PCI & Sparse Firing',
    titleAr: 'الجديد في OmniScan X4: التصوير بالطور PCI وميزة Sparse Firing',
    titleEn: 'OmniScan X4 Upgrades: Saturation-Free PCI & 3x Faster Sparse Firing TFM',
    durationTag: 'X4 SOFTWARE',
    summaryAr:
      'تشرح مراجعات إصدار X4 كيفية تفوق تقنية PCI (Phase Coherence Imaging) على PAUT التقليدي عند شروخ الجذر الضيقة والـ HTHA لأنها لا تتشبع (No Saturation)، مع Sparse Firing لمضاعفة سرعة التحديث 3×.',
    summaryEn:
      'X4 launch reviews highlight how PCI removes amplitude saturation to pinpoint tight root & HTHA crack tips cleanly, while Sparse Firing triples real-time TFM/PCI frame rates.',
    checklistAr: [
      'استخدم مسار TT-T لشروخ الجذر ونقص الانصهار، ومسار LL-L للستانلس الأوستنيتي.',
      'حدد صندوق ROI بدقة حول شطف اللحام لتسريع عرض TFM المباشر.',
      'احفظ المسح كاملاً بصيغة .OPD مع قياس Calipers Δh و ΔL.',
    ],
    checklistEn: [
      'Use TT-T for root/sidewall planar cracks; switch to LL-L for coarse-grain stainless steel.',
      'Tighten the ROI box to weld bevel edges to maximize real-time TFM frame rate.',
      'Archive full inspection volume to .OPD with Δh and ΔL sizing calipers.',
    ],
    quickActionLabelAr: 'اختبر وضع PCI على X4',
    quickActionLabelEn: 'Test X4 PCI & TFM Mode',
    actionTarget: 'x4_pci',
  },
];



