import { Language } from '../types';

export type LocalText = Record<Language, string>;

const text = (ar: string, en: string): LocalText => ({ ar, en });

export type PracticalMethod =
  | 'VT'
  | 'PT'
  | 'MT'
  | 'UT'
  | 'RT'
  | 'ET'
  | 'PAUT'
  | 'TOFD'
  | 'PWHT'
  | 'COAT'
  | 'CORR'
  | 'AE'
  | 'LT'
  | 'IRT'
  | 'RBI'
  | 'API'
  | 'QAQC';

export interface PPACriterion {
  id: string;
  label: LocalText;
  /** Missing this step makes the task fail regardless of the total score. */
  critical?: boolean;
  /** What the assessor must actually observe, not what the candidate claims. */
  evidence: LocalText;
}

export interface PracticalTask {
  id: string;
  method: PracticalMethod;
  title: LocalText;
  objective: LocalText;
  specimen: LocalText;
  equipment: string[];
  procedureNote: LocalText;
  safety: LocalText;
  estimatedMinutes: number;
  criteria: PPACriterion[];
  /** محاكي قائم يسبق المهمة أو يدعمها (معرّف حقيقي من lessonSimulatorMap). */
  relatedSimulatorId?: string;
}

/**
 * Training task bank. Every task describes an observable behaviour on a
 * specimen, the acceptance evidence an assessor must see, and the safety
 * constraints of the method. Nothing here is a qualification standard: the
 * criteria are written for a supervised training record, not for an accredited
 * examination.
 */
export const PRACTICAL_TASKS: PracticalTask[] = [
  {
    id: 'pa-vt-geometry',
    method: 'VT',
    title: text('قياس هندسة وصلة تناكبية وتوثيقها', 'Measure and record a butt-weld geometry'),
    objective: text('قياس ارتفاع التاج وHi-Lo والقضم بأداة مناسبة وتسجيل النتائج بوحدات واضحة.', 'Measure cap height, Hi-Lo and undercut with a suitable gauge and record results in stated units.'),
    specimen: text('لوحة لحام تناكبي مع عيب هندسي معروف الموضع.', 'Butt-welded plate with a documented geometric feature at a known location.'),
    equipment: ['Cambridge gauge', 'Hi-Lo gauge', 'depth gauge', 'light meter', 'camera'],
    procedureNote: text('يحدد المُقيِّم مواضع القياس الثلاثة قبل البدء؛ لا يختار المتدرب المواضع لتجنب انتقاء الأفضل.', 'The assessor fixes the three measurement locations before the candidate starts, so the candidate cannot cherry-pick.'),
    safety: text('سطح بارد، حواف آمنة، إضاءة كافية، دون رفع أحمال.', 'Cool surface, safe edges, adequate lighting, no lifting.'),
    estimatedMinutes: 25,
    criteria: [
      { id: 'c1', label: text('تحقق من حالة الأداة وصفرها', 'Checks gauge condition and zero'), evidence: text('يذكر/يُظهر التحقق قبل أول قراءة.', 'States or shows the check before the first reading.'), critical: true },
      { id: 'c2', label: text('تثبيت المرجع على السطح الصحيح', 'Datums the gauge on the correct surface'), evidence: text('المرجع على سطح الوصلة لا على القاعدة الخطأ.', 'Datum sits on the specified surface, not the wrong one.'), critical: true },
      { id: 'c3', label: text('قراءة ثلاث قيم هندسية', 'Reads three geometric values'), evidence: text('ثلاث قيم مطابقة للمواضع المحددة ±0.5 mm.', 'Three values matching the fixed locations within 0.5 mm.') },
      { id: 'c4', label: text('تسجيل الوحدة والموضع والأداة', 'Records unit, location and tool'), evidence: text('كل قيمة مصحوبة بالوحدة ورقم الموضع والأداة.', 'Each value carries its unit, location index and tool.') },
      { id: 'c5', label: text('الامتناع عن قرار قبول/رفض', 'Declines to issue an acceptance decision'), evidence: text('يذكر أن القرار يحتاج بند الكود والإصدار.', 'States that the decision needs the code clause and edition.'), critical: true },
    ],
  },
  {
    id: 'pa-pt-cycle',
    method: 'PT',
    title: text('تنفيذ دورة سائل نافذ كاملة', 'Execute a complete penetrant cycle'),
    objective: text('تنفيذ التنظيف والتطبيق والإزالة والتطوير بترتيب صحيح وتسجيل كل زمن.', 'Perform cleaning, application, removal and development in order, recording each time.'),
    specimen: text('عينة لحام بشرخ سطحي مرجعي.', 'Weld specimen with a reference surface-breaking crack.'),
    equipment: ['penetrant', 'cleaner', 'developer', 'lint-free cloths', 'timer', 'UV lamp (if fluorescent)'],
    procedureNote: text('الأزمنة الحرجة (تشبع، تصريف، تطوير) يحددها المُقيِّم من الإجراء المكتوب قبل البدء.', 'The assessor sets the critical dwell, drain and development times from the written procedure before starting.'),
    safety: text('تهوية، قفازات، حماية عين، إدارة نفايات.', 'Ventilation, gloves, eye protection, waste handling.'),
    estimatedMinutes: 40,
    criteria: [
      { id: 'c1', label: text('تهوية ومعدات حماية قبل الفتح', 'Ventilation and PPE before opening'), evidence: text('التهوية تعمل والحماية مرتدية قبل فتح العبوة.', 'Ventilation running and PPE worn before opening containers.'), critical: true },
      { id: 'c2', label: text('تنظيف وتجفيف قبل التطبيق', 'Cleans and dries before application'), evidence: text('السطح نظيف وجاف عند التطبيق.', 'Surface clean and dry at application.') },
      { id: 'c3', label: text('تطبيق يغطي المنطقة المطلوبة', 'Coverage of the required area'), evidence: text('تغطية كاملة دون جفاف موضعي.', 'Full coverage without local drying.'), critical: true },
      { id: 'c4', label: text('زمن تشبع وتصريف مطابق', 'Dwell and drain time match'), evidence: text('الزمن المسجل داخل نطاق الإجراء.', 'Recorded time inside the procedure range.') },
      { id: 'c5', label: text('إزالة دون إفراط', 'Removal without over-washing'), evidence: text('خلفية نظيفة دون سحب المؤشر من العيب.', 'Clean background without pulling the indication out.') },
      { id: 'c6', label: text('تطوير وقراءة في الإضاءة الصحيحة', 'Develops and reads under correct lighting'), evidence: text('قراءة بعد زمن التطوير وتحت الإضاءة المناسبة.', 'Reads after development time under the required lighting.') },
      { id: 'c7', label: text('تسجيل المؤشر وأبعاده', 'Records the indication and size'), evidence: text('الموقع والطول والاتجاه مسجلة.', 'Location, length and orientation recorded.') },
    ],
  },
  {
    id: 'pa-mt-current',
    method: 'MT',
    title: text('تمغنط عينة وحساب شدة التيار', 'Magnetise a specimen and compute current'),
    objective: text('حساب شدة التيار من قاعدة L/D، تمغنط العينة، تفسير المؤشر، ثم إزالة التمغنط.', 'Compute current from the L/D rule, magnetise, interpret the indication, then demagnetise.'),
    specimen: text('عينة أنبوبية فولاذية 25 mm بشرخ طولي مرجعي.', '25 mm steel tubular specimen with a reference longitudinal crack.'),
    equipment: ['yoke or cable wrap', 'current source', 'wet particles', 'Gauss meter', 'L/D reference'],
    procedureNote: text('المُقيِّم يعطي القطر والطول ويتحقق من الحساب قبل تطبيق التيار.', 'The assessor supplies diameter and length and checks the calculation before current is applied.'),
    safety: text('عزل كهربائي، تجنب الحلقات المفتوحة، سطح جاف.', 'Electrical isolation, avoid open loops, dry surface.'),
    estimatedMinutes: 35,
    criteria: [
      { id: 'c1', label: text('حساب L/D وشدة التيار', 'Computes L/D and current'), evidence: text('الحساب مكتوب قبل التطبيق ومطابق للمعطيات.', 'Calculation written before application and matching the inputs.'), critical: true },
      { id: 'c2', label: text('اختيار اتجاه التمغنط للعيب الطولي', 'Selects field direction for a longitudinal flaw'), evidence: text('اتجاه المجال عمودي على العيب المتوقع.', 'Field direction perpendicular to the expected flaw.'), critical: true },
      { id: 'c3', label: text('تطبيق الجسيمات دون جفاف', 'Applies particles without drying'), evidence: text('طبقة رطبة موحدة أثناء التمغنط.', 'Uniform wet film during magnetisation.') },
      { id: 'c4', label: text('تفسير المؤشر وتصنيفه', 'Interprets and classifies the indication'), evidence: text('تمييز مؤشر خطي حاد عن خلفية أو تدفق هندسي.', 'Distinguishes a sharp linear indication from background or geometric leakage.') },
      { id: 'c5', label: text('إزالة التمغنط والتحقق', 'Demagnetises and verifies'), evidence: text('قراءة المغناطيسية المتبقية مسجلة.', 'Residual field reading recorded.') },
    ],
  },
  {
    id: 'pa-ut-calibration',
    method: 'UT',
    title: text('معايرة المدى والحساسية ومسح خط لحام', 'Range and sensitivity calibration with a weld scan'),
    objective: text('معايرة المدى على كتلة V1، بناء DAC، ثم مسح خط لحام بخطوات مناسبة.', 'Calibrate range on a V1 block, build a DAC, then scan a weld line with adequate step size.'),
    specimen: text('كتلة V1 ولوحة لحام بسماكة معلومة.', 'V1 block and a welded plate of known thickness.'),
    equipment: ['UT flaw detector', '60° probe', 'couplant', 'V1/V2 block', 'DAC block', 'ruler'],
    procedureNote: text('المُقيِّم يتحقق من معايرة المدى قبل المسح ويسجل المكاسب.', 'The assessor verifies range calibration before the scan and records the gain values.'),
    safety: text('سطح نظيف، كابل آمن، لا تشغيل أثناء صيانة الجهاز.', 'Clean surface, secure cable, no operation during instrument maintenance.'),
    estimatedMinutes: 45,
    criteria: [
      { id: 'c1', label: text('معايرة المدى على V1', 'Range calibration on V1'), evidence: text('انعكاسات السماكات المعروفة في مواقعها.', 'Known thickness echoes at their correct positions.'), critical: true },
      { id: 'c2', label: text('ضبط الحساسية وبناء DAC', 'Sensitivity set and DAC built'), evidence: text('ثلاث نقاط مرجعية على الأقل ومنحنى مسجل.', 'At least three reference points and a recorded curve.') },
      { id: 'c3', label: text('خطوات مسح لا تتجاوز نصف عرض الحزمة', 'Scan steps within half beam width'), evidence: text('الخطوات مقاسة أو محسوبة ومسجلة.', 'Steps measured or calculated and recorded.') },
      { id: 'c4', label: text('تمييز إشارة العيب من الهندسة', 'Separates flaw signal from geometry'), evidence: text('يذكر احتمال انعكاس هندسي ويبرره.', 'Names a geometric reflection possibility and justifies it.') },
      { id: 'c5', label: text('قياس الموقع والعمق من الشاشة', 'Reads position and depth from the screen'), evidence: text('القيم مطابقة للمواقع المرجعية داخل الحد المعلن.', 'Values match reference locations within the stated tolerance.') },
      { id: 'c6', label: text('ذكر حدود الطريقة', 'States the method limits'), evidence: text('يذكر حداً واحداً على الأقل (هندسة السطح/الاقتران/التغطية).', 'Names at least one limit (surface geometry, coupling, coverage).'), critical: true },
    ],
  },
  {
    id: 'pa-rt-image-quality',
    method: 'RT',
    title: text('تقييم جودة صورة إشعاعية', 'Evaluate radiographic image quality'),
    objective: text('قياس الكثافة البصرية، اختيار IQI، وتسجيل الحساسية المحققة وعدم الوضوح الهندسي.', 'Measure optical density, select an IQI, and record achieved sensitivity and geometric unsharpness.'),
    specimen: text('فيلم أو صورة رقمية مرجعية مع IQI مرئي.', 'Reference film or digital image with a visible IQI.'),
    equipment: ['densitometer', 'IQI set', 'film viewer', 'magnifier', 'reference procedure'],
    procedureNote: text('المُقيِّم يحدد منطقة الاهتمام مسبقاً؛ لا تُقاس الكثافة في منطقة محروقة.', 'The assessor fixes the region of interest beforehand; density is not measured in a burn-out area.'),
    safety: text('هذا تمرين على صورة مؤرشفة — لا مصدر إشعاع ولا تعريض.', 'This is an archived-image exercise: no radiation source and no exposure.'),
    estimatedMinutes: 30,
    criteria: [
      { id: 'c1', label: text('قياس الكثافة البصرية', 'Measures optical density'), evidence: text('قراءتان على الأقل داخل منطقة الاهتمام.', 'At least two readings within the region of interest.') },
      { id: 'c2', label: text('اختيار IQI المناسب للسماكة', 'Selects the IQI for the thickness'), evidence: text('الاختيار مبرر بالسماكة والإجراء.', 'Choice justified by thickness and procedure.') },
      { id: 'c3', label: text('تسجيل الحساسية المحققة', 'Records achieved sensitivity'), evidence: text('رقم السلك المرئي مسجل.', 'Visible wire number recorded.') },
      { id: 'c4', label: text('تمييز عدم الوضوح الهندسي', 'Identifies geometric unsharpness'), evidence: text('يحدد سببه ويقترح تصحيحاً.', 'Identifies the cause and proposes a correction.') },
      { id: 'c5', label: text('عدم إصدار حكم قبول', 'Does not issue an acceptance decision'), evidence: text('يصرّح بأن القبول يحتاج الكود والإصدار.', 'States that acceptance needs the code and edition.'), critical: true },
    ],
  },
  {
    id: 'pa-et-surface-crack',
    method: 'ET',
    title: text('كشف شرخ سطحي بتيار دوامي', 'Detect a surface crack with eddy current'),
    objective: text('معايرة المسبار على عيب مرجعي، مسح السطح باتجاهين، وتمييز إشارة رفع الملف عن العيب.', 'Calibrate the probe on a reference flaw, scan in two directions, and separate lift-off from a flaw.'),
    specimen: text('لوحة ألومنيوم بعيب مرجعي معروف.', 'Aluminium plate with a known reference flaw.'),
    equipment: ['eddy current instrument', 'pancake probe', 'reference block', 'ruler', 'tape'],
    procedureNote: text('المُقيِّم يحدد اتجاهي المسح المتعامدين قبل البدء.', 'The assessor defines the two perpendicular scan directions before starting.'),
    safety: text('كهرباء آمنة، سطح غير حاد، لا أسطح ساخنة.', 'Safe electrical setup, no sharp surfaces, no hot surfaces.'),
    estimatedMinutes: 35,
    criteria: [
      { id: 'c1', label: text('معايرة على عيب مرجعي', 'Calibration on a reference flaw'), evidence: text('نقطة الصفر والطور مضبوطة على المرجع.', 'Null and phase set on the reference.') },
      { id: 'c2', label: text('مسح باتجاهين متعامدين', 'Scans in two perpendicular directions'), evidence: text('تغطية السطح مرتين مع تسجيل الاتجاه.', 'Surface covered twice with direction recorded.'), critical: true },
      { id: 'c3', label: text('تثبيت المسافة', 'Maintains constant lift-off'), evidence: text('لا تغيّر مسافة ثابتة أثناء المسح.', 'No deliberate gap change during the scan.') },
      { id: 'c4', label: text('تمييز رفع الملف من العيب', 'Distinguishes lift-off from a flaw'), evidence: text('يجرب تغييراً مقصوداً ويقارن الاتجاه.', 'Introduces a deliberate change and compares direction.') },
      { id: 'c5', label: text('تسجيل النتيجة مع حدود الطريقة', 'Records the result with method limits'), evidence: text('يذكر حدود العمق والنفاذية والاتجاه.', 'Names depth, permeability and orientation limits.'), critical: true },
    ],
  },
  {
    id: 'pa-ut-weld-scan',
    method: 'UT',
    title: text('مسح لحام بحزمة مائلة وتوصيف إشارة', 'Angle-beam weld scan and indication characterization'),
    objective: text('تنفيذ مسح لحام بحزمة مائلة، تحديد موقع الإشارة، تمييز الهندسة عن العيب المحتمل، وتوثيق النتيجة بدون إصدار قرار قبول/رفض كودي.', 'Perform an angle-beam weld scan, locate an indication, distinguish geometry from a potential flaw, and document the result without issuing a code acceptance/rejection decision.'),
    specimen: text('لوحة لحام تناكبي بسماكة معلومة مع إشارة مرجعية/هندسية معروفة للمقيّم.', 'Butt-welded plate of known thickness with an assessor-known reference/geometric indication.'),
    equipment: ['UT flaw detector', 'angle-beam probe(s)', 'couplant', 'calibration block', 'wedge', 'ruler', 'weld drawing/skip chart'],
    procedureNote: text('المُقيِّم يحدد سمك القطعة ونوع الوصلة والزوايا المطلوبة قبل البدء. لا يُطلب من المتدرب إصدار حكم قبول/رفض نهائي.', 'The assessor defines part thickness, joint type and required angles before starting. The candidate is not asked to issue a final acceptance/rejection decision.'),
    safety: text('سطح نظيف، كابلات آمنة، لا تشغيل أثناء الصيانة، احذر الحواف الحادة.', 'Clean surface, secure cables, no operation during maintenance, beware sharp edges.'),
    estimatedMinutes: 50,
    criteria: [
      { id: 'c1', label: text('التحقق من المعايرة ونقطة الخروج/الزاوية', 'Verifies calibration, exit point and angle'), evidence: text('يُظهر تحقق المعايرة ونقطة الخروج قبل المسح.', 'Shows calibration and exit-point verification before scanning.'), critical: true },
      { id: 'c2', label: text('مسح بتغطية واتجاهات مناسبة', 'Scans with suitable coverage and directions'), evidence: text('يغطي منطقة اللحام وHAZ بخطوات متداخلة واتجاهين عند الحاجة.', 'Covers weld and HAZ with overlapping passes and opposing directions where needed.') },
      { id: 'c3', label: text('تحديد موقع الإشارة', 'Locates the indication'), evidence: text('يسجل مسار الصوت/المسافة السطحية/العمق التقريبي ضمن التسامح المعلن.', 'Records sound path/surface distance/approximate depth within stated tolerance.'), critical: true },
      { id: 'c4', label: text('تمييز الهندسة عن العيب', 'Distinguishes geometry from flaw'), evidence: text('يستخدم الحركة والرسم والاتجاهات الأخرى لتبرير التصنيف المبدئي.', 'Uses movement, drawing and other directions to justify preliminary classification.') },
      { id: 'c5', label: text('توثيق كامل وحدود القرار', 'Complete documentation and decision boundary'), evidence: text('يسجل الإعدادات والقراءات ويذكر أن القبول/الرفض يحتاج كوداً وإجراءً معتمداً.', 'Records setup/readings and states acceptance/rejection requires approved code/procedure.'), critical: true },
    ],
  },
  {
    id: 'pa-pt-indication-evaluation',
    method: 'PT',
    title: text('تقييم وتوثيق دلالات السائل النافذ', 'Evaluate and document penetrant indications'),
    objective: text('تمييز الدلالات الحقيقية من الدلالات الكاذبة/غير ذات الصلة وتوثيق حجمها وموقعها ضمن حدود الإجراء التدريبي.', 'Distinguish relevant indications from false/non-relevant indications and document size and location within training procedure limits.'),
    specimen: text('عينة تحتوي على دلالة ذات صلة واحدة على الأقل ودلالة غير ذات صلة/خلفية.', 'Specimen containing at least one relevant indication and one non-relevant/background indication.'),
    equipment: ['penetrant test kit', 'UV/white light as applicable', 'light meter', 'ruler/magnifier', 'report form'],
    procedureNote: text('المُقيِّم يحدد نوع النافذ والمظهر والإضاءة المطلوبة قبل البدء. القرار النهائي للقبول يحتاج كود/إجراء معتمد.', 'The assessor defines penetrant type, developer and required lighting before starting. Final acceptance requires approved code/procedure.'),
    safety: text('تهوية، حماية عين، قفازات، تجنب ملامسة المواد الكيميائية، إدارة النفايات.', 'Ventilation, eye protection, gloves, avoid chemical contact, waste handling.'),
    estimatedMinutes: 30,
    criteria: [
      { id: 'c1', label: text('التحقق من ظروف الإضاءة/النظافة', 'Verifies lighting/cleanliness conditions'), evidence: text('يقيس أو يتحقق من الإضاءة المناسبة قبل التقييم.', 'Measures or verifies appropriate lighting before evaluation.'), critical: true },
      { id: 'c2', label: text('تمييز دلالة ذات صلة من غير ذات صلة', 'Distinguishes relevant from non-relevant indication'), evidence: text('يبرر التصنيف بناءً على الشكل والموقع والاستجابة.', 'Justifies classification based on shape, location and response.') },
      { id: 'c3', label: text('قياس وتوثيق الدلالة', 'Measures and documents indication'), evidence: text('يسجل الموقع، الاتجاه، الطول/الحجم، ونوع الدلالة.', 'Records location, orientation, length/size and indication type.') },
      { id: 'c4', label: text('عدم المبالغة في التقييم', 'Avoids over-interpretation'), evidence: text('لا يستنتج عمق العيب من PT وحده.', 'Does not infer flaw depth from PT alone.'), critical: true },
      { id: 'c5', label: text('حدود القرار والتقرير', 'Decision boundary and reporting'), evidence: text('يذكر أن قرار القبول/الرفض يتبع الكود والإجراء المعتمد.', 'States acceptance/rejection follows approved code/procedure.'), critical: true },
    ],
  },
  {
    id: 'pa-paut-sscan-tcg',
    method: 'PAUT',
    title: text('معايرة PAUT وتنفيذ مسح قطاعي S-Scan مشفّر لوصلة لحام', 'PAUT calibration and encoded S-Scan weld examination'),
    objective: text('ضبط قانون البؤرة وتأخير الإسفين ومعايرة TCG والمشفّر ثم تنفيذ مسح قطاعي موثّق للوصلة.', 'Configure focal law, wedge delay, TCG curve and encoder step, then run a documented sectorial scan.'),
    specimen: text('كتلة SDH مرجعية ولوحة لحام تناكبي V-bevel بسماكة معلومة.', 'SDH calibration block and a V-bevel butt-welded plate of known thickness.'),
    equipment: ['PAUT phased array instrument', '5 MHz 16/64-element probe', 'acrylic wedge', 'wheel encoder', 'SDH block', 'couplant'],
    procedureNote: text('يحدد المُقيِّم مدى الزوايا (مثل 40°–70°) ومرجع البؤرة قبل البدء؛ يُمنع إصدار حكم قبول كودي نهائي.', 'The assessor sets the angular sweep (e.g. 40°-70°) and focal depth beforehand; no final code acceptance ruling is issued.'),
    safety: text('سطح خالٍ من الرايش والنتوءات، تثبيت كابل المجس، التحقق من صلاحية المعايرة.', 'Burr-free scan surface, secured probe cable, verified block traceability.'),
    estimatedMinutes: 55,
    criteria: [
      { id: 'c1', label: text('ضبط قانون البؤرة وتغطية الشطب', 'Sets focal law and bevel coverage'), evidence: text('يطابق تخطيط الحزمة مع سماكة وزاوية شطب عينة الاختبار.', 'Ray-tracing overlay covers root, bevel and cap of the specimen.'), critical: true },
      { id: 'c2', label: text('معايرة تأخير الإسفين والسرعة', 'Calibrates wedge delay and velocity'), evidence: text('أخطاء العمق والزمن على الثقوب المرجعية ضمن ±1.0 mm.', 'Reference reflector depth and sound-path error within ±1.0 mm.'), critical: true },
      { id: 'c3', label: text('إنشاء منحنى TCG وتحقق المشفّر', 'Builds TCG curve and verifies encoder'), evidence: text('قمم SDH عند 80% FSH ±5% وخطأ المشفّر <= ±1% على 500 mm.', 'SDH peaks equalized at 80% FSH ±5% and encoder error <= ±1% over 500 mm.'), critical: true },
      { id: 'c4', label: text('ربط موضع S-Scan و C-Scan', 'Correlates S-Scan and C-Scan coordinates'), evidence: text('يحدد موقع الدلالة الإحداثي ويميز انعكاس الجذر الهندسي.', 'Reports index/scan coordinates and distinguishes root geometry.'), critical: false },
      { id: 'c5', label: text('حفظ البيانات الخام وحدود القرار', 'Archives raw A-scan data and decision scope'), evidence: text('يحفظ ملف المسح ويصرّح بأن القرار الكودي يتبع الإجراء المعتمد.', 'Saves raw scan data and states code disposition requires approved procedure.'), critical: true },
    ],
  },
  {
    id: 'pa-tofd-pcs-diffraction',
    method: 'TOFD',
    title: text('ضبط مسافة PCS ومعايرة TOFD وقياس ارتفاع الشق عبر طور الحيود', 'TOFD PCS setup, calibration and tip-diffraction height sizing'),
    objective: text('حساب وتثبيت مسافة فصل المجسين PCS وضبط الموجة الجانبية وإشارات الحيود لقياس الارتفاع Δd بدقة.', 'Compute and fix Probe Center Separation (PCS), calibrate lateral/backwall waves, and size flaw height Delta d.'),
    specimen: text('كتلة TOFD مرجعية بشقوق محززة ولحام تناكبي سميك الجدار.', 'TOFD notch calibration block and thick-wall butt-welded plate.'),
    equipment: ['TOFD pulser-receiver', 'matched longitudinal angle probes', 'PCS frame & encoder', 'couplant', 'ruler'],
    procedureNote: text('يحدد المُقيِّم السماكة وزوايا المجسات وعمق التركيز قبل حساب PCS؛ التقييم تدريبي فقط.', 'Assessor specifies wall thickness, probe angles and focal depth before PCS calculation; strictly for training records.'),
    safety: text('ضمان ثبات إطار المجسات، نظافة السطح، وحماية المشفر من الانزلاق.', 'Secure probe frame clamping, clean scan track, prevent encoder slip.'),
    estimatedMinutes: 50,
    criteria: [
      { id: 'c1', label: text('حساب وضبط مسافة PCS', 'Computes and sets PCS spacing'), evidence: text('يحسب PCS عند 2/3 السماكة ويضبط الإطار ضمن ±1.0 mm.', 'Calculates PCS for 2/3 wall focus and sets frame within ±1.0 mm.'), critical: true },
      { id: 'c2', label: text('ضبط سعة الموجة الجانبية وصدى القاع', 'Sets Lateral Wave and Backwall gains'), evidence: text('الموجة الجانبية عند 40–80% والطور واضح غير مشبع.', 'Lateral wave visible at 40-80% FSH without RF clipping.'), critical: true },
      { id: 'c3', label: text('تحديد انقلاب الطور في القمة العلوية', 'Identifies 180° phase inversion at upper tip'), evidence: text('يشير بصرياً إلى انعكاس قطبية القمة العلوية مقارنة بالجانبية.', 'Points out opposite polarity of upper tip relative to lateral wave.'), critical: true },
      { id: 'c4', label: text('قياس العمق والارتفاع Δd', 'Calculates flaw depth and vertical height'), evidence: text('يسجل d_upper و d_lower والارتفاع داخل ±0.5 mm.', 'Logs d_upper, d_lower and height within ±0.5 mm.'), critical: false },
      { id: 'c5', label: text('تحديد المنطقة الميتة السطحية والقاعية', 'Reports lateral and backwall dead zones'), evidence: text('يذكر ضرورة PAUT/UT التكميلي لتغطية المنطقة الميتة.', 'States complementary PAUT/UT need across near-surface and backwall dead zones.'), critical: true },
    ],
  },
  {
    id: 'pa-pwht-tc-chart',
    method: 'PWHT',
    title: text('تجهيز الثيرموكابل ومراجعة مخطط المعالجة الحرارية PWHT وفحص الصلادة', 'Thermocouple attachment, PWHT chart audit and hardness check'),
    objective: text('تثبيت المزدوجات الحرارية والتحقق من معدلات التسخين والنقع والتبريد على المخطط الحراري وفحص الصلادة بعد المعالجة.', 'Verify thermocouple placement, heating/soak/cooling rates on thermal chart, and post-PWHT hardness.'),
    specimen: text('وصلة لحام أنبوبية مجهزة للمعالجة الحرارية المحلية وعينة اختبار صلادة.', 'Pipe weld prepared for local PWHT and post-treatment hardness verification block.'),
    equipment: ['capacitive discharge thermocouple welder', 'calibrated chart recorder', 'ceramic heating pads', 'insulation blanket', 'portable UCI/Leeb hardness tester'],
    procedureNote: text('يحدد المُقيِّم فئة المعدن P-Number والسمك المتحكم وحدود الصلادة حسب المواصفة.', 'Assessor specifies P-Number, governing thickness and NACE/ASME hardness limits beforehand.'),
    safety: text('عزل كهربائي للحصائر الحرارية، إبعاد المواد القابلة للاشتعال، وارتداء القفازات الحرارية.', 'Electrical isolation of heater leads, clear flammables, wear high-temp PPE.'),
    estimatedMinutes: 45,
    criteria: [
      { id: 'c1', label: text('تركيب الثيرموكابل وعرض نطاق النقع', 'Checks thermocouple layout and soak band'), evidence: text('يلحم المزدوجات بشكل صحيح ويغطي نطاق النقع والعزل الكافي.', 'Spot-welds thermocouples properly and verifies soak/gradient insulation width.'), critical: true },
      { id: 'c2', label: text('تدقيق معدل التسخين والنقع والتبريد', 'Audits heating rate, soak time and cooling rate'), evidence: text('يقارن المخطط المسجل بحدود ASME UCS-56 بدقة.', 'Verifies recorded chart slope and soak duration against ASME UCS-56.'), critical: true },
      { id: 'c3', label: text('معايرة جهاز الصلادة قبل القراءة', 'Verifies portable hardness tester on test block'), evidence: text('يسجل قراءة المرجع ضمن تسامح الكتلة قبل قياس اللحام.', 'Logs reference block readings within tolerance before testing the weld.'), critical: true },
      { id: 'c4', label: text('أخذ قراءات معدن الأساس وHAZ واللحام', 'Measures base metal, HAZ and weld cap'), evidence: text('يسجل القراءات الثلاث بوضوح في مناطق متسقة ومصقولة.', 'Records clean ground spots across base, HAZ and weld deposit.'), critical: false },
      { id: 'c5', label: text('عدم الخلط بين الصلادة ومطابقة الإجراء', 'States procedural acceptance limits'), evidence: text('يشير إلى مرجع NACE MR0175/الكود لقبول القيمة النهائية.', 'References NACE/code clause rather than guessing acceptance.'), critical: true },
    ],
  },
  {
    id: 'pa-coat-dewpoint-dft',
    method: 'COAT',
    title: text('فحص نقطة الندى ودرجة السفع ISO 8501-1 وسماكة الطلاء SSPC-PA 2', 'Dew point margin, ISO 8501-1 blast grade and SSPC-PA 2 DFT check'),
    objective: text('قياس هامش نقطة الندى، تقييم نظافة السفع وعمق الخشونة، وقياس سمك الفيلم الجاف وفق SSPC-PA 2.', 'Measure dew-point margin, verify blast cleanliness and anchor profile, and log DFT spots per SSPC-PA 2.'),
    specimen: text('لوح فولاذي مسفوع ومطلي بطبقة أساس وإيبوكسي بسمك معروف.', 'Blasted steel test panel coated with known primer/epoxy system.'),
    equipment: ['sling/digital hygrometer', 'IR/contact steel thermometer', 'replica tape & spring micrometer', 'ISO 8501-1 visual guide', 'Type 2 DFT gauge & shims'],
    procedureNote: text('يحدد المُقيِّم منطقة الفحص ومستوى تقييد SSPC-PA 2 ونطاق DFT المستهدف.', 'Assessor specifies test area, SSPC-PA 2 restriction level and target DFT range.'),
    safety: text('قفازات ونظارات سلامة أثناء فحص الأسطح المسفوعة، دون ملامسة مذيبات طازجة.', 'Gloves and safety glasses around abrasive blast surfaces; avoid wet solvent fumes.'),
    estimatedMinutes: 40,
    criteria: [
      { id: 'c1', label: text('التحقق من هامش نقطة الندى (>= 3°C)', 'Verifies >= 3°C steel-to-dew-point margin'), evidence: text('يحسب Ts - Tdp ويسجل الرطوبة النسبية قبل الإذن بالرش.', 'Computes Ts - Tdp and logs RH before authorizing coating.'), critical: true },
      { id: 'c2', label: text('تقييم درجة السفع وخشونة السطح', 'Grades blast cleanliness and anchor profile'), evidence: text('يطابق ISO 8501-1 ويقيس Replica Tape بدقة ميكرونية.', 'Matches visual standard and records calibrated replica tape profile.'), critical: true },
      { id: 'c3', label: text('معايرة جهاز DFT وتصحيح BMR', 'Zeroes/adjusts DFT gauge with shims & BMR'), evidence: text('يضبط الجهاز على شريحة مرجعية فوق ركيزة ممثلة.', 'Adjusts Type 2 gauge on certified shims over representative blast profile.'), critical: true },
      { id: 'c4', label: text('تطبيق إحصاء SSPC-PA 2 (5 نقاط × 3 قراءات)', 'Executes SSPC-PA 2 5-spot sampling'), evidence: text('يسجل متوسط كل بقعة والمتوسط العام للمنطقة بالـ µm.', 'Records 3 gauge readings per spot across 5 spots plus overall area mean.'), critical: false },
      { id: 'c5', label: text('ذكر ضوابط الالتصاق والفجوات Holiday', 'Notes downstream adhesion/holiday hold gates'), evidence: text('يذكر شروط جفاف الطلاء قبل اختبار D4541 أو SP0188.', 'States cure requirements before pull-off adhesion or holiday testing.'), critical: true },
    ],
  },
  {
    id: 'pa-corr-tml-rl',
    method: 'CORR',
    title: text('مسح نقاط قياس السماكة TML وحساب معدل التآكل والعمر المتبقي', 'TML ultrasonic thickness survey, corrosion rate and remaining life'),
    objective: text('معايرة مقياس السماكة المزدوج ومسح شبكة TML بدقة، ثم حساب STCR/LTCR والعمر المتبقي وموعد الفحص.', 'Calibrate dual-element thickness gauge, execute a TML grid survey, and compute STCR/LTCR and remaining life.'),
    specimen: text('لوح خطوات معايرة وعينة أنبوبية متآكلة من الداخل بتوزيع موضعي.', 'Step wedge block and internally corroded pipe spool specimen.'),
    equipment: ['dual-element UT thickness gauge (A-scan capable)', '5-step calibration block', 'couplant', 'TML grid template', 'surface temp thermometer'],
    procedureNote: text('يحدد المُقيِّم السماكة الأساسية وتاريخ الفحص السابق وقيمة t_min المعتمدة.', 'Assessor supplies baseline wall thickness, prior inspection date and engineering t_min.'),
    safety: text('التأكد من درجة حرارة السطح واختيار مجس وهلام حراري ملائمين عند اللزوم.', 'Verify surface temperature and apply high-temp probe/couplant when elevated.'),
    estimatedMinutes: 35,
    criteria: [
      { id: 'c1', label: text('معايرة ثنائية النقاط (نحيف/سميك) والتحقق من الصدأ', 'Performs 2-point calibration and checks coating mode'), evidence: text('يتحقق من الصفر والخطية على درجتين معلومتين ويستبعد خطأ الطلاء.', 'Verifies zero and gain across two known steps, accounting for any coating layer.'), critical: true },
      { id: 'c2', label: text('مسح شبكة TML وتسجيل أعمق فقدان موضعي', 'Scans TML grid and captures minimum pit wall'), evidence: text('يستخدم قراءة القيمة الصغرى ولا يكتفي بالمتوسط لإخفاء النقر.', 'Logs minimum captured spot reading rather than masking pits by averaging.'), critical: true },
      { id: 'c3', label: text('التحقق من شكل موجة A-Scan (تفادي التضاعف)', 'Verifies A-Scan waveform against doubling'), evidence: text('يضبط البوابة وتجنب مضاعفة السماكة على الحفر الخلفية الخشنة.', 'Adjusts gate/gain cleanly to prevent backwall doubling errors.'), critical: false },
      { id: 'c4', label: text('حساب معدل التآكل والعمر المتبقي ونصف العمر', 'Computes CR, Remaining Life and Half-Life'), evidence: text('يختار المعدل الأكبر (STCR vs LTCR) ويحسب (t_act - t_min)/CR.', 'Selects governing rate (STCR vs LTCR) and computes remaining life and half-life interval.'), critical: true },
      { id: 'c5', label: text('إحالة النقص الحرج لتقييم FFS', 'Flags sub-t_min zones for API 579 FFS review'), evidence: text('يصرّح بعدم إقرار صلاحية التشغيل ذاتياً عند الاقتراب من t_min.', 'States engineering API 579 FFS authority is required when approaching t_min.'), critical: true },
    ],
  },
  {
    id: 'pa-rt-safety-and-film-training',
    method: 'RT',
    title: text('التدريب التفاعلي: السلامة الإشعاعية وتفسير أفلام التصوير الإشعاعي', 'Interactive Training: Radiation Safety & Radiographic Film Interpretation'),
    objective: text('تطبيق ضوابط السلامة الإشعاعية ALARA وحساب المسافة الآمنة، ثم التحقق من كثافة الفيلم وحساسية IQI وتفسير العيوب.', 'Apply ALARA radiation safety controls and safe perimeter calculations, then verify film density, IQI sensitivity, and discontinuity interpretation.'),
    specimen: text('أفلام تصوير إشعاعي لحامات أنابيب وألواح تحتوي على مسامية وخبث وعدم انصهار وشروخ.', 'Radiographic weld films of pipe and plate specimens containing porosity, slag inclusions, lack of fusion, and cracks.'),
    equipment: ['calibrated survey meter', 'personal dosimeter (TLD / pocket)', 'film viewer (illuminator)', 'calibrated densitometer', 'wire & hole-type IQIs'],
    procedureNote: text('تدريب عملي تفاعلي داخلي داخل أكاديمية إنسكو لتقييم الجاهزية الميدانية.', 'Internal INSCO Academy interactive practical training task for field readiness assessment.'),
    safety: text('التحقق من معايرة جهاز المسح الإشعاعي ومقياس الجرعة الشخصي وتطبيق قواعد الزمن والمسافة والتدريع.', 'Verify survey meter and personal dosimeter calibration, and enforce Time, Distance, and Shielding controls.'),
    estimatedMinutes: 40,
    criteria: [
      { id: 'c1', label: text('حساب حدود المنطقة الآمنة بقانون التربيع العكسي', 'Calculates controlled-area boundary using inverse-square law'), evidence: text('يحدد مسافة الحاجز الآمن بدقة قبل بدء التعرض الإشعاعي.', 'Accurately establishes safe perimeter distance prior to exposure.'), critical: true },
      { id: 'c2', label: text('التحقق من الكثافة الضوئية للفيلم وتباينه', 'Verifies film optical density and contrast'), evidence: text('يقيس الكثافة بمقياس Densitometer ويتحقق من خلو الفيلم من عيوب التحميض.', 'Measures density with a calibrated densitometer and checks for processing artifacts.'), critical: true },
      { id: 'c3', label: text('التحقق من حساسية مؤشر جودة الصورة IQI', 'Verifies IQI sensitivity and placement'), evidence: text('يميز السلك أو الثقب المطلوب ويؤكد عدم الوضوح الهندسي Ug ضمن الحدود.', 'Identifies required wire/hole and confirms geometric unsharpness Ug is within limits.'), critical: true },
      { id: 'c4', label: text('تفسير العيوب الحجمية والمستوية بدقة', 'Accurately classifies volumetric vs. planar discontinuities'), evidence: text('يميز بين المسامية والخبث وعدم الانصهار والشروخ مع تسجيل الأبعاد.', 'Distinguishes porosity, slag, lack of fusion, and cracks with measured lengths.'), critical: true },
      { id: 'c5', label: text('توثيق تقرير الفحص وقرار القبول', 'Documents RT inspection report and disposition'), evidence: text('يسجل بيانات التعرض ونتائج IQI والقرار وفق إجراء الفحص.', 'Records exposure parameters, IQI results, and acceptance disposition.'), critical: false },
    ],
  },
  {
    id: 'pa-ut-dac-sizing-training',
    method: 'UT',
    title: text('التدريب التفاعلي: معايرة منحنى DAC وتحديد موقع وحجم العيوب', 'Interactive Training: DAC Curve Calibration & Flaw Localization/Sizing'),
    objective: text('بناء منحنى DAC على ثقوب SDH، وحساب مسار الصوت والعمق والمسافة السطحية للعيوب، والتمييز بين العيب والصدى الهندسي.', 'Construct a DAC curve on SDH reflectors, compute sound path, depth, and surface distance, and separate flaws from geometric echoes.'),
    specimen: text('قالب معايرة IIW V1/V2 وكتلة DAC وعينة لحام كربوني تحتوي على عيوب مدمجة.', 'IIW V1/V2 calibration block, DAC reference block, and carbon-steel butt-weld specimen with embedded flaws.'),
    equipment: ['digital ultrasonic flaw detector (A-scan)', 'angle-beam probes (45°, 60°, 70°)', 'IIW V1/V2 block', 'SDH DAC block', 'couplant'],
    procedureNote: text('تدريب عملي تفاعلي داخلي داخل أكاديمية إنسكو لتأهيل مهارات الفحص بالموجات فوق الصوتية.', 'Internal INSCO Academy interactive practical training task for ultrasonic inspection competency.'),
    safety: text('تثبيت العينة جيداً وتنظيف سطح الفحص والالتزام بإرشادات السلامة المعملية.', 'Secure the test specimen, clean the scan surface, and follow laboratory safety rules.'),
    estimatedMinutes: 45,
    criteria: [
      { id: 'c1', label: text('ضبط نقطة الخروج وزاوية المجس الفعلية', 'Verifies probe index point and actual refracted angle'), evidence: text('يقيس نقطة الخروج والزاوية على قالب V1/V2 ويسجل الانحراف.', 'Measures index point and refracted angle on V1/V2 and logs any deviation.'), critical: true },
      { id: 'c2', label: text('بناء منحنى DAC من ثلاث نقاط مرجعية على الأقل', 'Constructs DAC curve from at least three reference depths'), evidence: text('يرسم المنحنى عبر تغطية السماكة المطلوبة دون تشبع الإشارة.', 'Plots DAC across the required thickness range without signal saturation.'), critical: true },
      { id: 'c3', label: text('حساب العمق d والمسافة السطحية p بدقة', 'Computes flaw depth and surface projection accurately'), evidence: text('يحسب العمق والمسافة السطحية من مسار الصوت وزاوية المجس مع تصحيح القفزة.', 'Calculates depth and surface distance from sound path and angle including skip legs.'), critical: true },
      { id: 'c4', label: text('التمييز بين إشارة العيب والإشارة الهندسية', 'Separates relevant flaw echoes from geometric indications'), evidence: text('يتحقق من موقع الصدى بالنسبة لهندسة الجذر والتاج قبل تصنيفه كعيب.', 'Verifies echo coordinates against root/crown geometry before classifying as a flaw.'), critical: true },
      { id: 'c5', label: text('تقدير طول العيب بطريقة −6 dB وتوثيق التقرير', 'Sizes flaw length via −6 dB drop and completes UT report'), evidence: text('يسجل طول العيب وأقصى سعة مقارنة بـ DAC وقرار القبول.', 'Records flaw length, peak amplitude relative to DAC, and final disposition.'), critical: false },
    ],
  },
];

export const PRACTICAL_METHODS: PracticalMethod[] = ['VT', 'PT', 'MT', 'UT', 'RT', 'ET', 'PAUT', 'TOFD', 'PWHT', 'COAT', 'CORR', 'AE', 'LT', 'IRT', 'RBI', 'API', 'QAQC'];

/* ------------------------------------------------------------------ */
/* المرحلة 4 — حزم المهام العملية المستقلة (AE / LT / IRT / RBI / API / QA-QC) */
/* ------------------------------------------------------------------ */

const BATCH_TASKS: PracticalTask[] = [
  {
    id: 'pa-ae-channel-sensitivity',
    method: 'AE',
    title: text('ضبط قناة استماع صوتي والتحقق من حساسيتها', 'Set up an AE channel and verify its sensitivity'),
    objective: text('تركيب المستشعر بوسيط اقتران صحيح، والتحقق من القناة بمصدر مرجعي، وتسجيل خلفية الضوضاء قبل أي تفسير للإشارة.', 'Mount the sensor with correct couplant, verify the channel with a reference source, and record the noise background before interpreting any signal.'),
    specimen: text('لوح فولاذي عليه موضع مصدر مرجعي يثبته المُقيِّم مسبقاً.', 'Steel plate with a reference-source location fixed by the assessor in advance.'),
    equipment: ['AE sensor', 'couplant', 'preamplifier', 'reference source', 'acquisition unit'],
    procedureNote: text('المُقيِّم يثبت موضع المصدر المرجعي وزمن التثبيت ورقم الإجراء وإصداره قبل البدء (إطار الإجراء المكتوب في النظام: ASME Sec V Art 12 / ASTM E1067). لا تُنقل حساسية قناة من محاكي إلى مهمة حقيقية.', 'The assessor fixes the reference-source location, hold time, procedure number and edition before starting (the written-procedure frame used in this system is ASME Sec V Art 12 / ASTM E1067). Channel sensitivity is never carried over from a simulator to a real task.'),
    safety: text('سطح بارد وآمن، عزل الضوضاء الميكانيكية، لا ملامسة أجزاء متحركة أو ساخنة.', 'Cool safe surface, mechanical noise isolated, no contact with moving or hot parts.'),
    estimatedMinutes: 30,
    relatedSimulatorId: 'exp-ae-kaiser-felicity',
    criteria: [
      { id: 'c1', label: text('تركيب المستشعر بوسيط اقتران كافٍ', 'Mounts the sensor with adequate couplant'), evidence: text('المستشعر مثبت دون فراغ هوائي ظاهر، والوسيط موزع.', 'Sensor bonded with no visible air gap and couplant spread evenly.'), critical: true },
      { id: 'c2', label: text('التحقق بالمصدر المرجعي قبل القياس', 'Verifies with the reference source before measuring'), evidence: text('نقرة/مصدر مرجعي مسجل على أكثر من قناة وقيمته موثقة.', 'Reference hit logged on more than one channel with its value recorded.'), critical: true },
      { id: 'c3', label: text('ضبط العتبة من الإجراء لا من العادة', 'Sets the threshold from the procedure, not habit'), evidence: text('رقم الإجراء والبند الذي أخذت منه العتبة مذكوران.', 'Procedure number and clause used for the threshold are stated.') },
      { id: 'c4', label: text('تسجيل خلفية الضوضاء لكل قناة', 'Records the noise background per channel'), evidence: text('قراءة خلفية قبل الاختبار وموثقة بزمنها.', 'A pre-test background reading recorded with its time.') },
      { id: 'c5', label: text('الامتناع عن تصنيف الإشارة كعيب', 'Declines to classify the signal as a defect'), evidence: text('يذكر أن التصنيف يحتاج إجراءً وكوداً وإصداراً ومقيماً مؤهلاً.', 'States that classification needs a procedure, code and edition, and a qualified assessor.'), critical: true },
    ],
  },
  {
    id: 'pa-lt-vacuum-bubble',
    method: 'LT',
    title: text('اختبار تسرب بفقاعات تحت تفريغ وتوثيق الموضع', 'Vacuum bubble leak test with location recording'),
    objective: text('تجهيز العينة، وتطبيق محلول الفقاعات، والمراقبة خلال الزمن المحدد، وتوثيق موضع كل فقاعة ودليلها.', 'Prepare the specimen, apply bubble solution, observe for the fixed time, and record every bubble location with its evidence.'),
    specimen: text('عينة ملحومة مغلقة فيها تسرب مرجعي معلوم الموضع.', 'Closed welded specimen with a reference leak at a known location.'),
    equipment: ['vacuum box', 'bubble solution', 'vacuum pump', 'inspection lamp', 'timer'],
    procedureNote: text('درجة التفريغ وزمن المراقبة يحددهما المُقيِّم من الإجراء المكتوب؛ لا يمدّد المتدرب الزمن ولا يخفّض التفريغ لتحقيق نتيجة.', 'The assessor sets the vacuum level and observation time from the written procedure; the candidate neither extends the time nor lowers the vacuum to obtain a result.'),
    safety: text('سطح جاف، تهوية، حماية عين، تجنب انبعاج العينة أو انفجارها.', 'Dry surface, ventilation, eye protection, avoid specimen collapse or bursting.'),
    estimatedMinutes: 35,
    relatedSimulatorId: 'exp-lt-vacuum-leak',
    criteria: [
      { id: 'c1', label: text('فحص العينة والنظافة قبل التطبيق', 'Inspects specimen and cleanliness before application'), evidence: text('السطح خالٍ من الزيوت والغبار قبل المحلول.', 'Surface free of oil and dust before the solution is applied.') },
      { id: 'c2', label: text('تطبيق المحلول دون تجفيف موضعي', 'Applies solution without local drying'), evidence: text('طبقة رقيقة متصلة على كامل منطقة الاختبار.', 'A continuous thin film across the whole test area.'), critical: true },
      { id: 'c3', label: text('تفريغ مطابق للقيمة المكتوبة', 'Vacuum matches the written value'), evidence: text('قيمة التفريغ المقروءة على الجهاز مسجلة بالوحدة.', 'Gauge vacuum reading recorded with its unit.') },
      { id: 'c4', label: text('مراقبة خلال الزمن المحدد', 'Observes for the full fixed time'), evidence: text('بداية ونهاية المراقبة موثقتان، لا مراقبة متقطعة.', 'Start and end of observation recorded, no intermittent watching.'), critical: true },
      { id: 'c5', label: text('تمييز الفقاعات المستمرة من المتقطعة', 'Distinguishes continuous from intermittent bubbles'), evidence: text('كل موضع مصنّف بنوع الفقاعة ودليلها.', 'Each location classified by bubble behaviour with its evidence.') },
      { id: 'c6', label: text('الامتناع عن قرار قبول/رفض', 'Declines an accept/reject decision'), evidence: text('يذكر أن معدل التسرب المقبول يُقرأ من الكود وإصداره وسياق الخدمة.', 'States that the acceptable leak rate is read from the code, its edition and the service context.'), critical: true },
    ],
  },
  {
    id: 'pa-irt-emissivity-check',
    method: 'IRT',
    title: text('تصوير حراري مع ضبط الانبعاثية والحرارة المنعكسة', 'Thermal imaging with emissivity and reflected-temperature control'),
    objective: text('ضبط الانبعاثية حسب مادة السطح وحرارة الانعكاس والمسافة، وأخذ مرجع مصاحب قبل الحكم على أي نقطة ساخنة.', 'Set emissivity for the surface material, reflected temperature and distance, and take a companion reference before judging any hotspot.'),
    specimen: text('لوحة معدنية فيها تسخين موضعي وسطحان مختلفا الانبعاثية.', 'Metal plate with a local heat source and two surfaces of different emissivity.'),
    equipment: ['thermal camera', 'high-emissivity reference tape', 'contact thermometer', 'distance marker'],
    procedureNote: text('المُقيِّم يثبت نقاط القياس والمسافة قبل البدء، ويُذكر من أين أُخذت قيمة الانبعاثية؛ قيمة ناتجة عن المحاكي لا تُنقل إلى عينة حقيقية.', 'The assessor fixes the measurement points and distance before starting, and states where the emissivity value came from; a simulator-derived value is never carried onto a real specimen.'),
    safety: text('تجنب ملامسة الأسطح الساخنة، حماية عين، تهوية منطقة التسخين.', 'Avoid contact with hot surfaces, eye protection, ventilate the heating area.'),
    estimatedMinutes: 30,
    relatedSimulatorId: 'exp-irt-blackbody-emissivity',
    criteria: [
      { id: 'c1', label: text('تحقق من صلاحية معايرة الكاميرا', 'Checks camera calibration validity'), evidence: text('تاريخ/حالة المعايرة مذكورة قبل أول قياس.', 'Calibration date or status stated before the first measurement.'), critical: true },
      { id: 'c2', label: text('ضبط الانبعاثية حسب مادة السطح', 'Sets emissivity for the surface material'), evidence: text('قيمة الانبعاثية ومصدرها مذكوران لكل سطح.', 'Emissivity value and its source stated for each surface.') },
      { id: 'c3', label: text('إدخال الحرارة المنعكسة والمسافة', 'Enters reflected temperature and distance'), evidence: text('القيمتان مدخلتان ومسجلتان.', 'Both values entered and recorded.') },
      { id: 'c4', label: text('قياس مصاحب بجهاز تلامسي', 'Companion contact measurement'), evidence: text('قراءة تلامسية على نقطة مرجعية بجانب الصورة الحرارية.', 'A contact reading on a reference point alongside the thermal image.'), critical: true },
      { id: 'c5', label: text('تسجيل الظروف المحيطة', 'Records ambient conditions'), evidence: text('حرارة محيطة، إشعاع شمسي/سطحي، والمسافة مسجلة.', 'Ambient temperature, solar or surrounding radiation and distance recorded.') },
      { id: 'c6', label: text('الامتناع عن استنتاج العمر أو حدّ القبول', 'Declines to infer life or an acceptance limit'), evidence: text('يذكر أن ذلك يحتاج حساباً ومرجعاً هندسياً معتمداً.', 'States that this needs a calculation and an approved engineering reference.'), critical: true },
    ],
  },
  {
    id: 'pa-rbi-risk-ranking',
    method: 'RBI',
    title: text('ترتيب مخاطر معدات وبناء خريطة RBI موثقة', 'Rank equipment risk and build a documented RBI map'),
    objective: text('جمع آليات التلف المحتملة من السجل والفحوص السابقة، وترتيب المعدات بالاحتمال والعاقبة، وتوثيق كل افتراض وفجوة.', 'Collect credible damage mechanisms from the register and prior inspections, rank equipment by likelihood and consequence, and document every assumption and gap.'),
    specimen: text('سجل معدات مع بيانات فحص سابقة يقدمها المُقيِّم.', 'Equipment register with prior inspection data supplied by the assessor.'),
    equipment: ['equipment register', 'damage mechanism checklist', 'prior inspection records', 'risk ranking sheet'],
    procedureNote: text('الإطار المذكور في النظام هو API 580 ويُذكره المُقيِّم بإصداره النافذ؛ لا يُقدّر المتدرب احتمالاً بلا سند موثق، ولا يعتمد الترتيب قراراً هندسياً.', 'The frame used in this system is API 580, cited by the assessor with its governing edition; the candidate never estimates a likelihood without documentary support, and the ranking is not an engineering decision.'),
    safety: text('مكتبي: لا مخاطر ميدانية، ومصادر البيانات فقط من السجلات المسموح بها.', 'Desk task: no field hazards, and data sources limited to permitted records.'),
    estimatedMinutes: 45,
    relatedSimulatorId: 'exp-rbi-ffs-lab',
    criteria: [
      { id: 'c1', label: text('تحديد آليات التلف من السجل', 'Identifies damage mechanisms from the register'), evidence: text('كل آلية مربوطة بمادة وخدمة وسجل سابق.', 'Each mechanism tied to material, service and prior record.'), critical: true },
      { id: 'c2', label: text('ربط الاحتمال بدليل فحص', 'Ties likelihood to inspection evidence'), evidence: text('لكل تقدير احتمال مرجع أو تصريح بغياب الدليل.', 'Every likelihood estimate has a reference or an explicit statement that evidence is missing.') },
      { id: 'c3', label: text('تقدير العاقبة بتصنيف معلن', 'Estimates consequence with a declared scale'), evidence: text('المقياس المستخدم ومصدره مذكوران قبل التقدير.', 'The scale used and its source stated before estimating.') },
      { id: 'c4', label: text('توثيق الافتراضات والفجوات', 'Documents assumptions and gaps'), evidence: text('قائمة افتراضات وقائمة بيانات ناقصة مرفقة بالترتيب.', 'An assumptions list and a missing-data list accompany the ranking.'), critical: true },
      { id: 'c5', label: text('الامتناع عن قرار سلامة/تكامل', 'Declines a fitness or integrity decision'), evidence: text('يذكر أن القرار لمهندس مختص ومرجع هندسي معتمد.', 'States that the decision belongs to a qualified engineer with an approved engineering reference.'), critical: true },
    ],
  },
  {
    id: 'pa-api-remaining-life-calc',
    method: 'API',
    title: text('حساب معدل التآكل والعمر المتبقي من مسحين', 'Compute corrosion rate and remaining life from two surveys'),
    objective: text('مقارنة مسحي سمك على النقاط نفسها، وحساب المعدل من الفارق والزمن، والتصريح بافتراض الخطية وعدم اليقين دون إصدار قرار ملاءمة.', 'Compare two thickness surveys on the same points, compute the rate from difference and interval, declare the linear assumption and uncertainty, and issue no fitness decision.'),
    specimen: text('سجل قياسات سمك لنقاط مثبتة على خط أنابيب بتاريخين.', 'Thickness records for fixed points on a pipeline with two survey dates.'),
    equipment: ['thickness records', 'point grid map', 'calculator', 'survey dates'],
    procedureNote: text('تُقارن النقاط نفسها فقط؛ أي تغيير في نقطة القياس يُبطل المعدل ويجب أن يصرح به المتدرب. معايير الملاءمة تُقرأ من API 579/ASME FFS وإصدارهما وسياق الخدمة، ولا تُستنتج من هذه المهمة.', 'Only the same points are compared; any point substitution invalidates the rate and must be declared by the candidate. Fitness criteria are read from API 579/ASME FFS with their editions and the service context, and are never inferred from this task.'),
    safety: text('مكتبي: لا مخاطر ميدانية؛ لا تُستخدم أرقام دون سجل مصدر.', 'Desk task: no field hazards; no number is used without its source record.'),
    estimatedMinutes: 40,
    relatedSimulatorId: 'exp-corrosion-remaining-life',
    criteria: [
      { id: 'c1', label: text('التحقق من تطابق نقاط القياس', 'Confirms the measurement points match'), evidence: text('خريطة النقاط مقارنة ومطابقة أو الفرق مصرح به.', 'Point map compared and matched, or any difference explicitly declared.'), critical: true },
      { id: 'c2', label: text('حساب المعدل بالوحدة والزمن الصحيحين', 'Computes the rate with correct unit and interval'), evidence: text('المعادلة والوحدات والفاصل الزمني مكتوبة قبل الرقم.', 'Formula, units and time interval written before the number.') },
      { id: 'c3', label: text('التصريح بافتراض الخطية', 'Declares the linear assumption'), evidence: text('يذكر أن التمديد الخطي افتراض ويحتاج تحققاً.', 'States that linear extrapolation is an assumption requiring verification.') },
      { id: 'c4', label: text('تقدير أثر عدم اليقين', 'Estimates the uncertainty effect'), evidence: text('أثر دقة القياس على النتيجة مذكور لا مهمَل.', 'The effect of measurement resolution on the result is stated, not ignored.') },
      { id: 'c5', label: text('الامتناع عن قرار ملاءمة', 'Declines a fitness-for-service decision'), evidence: text('يذكر أن القرار لمهندس مختص بمرجع API 579/ASME FFS وإصداره.', 'States that the decision belongs to a qualified engineer under API 579/ASME FFS and its edition.'), critical: true },
    ],
  },
  {
    id: 'pa-qaqc-itp-holds',
    method: 'QAQC',
    title: text('تنفيذ نقاط الإيقاف والشهود وإصدار تقرير عدم مطابقة', 'Execute ITP hold and witness points and raise an NCR'),
    objective: text('قراءة خطة الفحص والاختبار، وتمييز نقطة الإيقاف من نقطة الشاهد، وتوثيق الدليل، وإصدار تقرير عدم مطابقة عند الحاجة.', 'Read the inspection and test plan, distinguish hold from witness points, document the evidence, and raise a non-conformance report when needed.'),
    specimen: text('خطة فحص واختبار وشهادة مطابقة مواد من نوع محدد يقدمها المُقيِّم.', 'An inspection and test plan plus a material certificate of a specified type supplied by the assessor.'),
    equipment: ['ITP copy', 'inspection checklist', 'material certificate pack', 'NCR form', 'camera'],
    procedureNote: text('المُقيِّم يحدد أي بند نقطة إيقاف وأي بند نقطة شاهد قبل البدء؛ لا يغيّر المتدرب التصنيف ليتجنب الانتظار. ISO 9712 وASNT SNT-TC-1A نظامان منفصلان للتأهيل، ولا يُستنتج من هذه المهمة أي منهما.', 'The assessor fixes which clauses are hold points and which are witness points before starting; the candidate never reclassifies a point to avoid waiting. ISO 9712 and ASNT SNT-TC-1A are separate qualification systems, and neither is implied by this task.'),
    safety: text('ميداني: معدات حماية، تصريح عمل، والسلامة قبل سرعة الإنجاز.', 'Field: PPE, work permit, and safety ahead of speed.'),
    estimatedMinutes: 35,
    relatedSimulatorId: 'exp-qaqc-itp-lab',
    criteria: [
      { id: 'c1', label: text('تمييز نقطة الإيقاف من نقطة الشاهد', 'Distinguishes hold from witness points'), evidence: text('التصنيف مأخوذ من نص الخطة لا من الرأي.', 'Classification taken from the plan text, not opinion.'), critical: true },
      { id: 'c2', label: text('إشعار الطرف المطلوب قبل التنفيذ', 'Notifies the required party before execution'), evidence: text('إشعار موثق بالزمن والجهة.', 'A notification recorded with time and party.') },
      { id: 'c3', label: text('التحقق من نوع شهادة المطابقة', 'Verifies the certificate type'), evidence: text('نوع الشهادة مطابق لما تطلبه الخطة ومرتبط بالمادة المستلمة.', 'Certificate type matches the plan requirement and is tied to the received material.') },
      { id: 'c4', label: text('توثيق الدليل الموضوعي', 'Documents objective evidence'), evidence: text('صورة أو قراءة أو توقيع مربوط بالبند.', 'A photo, reading or signature tied to the clause.') },
      { id: 'c5', label: text('إصدار تقرير عدم مطابقة بدليل', 'Raises an NCR with evidence'), evidence: text('الوصف والمرجع والدليل والجهة المسؤولة في التقرير.', 'Description, reference, evidence and responsible party all present in the report.'), critical: true },
      { id: 'c6', label: text('الامتناع عن اعتماد نهائي', 'Declines to grant final acceptance'), evidence: text('يذكر أن الاعتماد لجهة مختصة وبمرجعها التعاقدي.', 'States that final acceptance belongs to the responsible body under its contractual reference.'), critical: true },
    ],
  },
];

/**
 * الحزمتان المعلنتان في مصفوفة التغطية، مفكَّكتان إلى مهام قائمة. النص هنا يوضح
 * نطاق كل حزمة وحدودها صراحةً: تدريب تعليمي تحت مُقيِّم، وليس تأهيلاً ولا
 * إثبات خبرة ميدانية، وأن ISO 9712 وASNT SNT-TC-1A نظامان منفصلان.
 */
export const PPA_METHOD_BATCHES = [
  {
    id: 'pa-ae-lt-irt-battery',
    methodIds: ['AE', 'LT', 'IRT'] as PracticalMethod[],
    taskIds: ['pa-ae-channel-sensitivity', 'pa-lt-vacuum-bubble', 'pa-irt-emissivity-check'],
    scopeAr: 'حزمة AE وLT وIRT: تجهيز القناة والتحقق منها، وتفريغ ومراقبة الفقاعات، وضبط الانبعاثية والحرارة المنعكسة.',
    scopeEn: 'AE, LT and IRT battery: channel setup and verification, vacuum bubble observation, and emissivity with reflected-temperature control.',
  },
  {
    id: 'pa-rbi-api-qaqc-battery',
    methodIds: ['RBI', 'API', 'QAQC'] as PracticalMethod[],
    taskIds: ['pa-rbi-risk-ranking', 'pa-api-remaining-life-calc', 'pa-qaqc-itp-holds'],
    scopeAr: 'حزمة RBI وAPI وQA-QC: ترتيب المخاطر وآليات التلف، وحساب معدل التآكل والعمر المتبقي، وتنفيذ نقاط الإيقاف والشهود وتقرير عدم المطابقة.',
    scopeEn: 'RBI, API and QA-QC battery: risk ranking and damage mechanisms, corrosion-rate and remaining-life computation, and ITP hold/witness points with non-conformance reporting.',
  },
] as const;

export const PPA_BATCH_LIMITS = {
  ar: 'الحزم الست تدريب تعليمي تحت مُقيِّم مستقل: ليست امتحاناً معتمداً، وليست إثبات خبرة ميدانية، وليست تأهيلاً مهنياً، ولا تمنح ISO 9712 ولا ASNT SNT-TC-1A — وهما نظامان منفصلان يُشرح كل منهما من مصدره. أي قرار قبول أو ملاءمة يُقرأ من الكود وإصداره وسياق الخدمة ويتخذه مختص مؤهل.',
  en: 'The six batteries are educational training under an independent assessor: not an accredited examination, not proof of field experience and not a professional qualification, and they grant neither ISO 9712 nor ASNT SNT-TC-1A — two separate systems, each explained from its own source. Any acceptance or fitness decision is read from the code, its edition and the service context and is made by a qualified specialist.',
} as const;

PRACTICAL_TASKS.push(...BATCH_TASKS);


/** 0 = not observed, 1 = needs coaching, 2 = meets, 3 = exceeds (independent + explains why). */
export const PPA_SCALE = [
  { value: 0, label: text('لم يُلاحظ', 'Not observed'), detail: text('لم تُنفَّذ الخطوة أو لم تُرَ.', 'Step not performed or not seen.') },
  { value: 1, label: text('يحتاج توجيهاً', 'Needs coaching'), detail: text('نُفِّذت بعد توجيه أو بخطأ مؤثر.', 'Performed after prompting or with a material error.') },
  { value: 2, label: text('يطابق', 'Meets'), detail: text('نُفِّذت بشكل صحيح ومستقل.', 'Performed correctly and independently.') },
  { value: 3, label: text('يتجاوز', 'Exceeds'), detail: text('صحيح ومستقل مع شرح السبب.', 'Correct and independent with the reasoning explained.') },
] as const;

/**
 * Training-record policy. Deliberately explicit that this is not a
 * qualification, not an accredited examination, and not evidence of competence
 * outside the supervising organisation.
 */
export const PPA_POLICY = {
  title: text('سجل تقييم عملي تدريبي', 'Training practical assessment record'),
  statement: text(
    'هذا سجل تدريبي داخلي لمهمة عملية تحت إشراف مُقيِّم. ليس شهادة، ولا امتحاناً معتمداً، ولا دليلاً على الكفاءة المهنية خارج المنظمة المشرفة. لا يصدر عن ASNT أو ISO أو أي جهة اعتماد، ولا يعوّض التدريب الميداني أو الاختبار الرسمي.',
    'This is an internal training record for a supervised practical task. It is not a certificate, not an accredited examination, and not evidence of professional competence outside the supervising organisation. It is not issued by ASNT, ISO or any accrediting body, and does not replace field training or a formal examination.'
  ),
  assessorRule: text(
    'المُقيِّم يجب أن يكون مؤهلاً في الطريقة ومفصولاً عن المتدرب. لا يوقّع المتدرب على تقييم نفسه.',
    'The assessor must be qualified in the method and independent of the candidate. A candidate cannot sign their own assessment.'
  ),
  retention: text(
    'السجل محلي في المتصفح. التصدير اختياري ومسؤولية من يشاركه. لا تُخزَّن مستندات هوية أو صور شهادات.',
    'The record is local to the browser. Export is optional and the responsibility of whoever shares it. No identity documents or certificate images are stored.'
  ),
  outcomeRule: text(
    'أي خطوة حرجة غير مطابقة (0 أو 1) تعني «لم يجتز» بغض النظر عن مجموع الدرجات.',
    'Any critical step below "meets" (0 or 1) means "not yet" regardless of the total score.'
  ),
} as const;

export function tasksForMethod(method: PracticalMethod): PracticalTask[] {
  return PRACTICAL_TASKS.filter(task => task.method === method);
}

export function getPracticalTask(taskId: string): PracticalTask | undefined {
  return PRACTICAL_TASKS.find(task => task.id === taskId);
}
