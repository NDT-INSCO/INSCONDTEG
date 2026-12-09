import {
  CurriculumModule,
  ModuleCodeTraining,
  ModuleExplanationSection,
  ModuleWorkedExample,
} from '../../../types';

export interface ModuleTeachingPatch {
  quizId?: string;
  technicalSummaryAr: string;
  technicalSummaryEn: string;
  reviewNoteAr: string;
  reviewNoteEn: string;
  explanationSections: ModuleExplanationSection[];
  workedExamples: ModuleWorkedExample[];
  codeTraining: ModuleCodeTraining;
}

export function applyModuleTeachingPatches(
  modules: CurriculumModule[],
  patches: Record<string, ModuleTeachingPatch>
): CurriculumModule[] {
  return modules.map((mod) => {
    const patch = patches[mod.id];
    if (!patch) return mod;
    return {
      ...mod,
      quizId: mod.quizId || patch.quizId,
      technicalSummaryAr: patch.technicalSummaryAr,
      technicalSummaryEn: patch.technicalSummaryEn,
      reviewNoteAr: patch.reviewNoteAr,
      reviewNoteEn: patch.reviewNoteEn,
      explanationSections: patch.explanationSections,
      workedExamples: patch.workedExamples,
      codeTraining: patch.codeTraining,
    };
  });
}

export const CONVENTIONAL_TEACHING_PATCHES: Record<string, ModuleTeachingPatch> = {
  mod_c_acad_1: {
    quizId: 'q_acad1_pack',
    technicalSummaryAr:
      'تمهيد هندسي صارم لفيزياء الموجات المرنة في الجوامد: لماذا نستخدم موجات القص المائلة في فحص اللحام، وكيف نحسب زاوية الانكسار بـ Snell وطول المنطقة القريبة لتجنب التقييم الخاطئ للعيوب.',
    technicalSummaryEn:
      'Rigorous wave physics in elastic solids: why shear angle beams inspect welds, how Snell’s Law governs wedge refraction, and why near-field Fresnel boundaries dictate sizing validity.',
    reviewNoteAr: 'مراجعة أكاديمية: معادلات الموجات، قانون سنيل، وطول المنطقة القريبة وفق منهج التأسيس الجامعي لعلوم الفحص.',
    reviewNoteEn: 'Academic review: Elastic wave laws, Snell refraction, and Fresnel near-field geometry aligned with ASME Sec V.',
    explanationSections: [
      {
        titleAr: '١. الأنماط الموجية والتحويل النمطي (Mode Conversion)',
        titleEn: '1. Elastic Wave Modes & Mode Conversion at Interfaces',
        bodyAr:
          'تنتشر الموجات الطولية (Longitudinal) باهتزاز الجزيئات في نفس اتجاه انتشار الموجة وبسرعة أعلى (~5920 m/s في الفولاذ الكربوني)، بينما تهتز موجات القص (Shear) عمودياً على خط الانتشار بنصف السرعة تقريباً (~3240 m/s). عند سقوط حزمة طولية من إسفين بلاستيكي (Perspex ≈ 2730 m/s) بزاوية مائلة على سطح الفولاذ، تنقسم الطاقة عند الحد الفاصل إلى موجة طولية منكسرة وموجة قصية منكسرة وفق قانون سنيل.',
        bodyEn:
          'Longitudinal waves oscillate parallel to propagation (~5920 m/s in carbon steel), while shear waves oscillate perpendicular to travel at roughly half that velocity (~3240 m/s). When an oblique beam from an acrylic wedge (~2730 m/s) strikes steel, interface boundary conditions partition energy into refracted longitudinal and shear modes per Snell’s Law.',
        pitfallAr:
          'خطأ شائع: اختيار زاوية إسفين بين الزاوية الحرجة الأولى (~27.6° للقص 90° طولي) وتركها أقل منها؛ فيدخل للمعدن نمطان في نفس اللحظة مما يملأ شاشة A-scan بأصداء مضاعفة يصعب تفسيرها.',
        pitfallEn:
          'Common pitfall: designing a wedge angle below the first critical angle (~27.6°); both longitudinal and shear modes propagate simultaneously, creating confusing dual echoes on the A-scan.',
      },
      {
        titleAr: '٢. المنطقة القريبة (Fresnel Zone) وتشتت الحزمة في المجال البعيد',
        titleEn: '2. Near-Field Fresnel Oscillations vs Far-Field Beam Spread',
        bodyAr:
          'أمام بلورة المسبار مباشرة تتداخل الموجات الصغيرة فتتذبذب الشدة الصوتية صعوداً وهبوطاً ضمن مسافة المنطقة القريبة N = D²f / (4v). بعد مسافة N تصبح الحزمة منتظمة وتتناقص شدتها تدريجياً مع زاوية تشتت sin(α) = 1.22 λ / D. لذا يجب إجراء مقارنات السعة الحساسة مثل DAC بعد المنطقة القريبة أو بعد معايرة دقيقة.',
        bodyEn:
          'Directly in front of the piezo crystal, constructive/destructive wavelet interference produces pressure peaks and nulls throughout the Fresnel zone N = D²f/(4v). Beyond N (far field), intensity decays smoothly as the beam spreads by sin(α)=1.22 λ/D. Quantitative amplitude sizing (DAC) is most reliable in the smooth far field.',
        pitfallAr:
          'رفع التردد يحسّن القدرة التفصيلية بتصغير λ، لكنه يُطيل المنطقة القريبة N ويزيد التوهين السريع في المعادن خشنة الحبيبات مثل المسبوكات والفولاذ الأوستنيتي المقاوم للصدأ.',
        pitfallEn:
          'Increasing frequency shrinks λ and boosts small-flaw resolution, yet elongates the near-field N and accelerates scattering attenuation in coarse-grained austenitic welds and castings.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_acad1_snell',
        titleAr: 'مثال حسابي ١: تصميم زاوية إسفين الأكريليك (Perspex/PMMA) لإنتاج موجة قص بزاوية 60° في الفولاذ',
        titleEn: 'Worked Example 1: Calculating Acrylic Wedge Angle for a 60° Shear Beam in Steel',
        scenarioAr:
          'تحتاج لتوليد حزمة قص بزاوية انكسار θ₂ = 60° داخل فولاذ كربوني (v_s = 3240 m/s) باستخدام إسفين من الأكريليك سرعته الطولية v₁ = 2730 m/s.',
        scenarioEn:
          'You must refract a 60° shear wave inside carbon steel (v_s = 3240 m/s) using an acrylic Perspex wedge with longitudinal speed v₁ = 2730 m/s.',
        formula: 'sin(θ₁) = (v₁ / v₂) × sin(θ₂)',
        stepsAr: [
          'تحقق من أن الناتج يقع فوق الزاوية الحرجة الأولى: θ_crit1 = arcsin(2730 / 5920) = 27.5° وقبل الثانية arcsin(2730 / 3240) = 57.4°.',
          'عوض في معادلة سنيل: sin(θ₁) = (2730 / 3240) × sin(60°) = 0.8426 × 0.8660 = 0.7297.',
          'احسب زاوية السقوط في الإسفين: θ₁ = arcsin(0.7297) ≈ 46.86°.',
        ],
        stepsEn: [
          'Verify range lies cleanly between 1st critical angle arcsin(2730/5920)=27.5° and 2nd critical angle arcsin(2730/3240)=57.4°.',
          'Substitute into Snell’s Law: sin(θ₁) = (2730 / 3240) × sin(60°) = 0.8426 × 0.8660 = 0.7297.',
          'Take inverse sine: wedge incident angle θ₁ = arcsin(0.7297) ≈ 46.86°.',
        ],
        conclusionAr: 'يُصنَع الإسفين بزاوية سقوط ~46.9°؛ ولأنها أكبر من 27.5° وأصغر من 57.4° تنتقل موجة قص نقية 60° دون تداخل موجة طولية.',
        conclusionEn: 'Machining the wedge at ~46.9° generates a pure 60° shear wave free from mode-converted longitudinal ghosts.',
      },
      {
        id: 'ex_acad1_nearfield',
        titleAr: 'مثال حسابي ٢: حساب طول المنطقة القريبة N في الصلب الكربوني عند 4 MHz',
        titleEn: 'Worked Example 2: Near-Field Length Calculation for a 4 MHz Straight Probe',
        scenarioAr:
          'مسبار عمودي قطره الفعال D = 12 mm بتردد f = 4 MHz يفحص لوح فولاذ بسرعة طولية v = 5920 m/s.',
        scenarioEn:
          'A normal-beam transducer with crystal diameter D = 12 mm at f = 4 MHz inspects steel (v = 5920 m/s).',
        formula: 'λ = v / f   |   N = D² / (4 × λ)',
        stepsAr: [
          'وحّد الوحدات إلى المليمتر: v = 5,920,000 mm/s و f = 4,000,000 Hz.',
          'احسب الطول الموجي: λ = 5,920,000 / 4,000,000 = 1.48 mm.',
          'احسب المنطقة القريبة: N = 12² / (4 × 1.48) = 144 / 5.92 = 24.3 mm.',
        ],
        stepsEn: [
          'Harmonize units to mm: v = 5,920,000 mm/s, f = 4,000,000 Hz.',
          'Wavelength λ = 5,920,000 / 4,000,000 = 1.48 mm.',
          'Near-field N = 12² / (4 × 1.48) = 144 / 5.92 = 24.3 mm.',
        ],
        conclusionAr: 'المدى حتى 24.3 mm هو منطقة القرب المضطربة؛ لذا يجب الحذر من تقييم السعة الصارم قبل مسافة 24 mm أو استخدام مسبار بقطر أصغر/خط تأخير.',
        conclusionEn: 'Acoustic pressure oscillates unpredictably inside the first 24.3 mm; select a smaller diameter crystal or dual-element probe for shallow flaws.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASTM E1316 / ASME Sec V Art. 1 & Art. 4',
      codeRoleAr:
        'القاعدة الذهبية للتعامل مع الأكواد: ASTM E1316 يضبط المصطلحات الدقيقة (Discontinuity ≠ Defect)، وكود ASME Sec V يحدد كيف تفحص (Method/Calibration)، بينما يحدد كود الإنشاء (VIII/B31.3) حدود القبول والرفض.',
      codeRoleEn:
        'Golden Rule of Code Hierarchy: ASTM E1316 governs exact NDT terminology (Discontinuity ≠ Defect), ASME Sec V dictates examination methodology, while the referencing Construction Code (VIII / B31.3) sets acceptance criteria.',
      editionNoteAr: 'راجع دائماً الطبعة التعاقدية المحددة في أمر الشراء (Contractual Code Edition) ولا تخلط مصطلحات الأكواد الأمريكية والأوروبية.',
      editionNoteEn: 'Always confirm the contracted code edition and never interchange ASTM/ASME terminology rules with non-referenced ISO criteria without documented approval.',
      clauseGuide: [
        {
          clause: 'ASTM E1316',
          codeName: 'NDT Terminology',
          titleAr: 'التمييز بين المؤشر والانقطاع والعيب',
          titleEn: 'Indication vs Discontinuity vs Defect',
          ruleAr: 'المؤشر (Indication) هو الاستجابة الظاهرة على الشاشة؛ الانقطاع (Discontinuity) هو عدم استمرارية مادي؛ والعيب (Defect) هو فقط الانقطاع الذي يتجاوز حدود قبول الكود.',
          ruleEn: 'An Indication is the signal response; a Discontinuity is a physical interruption; a Defect is strictly a discontinuity exceeding applicable acceptance limits.',
        },
        {
          clause: 'ASME Sec V Art. 1, T-150',
          codeName: 'Procedure & Reference Role',
          titleAr: 'حدود صلاحية كود الفحص المرجعي',
          titleEn: 'Scope of Reference Examination Code',
          ruleAr: 'القسم الخامس ASME Sec V لا يُفعَّل من تلقاء نفسه؛ بل يطبَّق فقط بالقدر الذي يُحيل إليه كود التصميم والإنشاء (Referencing Code).',
          ruleEn: 'ASME Section V applies only to the extent invoked by a referencing construction code—and Section V itself generally omits accept/reject limits.',
        },
      ],
      drills: [
        {
          id: 'drill_acad1_1',
          titleAr: 'تدريب تصنيف الكود ١: التفريق بين Discontinuity و Defect',
          titleEn: 'Code Handling Drill 1: Discontinuity vs Defect Classification',
          scenarioAr: 'أثناء مسح خط أنابيب بـ UT ظهر صدى من جيب غازي قطره 1.2 مم بينما يسمح كود المشروع B31.3 بمسامية معزولة حتى 3.0 مم.',
          scenarioEn: 'During pipe UT scanning, a single isolated porosity echo measures 1.2 mm where project code ASME B31.3 permits isolated rounded flaws up to 3.0 mm.',
          dataReadout: 'Measured Diameter = 1.2 mm | Code Limit (B31.3) = 3.0 mm max',
          questionAr: 'كيف يوصَّف هذا الصدى بدقة وفق مصطلحات ASTM E1316 في التقرير الهندسي؟',
          questionEn: 'How must this finding be classified in the official engineering report under ASTM E1316?',
          optionsAr: [
            'انقطاع ذو صلة مقبول وفق الكود (Relevant Discontinuity — Acceptable)، وليس عيباً مرفوضاً (Defect)',
            'عيب مرفوض فوراً (Defect — Reject) لأن أي مسامية مرفوضة',
            'مؤشر خاطئ (False Indication) يُشطب من السجل تماماً',
            'خطأ في معايرة سرعة الصوت',
          ],
          optionsEn: [
            'A relevant acceptable discontinuity (Indication/Discontinuity), NOT a rejectable Defect',
            'An automatic Defect requiring immediate cutout and repair',
            'A false indication omitted completely from documentation',
            'An acoustic velocity calibration artifact',
          ],
          correctIndex: 0,
          governingClause: 'ASTM E1316 / ASME Sec V Art. 1',
          explanationAr: 'لأنه ناتج عن تغير مادي حقيقي في اللحام لكنه دون حد الرفض القانوني للكود، فهو Discontinuity مقبول ولا يجوز تسميته Defect.',
          explanationEn: 'Because the indication arises from a real discontinuity that falls below the governing code rejection threshold, it is an acceptable discontinuity—not a defect.',
        },
      ],
    },
  },

  mod_c_acad_2: {
    quizId: 'q_acad2_pack',
    technicalSummaryAr:
      'الربط العملي بين قوانين الكهرومغناطيسية (MFL) والخاصية الشعرية (Young-Laplace) وفيزياء التوهين النووي (Beer-Lambert) لبناء فهم متكامل لطرق MT وPT وRT.',
    technicalSummaryEn:
      'Connecting ferromagnetism & flux leakage (MFL), capillary thermodynamics (Young-Laplace), and exponential photon attenuation (Beer-Lambert) across MT, PT, and RT.',
    reviewNoteAr: 'مراجعة أكاديمية: معادلات التوتر السطحي والفيض المغناطيسي ودروع الحماية الإشعاعية.',
    reviewNoteEn: 'Academic review: Hysteresis physics, Jurin capillary rise, and HVL/TVL shielding mathematics.',
    explanationSections: [
      {
        titleAr: '١. المغناطيسية الحديدية وتسرب الفيض عند العيب',
        titleEn: '1. Ferromagnetism, Hysteresis Loop & Flux Leakage Physics',
        bodyAr:
          'في المعادن الحديدية (الكربونية والسبائك المنخفضة) تصطف النطاقات المغناطيسية مع المجال الخارجي لتمرير خطوط الفيض بنفاذية عالية. عند اعتراض شقّ سطحي عمودي لخطوط الفيض، تنخفض النفاذية فجأة داخل فجوة الهواء فيخرج الفيض متسرباً للسطح (MFL)، مما يجذب برادة الحديد مكونة مؤشراً خطياً واضحاً.',
        bodyEn:
          'Ferromagnetic steels align internal magnetic domains under applied H-fields, channeling high flux density. A surface-breaking crack perpendicular to flux lines presents a low-permeability air gap, forcing magnetic flux to leak out above the surface where iron oxide particles bridge the poles into a visible indication.',
        pitfallAr:
          'استخدام مغناطيس واحد في اتجاه واحد يفوّت الشقوق الموازية لخطوط الفيض؛ لذا تلزم المغنطة المتعامدة في اتجاهين (Two perpendicular directions ≥ 90°).',
        pitfallEn:
          'Magnetizing in only one direction misses linear flaws running parallel to flux lines; two orthogonal magnetizations (~90° apart) are mandatory.',
      },
      {
        titleAr: '٢. الخاصية الشعرية وقانون بير-لامبرت للأشعة',
        titleEn: '2. Capillary Kinetics in PT & Exponential Photon Attenuation in RT',
        bodyAr:
          'تتغلغل السوائل النافذة داخل الشقوق دون مضخة بفضل التوتر السطحي وزاوية التبلل الصغيرة (cos θ > 0) حسب معادلة Jurin. أما في التصوير الإشعاعي فينخفض تيار الفوتونات أسياً عبر السماكة طبقاً لقانون I = I₀ e^(-μx)؛ وبكل طبقة نصف HVL تنخفض شدة الإشعاع إلى 50%، وبكل طبقة عشر TVL تنخفض إلى 10%.',
        bodyEn:
          'Penetrants climb spontaneously into fine cracks driven by high wetting (low contact angle θ) and surface tension via Jurin’s Law. In radiography, photon flux decays exponentially through thickness via I = I₀ e^(-μx): each Half-Value Layer (HVL) cuts intensity by 50%, while each Tenth-Value Layer (TVL) reduces dose rate by a factor of 10.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_acad2_hvl',
        titleAr: 'مثال حسابي: حساب التوهين الإشعاعي وحساب سماكة درع الرصاص (HVL / TVL)',
        titleEn: 'Worked Example: Half-Value Layer Shielding Calculation for Ir-192',
        scenarioAr:
          'معدل الجرعة من مصدر Ir-192 عند حاجز التشغيل يبلغ 160 µSv/h، وتحتاج لخفضه إلى حد آمن ≤ 20 µSv/h. إذا كانت طبقة النصف (HVL) في الرصاص لـ Ir-192 تساوي 4.8 mm، ما أقل سماكة رصاص مطلوبة؟',
        scenarioEn:
          'An Ir-192 beam reads 160 µSv/h at an occupied boundary and must drop to ≤ 20 µSv/h. Given HVL for Ir-192 in lead = 4.8 mm, find minimum lead shielding thickness.',
        formula: 'I = I₀ × (0.5)^n   |   x = n × HVL',
        stepsAr: [
          'احسب عامل التخفيض المطلوب: I / I₀ = 20 / 160 = 1 / 8.',
          'بما أن (0.5)^3 = 1/8، إذن عدد طبقات النصف المطلوبة n = 3 HVLs.',
          'اضرب في سماكة الطبقة الواحدة: x = 3 × 4.8 mm = 14.4 mm من الرصاص.',
        ],
        stepsEn: [
          'Calculate required attenuation factor: I / I₀ = 20 / 160 = 1/8.',
          'Recognize (0.5)^3 = 1/8 ⇒ n = 3 Half-Value Layers.',
          'Multiply by lead HVL: thickness x = 3 × 4.8 mm = 14.4 mm Pb.',
        ],
        conclusionAr: 'يلزم درع رصاص بسماكة لا تقل عن 14.4 mm (عملياً يُستخدم لوح 15 mm) مع تحقق فعلي بمقياس المسح الإشعاعي.',
        conclusionEn: 'At least 14.4 mm lead (practically a 15 mm sheet) is required, verified afterward with a calibrated survey meter.',
      },
    ],
    codeTraining: {
      primaryCode: 'IAEA SSG-11 / ASME Sec V Art. 2, 6, 7',
      codeRoleAr:
        'فهم الحدود الحاكمة للطريقة في الكود (Method Constraints): متى يمنع الكود تطبيق MT بسبب البنية غير المغناطيسية، ومتى يشترط الحماية الإشعاعية الجبرية قبل التعريض.',
      codeRoleEn:
        'Mastering Method Boundaries in Code: identifying ferromagnetic prerequisites (ASME V Art. 7), non-porous surface prerequisites (Art. 6), and ALARA dose constraints (IAEA SSG-11).',
      editionNoteAr: 'لا تُستنتج حدود الجرعات من مصادر قديمة؛ تُراجع لوائح الهيئة الرقابية الوطنية (ENRRA / NRC / IAEA SSG-11).',
      editionNoteEn: 'Occupational dose limits and controlled-area boundaries must always reflect active national regulator directives (e.g., ENRRA / NRC / IAEA GSR Part 3).',
      clauseGuide: [
        {
          clause: 'ASME Sec V Art. 7, T-720',
          codeName: 'MT Scope Limitation',
          titleAr: 'حصر الجسيمات المغناطيسية في المواد الحديدية',
          titleEn: 'Ferromagnetic Material Mandate',
          ruleAr: 'يقتصر فحص الجسيمات المغناطيسية على المواد الحديدية المغناطيسية (Ferromagnetic)؛ ولا يصلح للسبائك الأوستنيتية 300 أو الألومنيوم.',
          ruleEn: 'MT detects surface/near-surface flaws strictly in ferromagnetic materials; austenitic 300-series SS and Al require PT or ET.',
        },
        {
          clause: 'IAEA SSG-11',
          codeName: 'Radiation Safety',
          titleAr: 'أولوية المسافة والزمن والدرع (ALARA)',
          titleEn: 'Time, Distance & Shielding Optimization',
          ruleAr: 'الابتعاد بالمسافة يخضع لقانون التربيع العكسي: مضاعفة المسافة تخفض الجرعة إلى الربع فوراً.',
          ruleEn: 'Inverse-square distance control reduces exposure four-fold whenever working distance from the source doubles.',
        },
      ],
      drills: [
        {
          id: 'drill_acad2_1',
          titleAr: 'تدريب اختيار الطريقة: شقوق سطحية في وصلة لحام من الفولاذ الأوستنيتي المقاوم للصدأ 316L',
          titleEn: 'Code Handling Drill: Method Selection on Austenitic 316L Stainless Weld',
          scenarioAr: 'طُلب منك إجراء فحص سطحي لوصلة أنبوب عملية من الفولاذ المقاوم للصدأ 316L لاكتشاف شقوق التآكل الإجهادي السطحية.',
          scenarioEn: 'You must surface-examine a process piping weld made of 316L austenitic stainless steel for surface-breaking SCC cracks.',
          dataReadout: 'Alloy: 316L Austenitic SS | Target: Open Surface Micro-Cracks',
          questionAr: 'ما الطريقة المطابقة لكود ASME Sec V لهذا الفحص السطحي؟',
          questionEn: 'Which ASME Sec V surface examination method is technically valid and code-compliant here?',
          optionsAr: [
            'فحص السائل النافذ (PT) وفق ASME Sec V Article 6 بمواد منخفضة الكلوريدات والكبريتات',
            'فحص الجسيمات المغناطيسية بالـ AC Yoke وفق Article 7',
            'الاكتفاء بمقياس الحث المغناطيسي فقط',
            'تسخين الأنبوب إلى 600°C لزيادة المغنطة',
          ],
          optionsEn: [
            'Liquid Penetrant Testing (PT) per ASME Sec V Art. 6 using halogen/sulfur-certified low-contaminant consumables',
            'Magnetic Particle Testing with AC Yoke per Art. 7',
            'Dry-powder magnetic prod examination',
            'Thermal sensitization heating prior to MT',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec V Art. 6 (T-641) & Art. 7',
          explanationAr: 'الـ 316L مادة غير مغناطيسية حديدياً فيفشل MT عليها تماماً؛ كما يشترط الكود لـ PT على السبائك الأوستنيتية والنيكل شهادات خلو من الكلوريدات والكبريتات (< 1% وزن/وزن أو وفق التفاوت المعتمد) لمنع تشقق التآكل الإجهادي.',
          explanationEn: '316L is non-ferromagnetic, invalidating MT; ASME Sec V Art. 6 T-641 additionally requires certified low-chloride/sulfur penetrants on austenitic steels to prevent SCC.',
        },
      ],
    },
  },

  mod_c_acad_vt: {
    quizId: 'vt-records-q1',
    technicalSummaryAr:
      'تحويل المعاينة البصرية من ملاحظة وصفية عامة إلى قياس هندسي معاير بالمليمتر (Hi-Lo، التحزّز الحافي، ارتفاع التاج) مربوط مباشرة ببنود القبول في الكود.',
    technicalSummaryEn:
      'Transforming visual observation into calibrated millimeter weld geometry measurements (Hi-Lo, undercut, cap reinforcement) tied directly to code acceptance clauses.',
    reviewNoteAr: 'مراجعة فنية: معايير قياس اللحام البصري وفق ISO 17637 و ASME Sec V Art. 9 و AWS D1.1.',
    reviewNoteEn: 'Technical review: Visual weld gauging aligned with ISO 17637, ASME Sec V Art. 9, and AWS D1.1.',
    explanationSections: [
      {
        titleAr: '١. الهندسة الخارجية للحام وأدوات القياس التخصصية',
        titleEn: '1. External Weld Profile Geometry & Calibrated Weld Gauges',
        bodyAr:
          'لا يقبل المفتش المحترف عبارة «الشكل مقبول». تُقاس خمسة أبعاد أساسية بمقاييس Cambridge و Hi-Lo و Fillet Gauge: عدم الاستقامة (Internal/External Hi-Lo)، عمق التحزّز الحافي (Undercut)، ارتفاع التاج الزائد (Cap Reinforcement)، ساق اللحام الزاوي (Fillet Leg)، والتقعر أو الاختناق عند خط الانصهار (Toe Angle).',
        bodyEn:
          'Inspectors never rely on subjective visual impressions. Calibrated Bridge Cam, Hi-Lo, and Fillet gauges quantify five dimensions: axial misalignment (Hi-Lo), undercut depth, crown reinforcement height, fillet leg/throat size, and smooth weld-toe transition angle.',
        pitfallAr:
          'إهمال معايرة طرف إبرة مقياس عمق التحزّز الحافي يؤدي لخطأ 0.5–1.0 mm كافٍ لقبول شقّ مستقبلي أو رفض لحام سليم.',
        pitfallEn:
          'Measuring undercut with a worn or unzeroed Bridge Cam needle introduces 0.5–1.0 mm error, flipping borderline pass/reject rulings.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_acadvt_profile',
        titleAr: 'مثال تطبيقي: توثيق وتقييم تاج لحام أنبوب سماكته 12 mm',
        titleEn: 'Worked Example: Evaluating Cap Reinforcement & Hi-Lo on a 12 mm Pipe Butt Weld',
        scenarioAr:
          'وصلة لحام أنبوبية بسمك جدار 12 mm تحت كود ASME B31.3؛ قاس المفتش تاج اللحام 2.8 mm وعدم الاستقامة الخارجي Hi-Lo عند الساعة 6 بمقدار 1.2 mm.',
        scenarioEn:
          'A 12 mm wall thickness pipe butt weld under ASME B31.3 measures 2.8 mm crown reinforcement and 1.2 mm external Hi-Lo misalignment at 6 o’clock.',
        formula: 'ASME B31.3 Table 341.3.2 Max Reinforcement (for t 13–25 mm vs ≤13 mm)',
        stepsAr: [
          'راجع سمك الجدار: t = 12 mm (يقع في شريحة > 6 mm إلى ≤ 13 mm).',
          'في ASME B31.3 للخدمة العادية، أقصى ارتفاع تاج مسموح لشريحة 6–13 mm هو 3.0 mm (للخدمة الحرجة أو الأكواد الأخرى تُراجع حدود أكثر صرامة).',
          'ارتفاع التاج المقاس 2.8 mm ≤ 3.0 mm، وعدم الاستقامة 1.2 mm أقل من الحد الشائع 1.5–1.6 mm.',
        ],
        stepsEn: [
          'Identify nominal wall thickness bracket: t = 12 mm (> 6 mm up to 13 mm).',
          'Check ASME B31.3 Table 341.3.2 Normal Fluid limit for weld reinforcement height: max 3.0 mm for 6 < t ≤ 13 mm.',
          'Compare readings: 2.8 mm ≤ 3.0 mm (Pass) and Hi-Lo 1.2 mm ≤ 1.5 mm (Pass, subject to internal root verification).',
        ],
        conclusionAr: 'الوصلة مقبولة ظاهرياً ويجب تسجيل القيم الفعلية بالمليمتر ورقم المقياس التسلسلي والمرجع القانوني بالجدول.',
        conclusionEn: 'Visually acceptable; log exact millimeter readings, gauge serial ID, and governing code table.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME Sec V Art. 9 / ISO 17637 / ASME B31.3 Table 341.3.2',
      codeRoleAr: 'تمييز شروط تنفيذ VT (إضاءة ≥ 1000 lux أو ≥ 500 lux وزاوية نظر ≥ 30° ومسافة ≤ 600 mm في Art. 9) عن جداول حدود الهندسة في كود الإنشاء.',
      codeRoleEn: 'Separating ASME Sec V Art. 9 execution conditions (illuminance, ≤600 mm distance, ≥30° angle) from construction-code geometry tolerance tables.',
      editionNoteAr: 'ASME Sec V Art. 9 يضبط شروط الرؤية والإضاءة؛ اما مقدار المليمتر المسموح للتحزّز الحافي وارتفاع التاج الزائد فيؤخذ من ASME B31.3 أو AWS D1.1.',
      editionNoteEn: 'ASME Sec V Art. 9 specifies lighting and visual access angles; exact millimeter tolerances come strictly from the governing construction code.',
      clauseGuide: [
        {
          clause: 'ASME Sec V Art. 9, T-952',
          codeName: 'Direct Visual Execution',
          titleAr: 'مسافة وزاوية الرؤية وشدة الإضاءة',
          titleEn: 'Distance, Angle & Illumination Rules',
          ruleAr: 'الفحص البصري المباشر يتطلب وصول العين لمسافة لا تزيد عن 600 mm وزاوية لا تقل عن 30° مع السطح، وبشدة إضاءة لا تقل عن 1000 lux (100 fc).',
          ruleEn: 'Direct visual access requires eye-to-surface distance ≤ 600 mm (24 in.), viewing angle ≥ 30°, and minimum surface illuminance of 1000 lux (100 fc).',
        },
      ],
      drills: [
        {
          id: 'drill_acadvt_1',
          titleAr: 'تدريب Art. 9: فحص لحام داخل مجرى هوائي ضيق بزاوية رؤية 15°',
          titleEn: 'Code Handling Drill: Constrained Viewing Angle of 15°',
          scenarioAr: 'يحاول فني فحص لحام جذر في ركن ضيق بزاوية رؤية لا تتجاوز 15° عن السطح وإضاءة 400 lux دون استخدام مرآة أو منظار.',
          scenarioEn: 'An inspector attempts direct visual examination in a tight nozzle corner at a 15° surface angle and 400 lux without mirrors or borescopes.',
          dataReadout: 'Angle = 15° | Distance = 450 mm | Illuminance = 400 lux',
          questionAr: 'لماذا يُعد هذا الفحص غير مطابق لكود ASME Sec V Art. 9؟',
          questionEn: 'Why is this visual examination non-compliant with ASME Sec V Article 9?',
          optionsAr: [
            'انتهك شرطيْ زاوية الرؤية الدنيا (≥ 30°) وشدة الإضاءة الدنيا (≥ 1000 lux) ويلزم استخدام الفحص غير المباشر بمرآة/منظار وإضاءة إضافية',
            'لأن المسافة 450 mm أقل من المتر الواحد',
            'لأن ASME Sec V يمنع الفحص البصري داخل الأنابيب نهائياً',
            'يصبح صحيحاً إذا وقّعه اللحام نفسه',
          ],
          optionsEn: [
            'It violates both minimum angle (≥ 30°) and minimum light intensity (≥ 1000 lux); remote/indirect borescope or mirror plus task lighting is mandatory',
            'Distance 450 mm is too close to focus',
            'ASME Sec V prohibits visual testing on corners',
            'It becomes compliant if the welder countersigns',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec V Art. 9 (T-952 / T-953)',
          explanationAr: 'أقل زاوية مسموحة 30° وأقل إضاءة 1000 lux؛ عند تعذر الزاوية يلزم التبديل للفحص البصري عن بُعد (Remote VT) بمرآة أو كاميرا/منظار مع إضاءة كافية.',
          explanationEn: 'Minimum direct viewing angle is 30° and minimum light intensity is 1000 lux; restricted geometry mandates Remote Visual Testing with auxiliary lighting.',
        },
      ],
    },
  },

  mod_c_vt: {
    technicalSummaryAr:
      'تطبيق عملي للمستوى الأول في الفحص البصري: معايرة الإضاءة بـ Luxmeter، استخدام مقاييس اللحام، التمييز بين انعكاسات السطح والمؤشرات الحقيقية، والتسجيل الدقيق دون تعدي حدود الصلاحية.',
    technicalSummaryEn:
      'Level I practical execution of VT: calibrated luxmeter lighting checks, systematic weld profile gauging, distinguishing surface artifacts from true indications, and disciplined record-keeping.',
    reviewNoteAr: 'تحديث المستوى الأول: حدود صلاحية المستوى الأول وعدم توقيع القبول وفق ISO 9712 و ASME Sec V Art. 9.',
    reviewNoteEn: 'Level I review: Competence boundaries, gauge error control, and Art. 9 recording compliance.',
    explanationSections: [
      {
        titleAr: '١. فيزياء الإبصار، التباين، وتجنب الانبهار الضوئي',
        titleEn: '1. Visual Acuity, Lighting Angles & Glare Elimination',
        bodyAr:
          'رؤية شق شعري سطحي تعتمد على التباين بين ظلّ الشقّ والسطح المجاور. تسليط كشاف عمودي على معدن مصقول يسبب انعكاساً مبهراً (Glare) يخفي الشقوق، بينما الإضاءة الجانبية المائلة بزاوية 30°–45° تلقي ظلالاً دقيقة تكشف التحزّز الحافي والشقوق والخشونة بوضوح.',
        bodyEn:
          'Detecting tight surface cracks depends on luminance contrast. Aiming a bright lamp perpendicular to brushed stainless steel creates blinding specular glare; oblique illumination at 30°–45° casts micro-shadows along undercut grooves and tight crack lips.',
        pitfallAr: 'فحص اللحام فوراً بعد التنظيف بفرشاة السلك دون التأكد من صلاحية فحص العين السنوي (Jaeger J1 / J2) يؤدي لفشل اعتماد التقرير أثناء المراجعة.',
        pitfallEn: 'Evaluating tight discontinuities without verified near-vision acuity (Jaeger J1 at 300 mm) invalidates report auditability.',
      },
      {
        titleAr: '٢. حدود مسؤولية فني المستوى الأول في الفحص البصري',
        titleEn: '2. Level I Authority & Escalation Discipline',
        bodyAr:
          'يجهز فني المستوى الأول السطح، يتحقق من الإضاءة ≥ 500–1000 lux حسب الإجراء، يقيس الأبعاد، ويوثق الصور بمقياس مدرج ورقم الوصلة. إذا رصد مؤشراً غير مألوف أو اشتباه شقّ، يرفعه مباشرةً لمفتش المستوى الثاني ولا يوقع قبولاً نهائياً أبداً.',
        bodyEn:
          'A Level I technician cleans welds, verifies lux requirements, gauges dimensions accurately, and captures scaled photographs. Any suspected linear or sharp discontinuity is escalated to Level II; Level I never issues final accept/reject dispositions.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_l1_vt_record',
        titleAr: 'مثال تطبيقي: تحرير سجل قياس لـ 3 عيوب سطحية بـ Bridge Cam',
        titleEn: 'Worked Example: Documenting Weld Profile Metrics Without Issuing Final Judgment',
        scenarioAr:
          'أثناء فحص الوصلة W-204 بسمك 16 mm سجل فني المستوى الأول تحزّزاً حافياً بعمق 0.6 mm بطول 18 mm عند الساعة 2، وتاجاً بارتفاع 3.4 mm، وإضاءة 1150 lux.',
        scenarioEn:
          'On 16 mm weld W-204, a Level I technician measures 0.6 mm deep undercut spanning 18 mm at 2 o’clock, 3.4 mm crown height, and 1150 lux.',
        stepsAr: [
          'تأكد من تحقق شرط الإضاءة (1150 lux ≥ 1000 lux المطلوبة).',
          'دوّن القراءات الكمية: Weld W-204 | Pos 2:00 | Undercut: depth 0.6 mm, length 18 mm | Cap: 3.4 mm | Gauge #BC-19.',
          'أرفق صورة بمقياس مدرج وأحل التقرير للمستوى الثاني لتطبيق جدول الكود.',
        ],
        stepsEn: [
          'Confirm illumination meets procedure minimum (1150 lux ≥ 1000 lux).',
          'Log exact metrology: Weld W-204 | 2 o’clock | Undercut 0.6 mm deep × 18 mm long | Crown 3.4 mm | Calibrated Gauge #BC-19.',
          'Attach scaled photo and submit record to Level II for code disposition.',
        ],
        conclusionAr: 'الوثيقة نموذجية ومكتملة إجرائياً دون تجاوز حدود صلاحية المستوى الأول.',
        conclusionEn: 'Record is fully traceable and respects Level I scope boundaries.',
      },
    ],
    codeTraining: {
      primaryCode: 'ISO 17637 / ISO 9712 / ASME Sec V Art. 9',
      codeRoleAr: 'التدريب على التزام فني المستوى الأول بتسجيل البيانات الموضوعية وإحالة الحكم القانوني، ومقارنة متطلبات الإضاءة بين ISO 17637 (≥ 500 lux) و ASME V (≥ 1000 lux).',
      codeRoleEn: 'Training technicians to log objective metrology strictly to procedure and compare illuminance floors: ISO 17637 (≥ 500 lux) vs ASME Sec V Art. 9 (≥ 1000 lux).',
      editionNoteAr: 'تُطبق القيمة الأشد صرامة عند تعارض المواصفة الداخلية مع كود المشروع (مثلاً اعتماد 1000 lux في مشاريع ASME).',
      editionNoteEn: 'When project specification conflicts with general ISO guidance, enforce the stricter contractual code requirement (e.g., 1000 lux under ASME).',
      clauseGuide: [
        {
          clause: 'ISO 9712 Clause 6.2',
          codeName: 'Personnel Competence',
          titleAr: 'صلاحيات المستوى الأول',
          titleEn: 'Level 1 Authorization Limits',
          ruleAr: 'يجوز للمستوى الأول ضبط الجهاز وتنفيذ الفحص وتسجيل النتائج، ولا يجوز له اختيار الطريقة أو تفسير/تقييم النتائج وفق الأكواد.',
          ruleEn: 'Level 1 personnel may execute examinations and record observations under written instructions, but may not evaluate/interpret final acceptability.',
        },
        {
          clause: 'ISO 17637 Clause 5.2',
          codeName: 'Visual Weld Testing',
          titleAr: 'الإضاءة والمسافة في ISO مقابل ASME',
          titleEn: 'Illumination Minimums',
          ruleAr: 'يشترط ISO 17637 إضاءة دنيا 350–500 lux، بينما يرفع ASME Sec V الحد الأدنى إلى 1000 lux على سطح الفحص.',
          ruleEn: 'ISO 17637 mandates min 350 lx (500 lx recommended), while ASME Sec V Art. 9 mandates at least 1000 lux (100 fc) at the test surface.',
        },
      ],
      drills: [
        {
          id: 'drill_vt_1',
          titleAr: 'تدريب كود VT: حسم تعارض حدود الإضاءة وحدود التوقيع',
          titleEn: 'Code Handling Drill: Illuminance Floor & Sign-Off Authority',
          scenarioAr: 'يعمل فني المستوى الأول في مصنع أوعية ضغط خاضع لـ ASME VIII وقياس الإضاءة 620 lux؛ وطلب منه مشرف الإنتاج التوقيع على القبول البصري فوراً لتوفير الوقت.',
          scenarioEn: 'Working on an ASME Sec VIII vessel with 620 lux lighting, a production foreman asks a Level I inspector to sign weld visual acceptance immediately.',
          dataReadout: 'Project Code: ASME VIII / Sec V Art. 9 | Lux = 620 lx | Inspector = Level I',
          questionAr: 'ما الإجراء الإجرائي الصحيح وفق الكود؟',
          questionEn: 'What is the only code-compliant action?',
          optionsAr: [
            'رفض التوقيع لأنه خارج صلاحية المستوى الأول، وإضافة إضاءة موضعية لرفع السطح إلى ≥ 1000 lux قبل التسجيل وإرساله للمستوى الثاني',
            'القبول لأن 620 lux أعلى من حد ISO 17637 البالغ 500 lux',
            'التوقيع كقبول مبدئي وتصحيح الإضاءة بعد الطلاء',
            'تجاهل الإضاءة طالما أن اللحام حديث',
          ],
          optionsEn: [
            'Decline acceptance sign-off (Level I limit) and add task lighting to exceed ≥ 1000 lux per ASME Sec V Art. 9 before recording for Level II disposition',
            'Accept because 620 lux exceeds ISO 17637 500 lux baseline',
            'Co-sign provisional release before painting',
            'Skip lux measurement on fresh bright welds',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec V Art. 9 T-952 & ISO 9712 Cl. 6.2',
          explanationAr: 'اجتمع هنا عائقان: أولاً ASME V يشترط ≥ 1000 lux وليس 500 lux، وثانياً المستوى الأول محظور من توقيع قرارات القبول.',
          explanationEn: 'Two violations prevent sign-off: ASME V enforces ≥ 1000 lux (stricter than ISO), and Level I lacks authority to release accepted welds.',
        },
      ],
    },
  },

  mod_c_pt: {
    technicalSummaryAr:
      'إتقان سلسلة خطوات السائل النافذ الست (التنظيف المسبق، التطبيق وزمن المكوث، إزالة الفائض، التجفيف، المُظْهِر، والتقييم) مع التحكم في الحرارة والغسيل لمنع طمس العيوب.',
    technicalSummaryEn:
      'Mastering the 6-stage liquid penetrant sequence—surface pre-clean, dwell timing, controlled excess removal, developer kinetics, inspection lighting, and post-clean—without over-washing.',
    reviewNoteAr: 'مراجعة المستوى الأول: أزمنة المكوث المسموحة وحدود الحرارة (4°C – 52°C) وتجنب الغسيل المفرط وفق ASTM E165.',
    reviewNoteEn: 'Level I review: Dwell timing, 4°C–52°C temperature band, and solvent wipe discipline per ASTM E165 / ASME V Art. 6.',
    explanationSections: [
      {
        titleAr: '١. كيمياء التنظيف المسبق ومنطقة الخطر عند إزالة الزائد',
        titleEn: '1. Pre-Cleaning Integrity & The Over-Removal Boundary',
        bodyAr:
          'أي زيت أو صدأ أو طلاء أو طحن (Grinding Smear) يغلق فم الشقّ ويمنع دخول السائل النافذ نهائياً. وبعد انتهاء زمن المكوث (Dwell Time: غالباً 10–30 دقيقة)، تُعد مرحلة إزالة الفائض أدق لحظة: يُمنع رش المذيب مباشرة على سطح الفحص لأن المذيب يغسل النافذ من داخل الشقّ، بل يُرش المذيب على قطعة قماش نظيفة ويُمسح السطح مسحاً رقيقاً.',
        bodyEn:
          'Oil, rust, scale, or smeared metal plugs crack openings and defeats capillary ingress. After dwell (typically 10–30 min), excess removal is the single most error-prone step: never spray solvent directly onto the test piece (which leaches dye out of flaws); wipe gently with a solvent-dampened lint-free cloth.',
        pitfallAr:
          'تغطية العيب بطبقة سميكة مبللة من المُظْهِر (Developer) تُغرق المؤشر وتفقده التباين، بينما الطبقة الرقيقة البيضاء المتجانسة تسحب النافذ كبقعة حادة.',
        pitfallEn:
          'Flooding excessive heavy wet developer blots out tiny indications; apply a light, uniform white dusting/spray mist and observe within the 10–60 min development window.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_l1_pt_temp',
        titleAr: 'مثال تطبيقي: فحص لحام على درجة حرارة مرتفعة 65°C',
        titleEn: 'Worked Example: Penetrant Surface Temperature Check at 65°C',
        scenarioAr:
          'مطلوب فحص لحام حديث لا تزال درجة حرارة سطحه 65°C بسائل نافذ تقليدي ذي نطاق قياسي 4°C إلى 52°C.',
        scenarioEn:
          'A recently completed weld reads 65°C surface temperature prior to standard solvent-removable dye penetrant (qualified 4°C–52°C).',
        stepsAr: [
          'قارن حرارة السطح بالحد القياسي في ASME Sec V Art. 6 T-652 (من 4°C إلى 52°C).',
          'عند 65°C تتبخر المكونات المتطايرة من النافذ سريعاً فيجف داخل الشقوق ويفشل في النزف داخل المُظْهِر.',
          'أوقف التطبيق وانتظر تبريد القطعة طبيعياً تحت 50°C (أو استعمل نظام High-Temp معتمد بالاختبار المرجعي على Al comparator).',
        ],
        stepsEn: [
          'Check ASME Sec V Art. 6 T-652 standard window: 4°C to 52°C (40°F to 125°F).',
          'At 65°C, volatile penetrant carriers flash off prematurely, baking dye inside flaws.',
          'Hold examination until the weld cools naturally below 50°C (or qualify a verified High-Temp penetrant system per T-653).',
        ],
        conclusionAr: 'يُحظر بدء الفحص عند 65°C باستخدام الطقم القياسي؛ انتظر التبريد وسجّل درجة الحرارة الفعلية قبل البدء.',
        conclusionEn: 'Applying standard penetrant at 65°C is invalid; wait for cooling below 52°C and log surface temp.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME Sec V Art. 6 / ASTM E165 / ISO 3452-1',
      codeRoleAr: 'التفرقة بين تأكيد جودة الإجراء على كتلة الألمنيوم المشقوقة (Comparator Block) عند الخروج عن حدود الحرارة، وبين قياس المؤشرات في زمن التطوير القانوني.',
      codeRoleEn: 'Applying ASME Sec V Art. 6 temperature rules, developer window timing, and rounded vs linear indication classification.',
      editionNoteAr: 'راجع دائماً ورقة بيانات المنتج الكيميائية (SDS) وحدود الكبريت والهالوجينات عند العمل على الفولاذ المقاوم للصدأ والنيكل والتيتانيوم.',
      editionNoteEn: 'Verify manufacturer batch certs for chloride, fluoride, and sulfur caps whenever inspecting stainless steel, nickel, or titanium.',
      clauseGuide: [
        {
          clause: 'ASME Sec V Art. 6, T-652',
          codeName: 'PT Temperature Band',
          titleAr: 'النطاق القياسي لدرجة حرارة السطح',
          titleEn: 'Standard Surface Temperature Range',
          ruleAr: 'يجب أن تكون حرارة النافذ والسطح بين 4°C و 52°C طوال زمن الفحص؛ وأي حرارة خارج ذلك تتطلب تأهيلاً خاصاً ببلوك مقارن.',
          ruleEn: 'Part and penetrant temperatures must remain within 4°C–52°C (40°F–125°F); outside this range requires a qualified procedure comparator demonstration.',
        },
        {
          clause: 'ASME Sec V Art. 6, T-675',
          codeName: 'Developing Window',
          titleAr: 'زمن التطوير والتفسير النهائي',
          titleEn: 'Developing Time & Observation',
          ruleAr: 'يبدأ التفسير النهائي بعد مرور زمن لا يقل عن 10 دقائق ولا يتجاوز 60 دقيقة من جفاف المُظْهِر الرطب.',
          ruleEn: 'Final interpretation occurs not less than 10 minutes and not more than 60 minutes after wet non-aqueous developer dries.',
        },
      ],
      drills: [
        {
          id: 'drill_pt_1',
          titleAr: 'تدريب كود PT: خطأ رش المذيب مباشرة وتفسير البقعة بعد دقيقة واحدة',
          titleEn: 'Code Handling Drill: Direct Solvent Spray & Premature 1-Minute Reading',
          scenarioAr: 'بعد 12 دقيقة مكوث، رش فنيٌّ المذيب مباشرة على سطح اللحام لتسريع التنظيف، ثم طبّق المُظْهِر وكتب «لا توجد عيوب» بعد دقيقتين فقط.',
          scenarioEn: 'After 12 min dwell, a technician sprays cleaner directly onto the weld to wipe faster, sprays developer, and declares "No Indications" 2 minutes later.',
          dataReadout: 'Dwell = 12 min | Removal = Direct Solvent Spray | Dev Time Read = 2 min',
          questionAr: 'ما هما الخطآن الجسيمان اللذان يُبطلان هذا الفحص وفق ASME V Art. 6؟',
          questionEn: 'Which two critical violations invalidate this PT result under ASME Sec V Article 6?',
          optionsAr: [
            'رش المذيب مباشرة يغسل النافذ من الشقوق، وتفسير النتيجة عند دقيقتين يخالف الحد الأدنى الإلزامي (≥ 10 دقائق تطوير)',
            'زمن المكوث 12 دقيقة طويل جداً ويجب ألا يتجاوز دقيقة',
            'كان يجب استخدام بودرة الحديد فوق المُظْهِر',
            'الفحص مقبول لأن الإزالة السريعة تزيد الحساسية',
          ],
          optionsEn: [
            'Direct solvent spraying flushes penetrant out of discontinuities, and interpreting at 2 min violates the mandatory 10–60 min development window',
            'A 12-minute dwell is too long',
            'Dry iron powder should be dusted over developer',
            'Fast solvent flushing enhances sensitivity',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec V Art. 6 T-673 & T-675',
          explanationAr: 'كلا الخطأين يضيعان العيوب الحقيقية: رش المذيب يفرغ الشقّ، والقراءة قبل مرور 10 دقائق لا تمنح الشقوق الضيقة وقتاً كافياً للنزف.',
          explanationEn: 'Flushing with direct solvent empties cracks, and premature reading before 10 min fails to capture slow capillary bleed-out from tight fatigue or fusion flaws.',
        },
      ],
    },
  },

  mod_c_mt: {
    technicalSummaryAr:
      'التمغنط الطولي والدائري، حساب شدة التيار عبر قاعدة L/D، التحكم في اتجاه خطوط الفيض لالتقاط الشقوق، والتحقق بمؤشر الحقل الكمي Pie/Burmah وإزالة المغنطة.',
    technicalSummaryEn:
      'Longitudinal and circular magnetization, L/D ampere calculations, multi-directional flux orientation, quantitative flux verification (Pie/Castrol strips), and AC demagnetization.',
    reviewNoteAr: 'مراجعة المستوى الأول: تيارات AC مقابل DC، التحقق بالـ Pie Gauge/QQI، وإزالة المغنطة وفق ASME V Art. 7.',
    reviewNoteEn: 'Level I review: AC vs HWDC penetration, flux verification gauges, and L/D rules per ASTM E709 / ASME V Art. 7.',
    explanationSections: [
      {
        titleAr: '١. التمغنط الطولي والدائري واكتشاف اتجاه العيوب',
        titleEn: '1. Circular vs Longitudinal Fields & Orthogonal Sensitivity',
        bodyAr:
          'التيار المباشر المار في القطعة (Head Shot) يولّد مجالاً دائرياً يلتف حول المحور فيكشف الشقوق الطولية؛ بينما مرور تيار داخل ملف (Coil Shot) أو وضع قطبي Yoke على السطح يولّد مجالاً طولياً بين القطبين فيكشف الشقوق العرضية المتعامدة مع خطوط الفيض. تتحقق أفضل حساسية عندما يتعامد العيب بـ 90° مع الفيض، وتقل جداً دون 45°.',
        bodyEn:
          'Passing current axially through a shaft (Head Shot) establishes a circular field revealing longitudinal cracks, whereas coil wrapping or a magnetic yoke produces a longitudinal field between poles revealing transverse cracks. Sensitivity peaks at 90° intersection and degrades sharply below 45°.',
        pitfallAr:
          'ترك القطعة ممغنطة بعد الفحص يتسبب في التصاق رايش التشغيل بالمحاور أو انحراف قوس اللحام اللاحق (Arc Blow)؛ لذا يجب قياس المغناطيسية المتبقية بمقياس Gaussmeter (< 3 Gauss غالباً).',
        pitfallEn:
          'Handing over parts with excessive residual magnetism causes Arc Blow during downstream welding or attracts abrasive metal filings into bearings; demagnetize and verify below code limits (typically ≤ 3 Gauss).',
      },
    ],
    workedExamples: [
      {
        id: 'ex_l1_mt_ld',
        titleAr: 'مثال حسابي: حساب أمبير التمغنط بالملف لعمود قطره 50 mm وطوله 250 mm',
        titleEn: 'Worked Example: Coil Shot Amperage Using ASME/ASTM L/D Formula',
        scenarioAr:
          'عمود صلب قطره D = 50 mm وطوله L = 250 mm يوضع داخل ملف ذي N = 5 لفات للفحص بالتمغنط الطولي (يملأ الملف منخفض النسبة). احسب التيار I باستخدام معادلة ASME Sec V Art. 7 لـ L/D.',
        scenarioEn:
          'A solid steel bar (L = 250 mm, D = 50 mm) is magnetized in a 5-turn coil (low fill factor). Calculate required coil current per ASME Sec V Art. 7.',
        formula: 'I = 35,000 / ((L / D) + 2) ÷ N   [أو 45,000 / (L/D) للنظام المحوري الكامل]',
        stepsAr: [
          'احسب نسبة الطول إلى القطر: L / D = 250 / 50 = 5.0 (تقع ضمن النطاق المسموح 2 ≤ L/D ≤ 15).',
          'بما أن القطعة تملأ جزءاً صغيراً من مساحة الملف (Low Fill Factor)، طبق المعادلة: NI = 35,000 / ((L/D) + 2) = 35,000 / 7 = 5,000 Ampere-Turns.',
          'اقسم على عدد لفات الملف N = 5: شدة التيار المطلوبة I = 5,000 / 5 = 1,000 A (±10%).',
        ],
        stepsEn: [
          'Compute L/D ratio: 250 / 50 = 5.0 (valid inside 2 ≤ L/D ≤ 15 envelope).',
          'For a low-fill-factor coil per ASME Sec V Art. 7 T-754.2: NI = 35,000 / ((L/D) + 2) = 35,000 / 7 = 5,000 Ampere-Turns.',
          'Divide by 5 coil turns: I = 5,000 / 5 = 1,000 Amps (±10% tolerance).',
        ],
        conclusionAr: 'يضبط الجهاز عند 1000 A ±10%، وتُحرك القطعة بحيث تغطي كل قطاع ضمن ~225 mm حول لفات الملف، وتُتحقق شدة الفيض بـ QQI أو Gaussmeter.',
        conclusionEn: 'Set 1000 A ±10%, step coil shots along effective ~225 mm zones, and confirm field adequacy with a QQI shim.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME Sec V Art. 7 / ASTM E709 / ISO 9934-1',
      codeRoleAr: 'ضبط قياس قوة الرفع لليوك (Yoke Lift Test: 4.5 kg في AC و 18.1 kg في DC)، والتحقق الإلزامي من الإضاءة المرئية ≥ 1000 lux أو الفلورية ≥ 1000 µW/cm².',
      codeRoleEn: 'Enforcing ASME V Art. 7 Yoke dead-weight lift certification (4.5 kg AC / 18.1 kg DC) and irradiance checks.',
      editionNoteAr: 'اختبار قوة الرفع يُجرى يومياً قبل العمل وعند كل صيانة للكابل؛ ولا يُفحص أي لحام في موضع واحد فقط بل باتجاهين متعامدين.',
      editionNoteEn: 'Dead-weight Yoke verification must be performed prior to daily use and after any repair; always examine in two perpendicular orientations.',
      clauseGuide: [
        {
          clause: 'ASME Sec V Art. 7, T-762',
          codeName: 'Yoke Calibration',
          titleAr: 'اختبار قوة رفع المغناطيس الكهربائي (Yoke Lift)',
          titleEn: 'Electromagnetic Yoke Lifting Power',
          ruleAr: 'يجب أن يرفع يوك التيار المتردد AC وزناً لا يقل عن 4.5 kg (10 lb)، ويوك التيار المستمر DC وزناً لا يقل عن 18.1 kg (40 lb) عند أقصى فتحة أرجل مستخدمة.',
          ruleEn: 'AC yokes must lift at least 4.5 kg (10 lb) and DC/permanent yokes at least 18.1 kg (40 lb) at maximum pole spacing used.',
        },
        {
          clause: 'ASME Sec V Art. 7, T-777.2',
          codeName: 'UV-A Black Light',
          titleAr: 'شدة الضوء فوق البنفسجي في الفحص الفلوري',
          titleEn: 'Fluorescent Black Light Irradiance',
          ruleAr: 'في الفحص الفلوري المظلم يجب ألا تقل شدة الأشعة UV-A عند سطح الفحص عن 1000 µW/cm² وألا يزيد الضوء الأبيض المحيط عن 20 lux (2 fc).',
          ruleEn: 'Fluorescent MT requires UV-A intensity ≥ 1000 µW/cm² at the part surface and ambient visible light ≤ 20 lux (2 fc).',
        },
      ],
      drills: [
        {
          id: 'drill_mt_1',
          titleAr: 'تدريب كود MT: التحقق من اليوك والضوء الفلوري',
          titleEn: 'Code Handling Drill: Failing AC Yoke Lift & Ambient Light Drift',
          scenarioAr: 'في خيمة الفحص الفلوري المسائية، قاس المفتش شدة مصباح UV-A فكانت 1250 µW/cm² ولكن الضوء الأبيض المتسرب داخل الخيمة بلغ 55 lux، واستخدم يوك AC رفع فقط 3.8 kg.',
          scenarioEn: 'Inside a field darkroom tent, UV-A intensity measures 1250 µW/cm² with 55 lux stray ambient light, and the AC yoke barely lifts 3.8 kg.',
          dataReadout: 'UV-A = 1250 µW/cm² | Ambient Light = 55 lux | AC Yoke Lift = 3.8 kg',
          questionAr: 'ما المشكلة القانونية المزدوجة التي تمنع استخدام هذا الإعداد وفق ASME Sec V Art. 7؟',
          questionEn: 'Which dual non-conformances invalidate this MT setup per ASME Sec V Article 7?',
          optionsAr: [
            'فشل اليوك في رفع 4.5 kg الدنيا المقررة لتيار AC، وتجاوز الضوء الأبيض المحيط حد 20 lux المسموح للفحص الفلوري',
            'شدة UV-A أقل من 2000 µW/cm² فقط',
            'يُسمح بـ 55 lux إذا زيد تركيز البودرة ثلاث مرات',
            'اليوك المرن لا يحتاج اختبار وزن إذا ظهر Pie Gauge',
          ],
          optionsEn: [
            'AC yoke fails the mandatory 4.5 kg (10 lb) lift test AND ambient white light (55 lux) exceeds the 20 lux maximum limit',
            'UV-A intensity must exceed 2000 µW/cm²',
            '55 lux ambient light is permitted if bath concentration is tripled',
            'Yoke lift check is optional whenever using visible contrast paint',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec V Art. 7 T-762 & T-777.2',
          explanationAr: 'تيار AC يشترط رفع ≥ 4.5 kg؛ والضوء الأبيض المسموح في الغرفة المظلمة ≤ 20 lux (2 fc) حتى لا تضيع ومضات الشقوق الدقيقة في الخلفية المضيئة.',
          explanationEn: 'An AC yoke pulling < 4.5 kg under-magnetizes the weld, while 55 lux stray visible light (> 20 lux cap) destroys fluorescent indication contrast.',
        },
      ],
    },
  },

  mod_c_ut: {
    technicalSummaryAr:
      'العمود الفقري للفحص الحجمي: معايرة المدى على كتل V1/V2، تحديد نقطة خروج الحزمة (Index Point) والزاوية الفعلية، ضبط الحساسية المرجعية وبناء DAC، وتغطية المسح 100% بتداخل خطوات 10–15%.',
    technicalSummaryEn:
      'Core volumetric inspection mastery: IIW V1/V2 range calibration, probe beam index & actual refracted angle verification, reference sensitivity/DAC setup, and full-volume raster coverage.',
    reviewNoteAr: 'مراجعة المستوى الأول: معايرة المدى والحساسية والمسح الزاوي وفق ISO 16811 و ASME Sec V Art. 4.',
    reviewNoteEn: 'Level I review: IIW V1/V2 calibration, probe index/angle checks, and scan overlap per ISO 16811 & ASME V Art. 4.',
    explanationSections: [
      {
        titleAr: '١. تسلسل المعايرة على كتلة IIW V1 لمسبار الزاوية',
        titleEn: '1. Four-Step Angle-Beam Calibration on an IIW V1 Block',
        bodyAr:
          'لا تبدأ فحص أي لحام قبل استكمال أربع خطوات متسلسلة: (1) إيجاد نقطة خروج الصوت الفعلية (Beam Index Point) بتعظيم صدى الربع قوس R=100 mm؛ (2) قياس الزاوية الفعلية على ثقب Ø50 mm ومقارنتها بالمسموح (±2°)؛ (3) معايرة المدى وتأخير الإسفين بوضع صدى R=100 mm وارتداده عند 100 و 200 mm؛ (4) ضبط حساسية المرجع وبناء منحنى DAC.',
        bodyEn:
          'Never scan a weld before executing four calibration steps on IIW V1: (1) Locate true Beam Index Point by peaking the R=100 mm quadrant; (2) Verify actual refracted angle on the Ø50 mm side hole (within ±2°); (3) Calibrate screen range & wedge zero placing R100 and second multiple echoes cleanly at 100 and 200 mm; (4) Establish reference sensitivity and DAC.',
        pitfallAr:
          'الاعتماد على الزاوية المطبوعة على غلاف الإسفين دون قياسها: تآكل سطح الإسفين مع الاحتكاك يغير الزاوية الفعلية بمقدار 3°–5° مما يزيح حساب موقع العيب كلياً!',
        pitfallEn:
          'Blindly trusting the stamped wedge angle: wedge sole wear shifts refracted angle by 3°–5°, causing huge errors when plotting flaw root vs bevel locations.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_l1_ut_skip',
        titleAr: 'مثال حسابي: حساب مسافة القفزة الكاملة (Full Skip) والرجل الأولى للحام بسماكة 20 mm بزاوية 60°',
        titleEn: 'Worked Example: Half-Skip & Full-Skip Trigonometry for a 20 mm Weld at 60°',
        scenarioAr:
          'تفحص لحام لوح فولاذي سماكته T = 20 mm بمسبار زاوية θ = 60°. احسب مسافة الإسقاط السطحي لنصف القفزة، ومسافة القفزة الكاملة، وطول المسار الصوتي عند الوصول للجذر.',
        scenarioEn:
          'Examining a 20 mm steel butt weld using a 60° angle beam. Compute surface half-skip, full-skip projection, and root sound path.',
        formula: 'Half-Skip = T × tan(θ)   |   Full-Skip = 2 × T × tan(θ)   |   Sound Path = T / cos(θ)',
        stepsAr: [
          'نصف القفزة (الرجل الأولى حتى الجذر): HS = 20 × tan(60°) = 20 × 1.732 = 34.64 mm.',
          'القفزة الكاملة (عودة للسطح العلوي عند الغطاء): FS = 2 × 34.64 = 69.28 mm.',
          'طول المسار الصوتي على الشاشة لصدى عند الجذر: S_root = 20 / cos(60°) = 20 / 0.5 = 40.0 mm.',
        ],
        stepsEn: [
          'Half-Skip surface projection to root: HS = 20 × tan(60°) = 20 × 1.732 = 34.64 mm.',
          'Full-Skip surface distance back to cap: FS = 2 × 34.64 = 69.28 mm.',
          'Screen sound-path reading at bottom root corner: S_root = 20 / cos(60°) = 20 / 0.5 = 40.0 mm.',
        ],
        conclusionAr: 'إذا ظهر صدى عند مسار 40 mm ونقطة الخروج تبعد 34.6 mm عن محور اللحام فهو قادم مباشرة من منطقة الجذر (نصف القفزة).',
        conclusionEn: 'An echo peaking at 40 mm sound path when probe index sits 34.6 mm from weld center originates directly at the root corner.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME Sec V Art. 4 / ISO 16811',
      codeRoleAr: 'قواعد المسح في ASME Sec V Art. 4: حد سرعة المسح (≤ 150 mm/s ما لم يُثبت غير ذلك)، التداخل الإلزامي ≥ 10%، وإضافة +6 dB كسب مسح (Scanning Gain) فوق مستوى المرجع.',
      codeRoleEn: 'Enforcing ASME Sec V Art. 4 operational gates: ≤ 150 mm/s scan speed cap, ≥ 10% transducer overlap, and +6 dB mandatory scanning gain offset.',
      editionNoteAr: 'تُعاد المعايرة عند تبديل المسبار أو الكابل أو تغير حرارة السطح بأكثر من ±14°C أو كل 4 ساعات عمل على الأكثر.',
      editionNoteEn: 'Calibration verification is required upon probe/cable change, >14°C temperature shift, or every 4 hours (and shift start/end).',
      clauseGuide: [
        {
          clause: 'ASME Sec V Art. 4, T-471.3 & T-472',
          codeName: 'Scan Speed & Overlap',
          titleAr: 'سرعة المسح ونسبة التداخل وكسب البحث',
          titleEn: 'Scan Velocity, Overlap & +6 dB Search Gain',
          ruleAr: 'لا تتجاوز سرعة تحريك المسبار 150 mm/s (6 in./s)، ولا يقل التداخل بين الممرات عن 10% من عرض العنصر، ويُضاف +6 dB فوق منحنى المرجع أثناء البحث ثم يُعاد لخط المرجع عند التقييم.',
          ruleEn: 'Probe travel speed must not exceed 150 mm/s (6 in./s), pass overlap must be ≥ 10%, and scanning requires ≥ +6 dB above reference sensitivity before returning to reference gain for evaluation.',
        },
      ],
      drills: [
        {
          id: 'drill_ut_1',
          titleAr: 'تدريب Art. 4: الحفاظ على المعايرة وتصحيح +6 dB عند الفحص',
          titleEn: 'Code Handling Drill: Scanning Speed, +6 dB Offset & Temperature Drift',
          scenarioAr: 'عاير فني جهاز UT في غرفة مكيفة حرارتها 20°C ثم صعد لفحص أنبوب بخار حرارته 48°C، وقام بالمسح بسرعة 250 mm/s دون إضافة +6 dB فوق خط DAC المرجعي.',
          scenarioEn: 'A technician calibrates a UT unit on a 20°C block, then scans a 48°C pipe at 250 mm/s without adding +6 dB scanning gain over DAC.',
          dataReadout: 'ΔT = +28°C (>14°C limit) | Speed = 250 mm/s | Search Gain = +0 dB',
          questionAr: 'ما عدد الانتهاكات الإجرائية في هذا المسح وفق ASME Sec V Art. 4؟',
          questionEn: 'Which three ASME Sec V Article 4 violations render this examination invalid?',
          optionsAr: [
            'فرق الحرارة 28°C يتجاوز ±14°C مما يغير سرعة الصوت بالإسفين، سرعة المسح 250 mm/s تفوق حد 150 mm/s، وغياب +6 dB كسب مسح',
            'درجة الحرارة 48°C مقبولة طالما يوجد جل اقتران',
            'السرعة 250 mm/s أسرع وأدق لأن الشاشة رقمية',
            'لا حاجة لـ +6 dB إلا في الفولاذ الأوستنيتي المقاوم للصدأ',
          ],
          optionsEn: [
            'Temperature delta of 28°C exceeds the ±14°C limit (shifting wedge velocity/angle), 250 mm/s breaks the 150 mm/s ceiling, and mandatory +6 dB search gain was omitted',
            '48°C is completely valid provided high-temp couplant is used',
            '250 mm/s improves A-scan signal stability',
            '+6 dB applies strictly to austenitic welds',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec V Art. 4 T-467 & T-471',
          explanationAr: 'يتطلب ASME V التزامن بين المعايرة ودرجة حرارة القطعة (ΔT ≤ 14°C)، وسرعة ≤ 150 mm/s لتفادي فوت الإشارات، وإضافة +6 dB لالتقاط العيوب المائلة قليلاً.',
          explanationEn: 'All three are critical Art. 4 violations: block/part temp must match within ±14°C, scan speed ≤ 150 mm/s, and search gain ≥ +6 dB above DAC.',
        },
      ],
    },
  },

  mod_c_rt: {
    technicalSummaryAr:
      'من فيزياء التعريض إلى جودة الفيلم النهائي: اختيار الطاقة المناسبة (X-Ray / Se-75 / Ir-192 / Co-60)، حساب زمن التعريض بقانون التربيع العكسي، حساب عدم الوضوح الهندسي Ug، وضبط حساسية IQI والكثافة البصرية.',
    technicalSummaryEn:
      'From source energy matching (X-ray / Se-75 / Ir-192 / Co-60) to qualified radiograph production: inverse-square exposure scaling, geometric unsharpness Ug, IQI selection, and film optical density.',
    reviewNoteAr: 'مراجعة المستوى الأول: حساب التعريض، معادلة Ug، وحدود الكثافة 1.8–4.0 وفق ASME Sec V Art. 2.',
    reviewNoteEn: 'Level I review: Exposure law, geometric unsharpness Ug, and H&D density compliance per ASME V Art. 2.',
    explanationSections: [
      {
        titleAr: '١. التوازن بين التباين وجودة الصورة وعدم الوضوح الهندسي (Ug)',
        titleEn: '1. Balancing Contrast, Energy Selection & Geometric Unsharpness (Ug)',
        bodyAr:
          'رفع طاقة الإشعاع (مثلاً من Se-75 أو X-ray إلى Co-60 على سماكة صغيرة 12 mm) يُسرّع الاختراق لكنه يدمّر التباين الفوتوغرافي؛ فتختفي المسامية الدقيقة والشقوق. كما يتحكم الحجم البؤري للمصدر f ومسافة المصدر للفيلم (SFD = d + t) في حدة الصورة عبر معادلة Ug = (f × t) / d.',
        bodyEn:
          'Over-energetic sources (e.g., Co-60 on thin 12 mm steel) slash photoelectric contrast, washing out fine porosity and thin cracks. Equally critical is shadow penumbra sharpness, quantified by geometric unsharpness Ug = (f × t) / d where f is effective focal spot size and d is source-to-object distance.',
        pitfallAr:
          'تقريب المصدر قريباً جداً من اللحام لتوفير الوقت يرفع Ug فوق الحد المسموح (0.51 mm للسماكات < 50 mm)، مما يطمس حواف الشقوق على الفيلم ويجعله مرفوضاً فنياً.',
        pitfallEn:
          'Moving the gamma source overly close to cut exposure time inflates Ug beyond the 0.51 mm cap (for t ≤ 50 mm), blurring crack boundaries and forcing a re-shoot.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_l1_rt_exposure_ug',
        titleAr: 'مثال حسابي: تطبيق قانون التربيع العكسي والتحقق من عدم الوضوح الهندسي Ug',
        titleEn: 'Worked Example: Inverse-Square Exposure Scaling & Geometric Unsharpness Check',
        scenarioAr:
          'تعريض ناجح استغرق 2.5 دقيقة عند مسافة SFD₁ = 500 mm. إذا أُبعد المصدر إلى SFD₂ = 800 mm لتحسين الحدة على لحام سمكه t = 25 mm ببؤرة مصدر f = 2.5 mm: احسب الزمن الجديد t₂ وتحقق من Ug.',
        scenarioEn:
          'A satisfactory exposure took 2.5 min at SFD₁ = 500 mm. To sharpen edges on a t = 25 mm weld using a focal spot f = 2.5 mm, SFD increases to 800 mm. Compute new time t₂ and Ug.',
        formula: 't₂ = t₁ × (SFD₂ / SFD₁)²   |   Ug = (f × t) / d   (d = SFD - t)',
        stepsAr: [
          'احسب الزمن الجديد: t₂ = 2.5 × (800 / 500)² = 2.5 × 2.56 = 6.4 دقيقة.',
          'احسب المسافة من المصدر لوجه العينة المقابل للفيلم: d = 800 - 25 = 775 mm.',
          'احسب عدم الوضوح الهندسي: Ug = (2.5 × 25) / 775 = 62.5 / 775 = 0.081 mm.',
        ],
        stepsEn: [
          'Scale exposure time: t₂ = 2.5 × (800 / 500)² = 2.5 × 2.56 = 6.4 minutes.',
          'Compute source-to-object distance: d = 800 - 25 = 775 mm.',
          'Compute geometric unsharpness: Ug = (2.5 × 25) / 775 = 62.5 / 775 = 0.081 mm.',
        ],
        conclusionAr: 'الزمن الجديد 6.4 دقائق، وقيمة Ug = 0.081 mm ممتازة جداً وتقل كثيراً عن حد الكود 0.51 mm.',
        conclusionEn: 'Expose for 6.4 min; Ug = 0.081 mm easily satisfies the 0.51 mm ASME V cap.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME Sec V Art. 2 (T-274, T-282, T-284) / ISO 17636-1',
      codeRoleAr: 'فصل حكم جودة الفيلم (Density + IQI + Ug + Artifacts + Backscatter B) عن حكم قبول اللحام: الفيلم المعيب تقنياً يُعاد تصويره فوراً ولا يُفسر أبداً.',
      codeRoleEn: 'Separating Radiograph Validity (Density, IQI, Ug, Backscatter "B") from Weld Disposition: a non-compliant film must NEVER be interpreted for weld acceptance.',
      editionNoteAr: 'في أشعة X الكثافة الدنيا 1.8 وفي أشعة جاما الكثافة الدنيا 2.0 والحد الأقصى لكليهما 4.0 مع تفاوت مسموح -15% إلى +30% حول كثافة جسم الـ IQI.',
      editionNoteEn: 'ASME Sec V mandates optical density 1.8–4.0 for X-ray and 2.0–4.0 for gamma, plus -15%/+30% density variation vs IQI body.',
      clauseGuide: [
        {
          clause: 'ASME Sec V Art. 2, T-282.1',
          codeName: 'Film Density Range',
          titleAr: 'حدود الكثافة البصرية الحاكمة H&D',
          titleEn: 'Transmitted Optical Density Limits',
          ruleAr: 'في أشعة إكس: الكثافة من 1.8 إلى 4.0؛ وفي أشعة جاما (Ir-192/Co-60/Se-75): الكثافة من 2.0 إلى 4.0 عبر طول اللحام وداخل جسم مؤشر IQI.',
          ruleEn: 'Minimum optical density is 1.8 for X-ray and 2.0 for gamma sources, with a maximum ceiling of 4.0 across the area of interest.',
        },
        {
          clause: 'ASME Sec V Art. 2, T-274.2',
          codeName: 'Geometric Unsharpness',
          titleAr: 'الحد الأقصى لعدم الوضوح الهندسي Ug',
          titleEn: 'Maximum Allowable Ug',
          ruleAr: 'للمواد بسماكة حتى 50 mm: الحد الأقصى Ug = 0.51 mm (0.020 in.)؛ ومن 50–75 mm: 0.76 mm.',
          ruleEn: 'For material thickness up to 50 mm (2 in.), Ug must not exceed 0.51 mm (0.020 in.).',
        },
      ],
      drills: [
        {
          id: 'drill_rt_1',
          titleAr: 'تدريب Art. 2: قراءة فيلم Ir-192 بكثافة 1.55 وعلامة ارتداد خلفية B فاتحة',
          titleEn: 'Code Handling Drill: Rejecting Invalid Gamma Radiograph Before Interpretation',
          scenarioAr: 'سُلِّم لك فيلم أشعة Ir-192 للحام خالٍ تماماً من الظلال البيضاء أو السوداء؛ لكن مقياس Densitometer سجل كثافة 1.55 عند مركز اللحام مع ظهور الحرف الرصاصي B بلون فاتح واضح على الحافة.',
          scenarioEn: 'A submitted Ir-192 gamma weld film looks clean of discontinuities, yet measured optical density is 1.55 and a bright light "B" appears from the lead marker.',
          dataReadout: 'Source: Ir-192 | Weld Density = 1.55 | Backscatter Marker: Light "B" Visible',
          questionAr: 'ما القرار الملزم وفق ASME Sec V Art. 2؟',
          questionEn: 'What decision is mandatory under ASME Section V Article 2?',
          optionsAr: [
            'رفض الفيلم وإعادة التصوير فوراً لسببين: الكثافة 1.55 دون الحد الأدنى لجاما (2.0)، وظهور حرف B فاتح يثبت إشعاعاً مرتداً مفرطاً يفسد تباين الصورة',
            'قبول اللحام فوراً لأن الفيلم خالٍ من الشقوق',
            'تعديل الكثافة حسابياً في التقرير فقط',
            'ظهور B فاتح يدل على جودة فحص ممتازة',
          ],
          optionsEn: [
            'Reject film and re-shoot immediately: density 1.55 violates the 2.0 gamma minimum AND a light "B" proves excessive backscatter radiation degrading contrast',
            'Accept the weld because no cracks are visible',
            'Apply a mathematical density correction factor on paper',
            'A light "B" confirms valid lead shielding',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec V Art. 2 T-223 & T-282.1',
          explanationAr: 'الفيلم نفسه غير صالح للتقييم: الكثافة لأشعة جاما يجب أن تكون ≥ 2.0، وظهور B فاتح (أفتح من الخلفية) بموجب T-223 سبب فوري لرفض الفيلم وإضافة درع رصاص خلفي.',
          explanationEn: 'A radiograph violating T-282 (gamma density < 2.0) or T-223 (light "B" backscatter artifact) is legally non-interpretable and must be re-shot with rear lead blocking.',
        },
      ],
    },
  },

  mod_c2_1: {
    quizId: 'q_c2_1_pack',
    technicalSummaryAr:
      'الانتقال إلى سلطة المستوى الثاني في القياس والمعايرة: بناء منحنى DAC متعدد النقاط على بلوكات ASME، احتساب تعويض النقل Transfer Correction، وتحديد أبعاد العيوب بطريقة هبوط 6 dB و 20 dB.',
    technicalSummaryEn:
      'Level II mastery of sizing & quantitative calibration: constructing multi-point DAC/TCG curves on ASME basic blocks, applying transfer loss compensation, and sizing defects via 6 dB / 20 dB drop.',
    reviewNoteAr: 'مراجعة المستوى الثاني: DAC والـ 6dB/20dB Drop والفحص الفلوري طبقاً لـ ASME Sec V Art. 4 & 5.',
    reviewNoteEn: 'Level II review: Multi-point DAC, transfer correction, 6dB/20dB drop sizing per ASME Sec V Art. 4.',
    explanationSections: [
      {
        titleAr: '١. فلسفة منحنى DAC وتعويض خسارة النقل (Transfer Correction)',
        titleEn: '1. DAC Curve Geometry & Acoustic Transfer Compensation',
        bodyAr:
          'يتناقص صدى عيب متماثل الحجم مع زيادة المسار الصوتي بفعل تشتت الحزمة وامتصاص المادة. يرصد منحنى DAC أصداء ثلاث ثقوب جانبية قياسية (SDH) عند أعماق متزايدة (¼T، ½T، ¾T) ليعوّض هذا التوهين هندسياً. وعند اختلاف خشونة سطح اللحام الفعلي عن كتلة المعايرة، نقيس فرق الكسب بطريقة Pitch-Catch لإضافة تعويض النقل (Transfer Correction dB) بحيث لا تُبخس سعة العيب الحقيقي.',
        bodyEn:
          'Echo amplitude from identical reflectors decays with sound path due to beam divergence and material attenuation. Recording SDH peaks at ¼T, ½T, and ¾T plots the Distance Amplitude Correction (DAC) curve. When field pipe roughness differs from the calibration block, a Pitch-Catch comparison measures dB transfer loss to restore true reference sensitivity.',
        pitfallAr:
          'نسيان تعويض خشونة السطح أو الطلاء الرقيق يؤدي لفقدان 4–8 dB من الإشارة؛ فينزل عيب يتعدى 100% DAC تحت حد التسجيل 50% DAC ويُقبل بالخطأ!',
        pitfallEn:
          'Omitting surface transfer compensation on corroded/painted field steel drops echoes by 4–8 dB, disguising rejectable >100% DAC flaws as sub-threshold signals.',
      },
      {
        titleAr: '٢. قياس طول العيب بتقنية هبوط 6 ديسيبل (6 dB Drop)',
        titleEn: '2. Flaw Length Sizing via the 6 dB Drop Technique',
        bodyAr:
          'لتحديد طول عيب خطي ممتد موازٍ للحام أكبر من عرض الحزمة، نرفع أعلى نقطة للصدى لتصل مثلاً 80% FSH، ثم نحرك المسبار يميناً حتى تهبط السعة للنصف (40% FSH = -6 dB) ونعلم محور المسبار، ثم نحركه يساراً حتى تهبط إلى 40% FSH. المسافة بين العلامتين تمثل الطول الفعلي للعيب بدقة عالية.',
        bodyEn:
          'For planar flaws wider than the ultrasonic beam, peak the flaw amplitude (e.g., 80% FSH), translate right along the weld axis until amplitude drops by half (40% FSH, -6 dB) and mark the probe centerline, then repeat left. The center-to-center mark spacing accurately represents defect length.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_c2_dac_transfer',
        titleAr: 'مثال حسابي: تطبيق تعويض النقل (Transfer Loss) + تقييم نسبة %DAC',
        titleEn: 'Worked Example: Applying Surface Transfer Correction & %DAC Disposition',
        scenarioAr:
          'على بلوك ASME الأملس سجل صدى V-Path بين مسبارين 45° ارتفاع 80% عند كسب 32 dB. على الأنبوب الميداني الخشن، احتجنا رفع الكسب إلى 38 dB لتحقيق نفس 80%. أثناء الفحص ظهر صدى عيب عند مسار 60 mm بارتفاع 60% FSH بينما خط 100% DAC عند ذلك المسار يقع عند 75% FSH.',
        scenarioEn:
          'On a smooth ASME block, pitch-catch V-path signals hit 80% FSH at 32 dB; on the rougher field pipe, 38 dB was needed for 80% FSH. A field flaw echo hits 60% FSH at 60 mm sound path where 100% DAC stands at 75% FSH.',
        formula: 'Transfer Loss = Gain_field - Gain_block   |   Adjusted %DAC = (Echo / DAC) × 10^(ΔdB/20)',
        stepsAr: [
          'احسب تعويض النقل المفقود: ΔdB = 38 - 32 = +6 dB (أي يجب تعويض +6 dB أي مضاعفة السعة ×2).',
          'النسبة الظاهرية قبل التعويض: 60% / 75% = 80% DAC.',
          'بعد إضافة تعويض +6 dB (مضاعفة السعة ×2): القيمة المعادَلة = 80% × 2 = 160% DAC.',
        ],
        stepsEn: [
          'Calculate transfer loss: ΔdB = 38 - 32 = +6 dB (equivalent to amplitude factor 2×).',
          'Uncorrected flaw ratio vs DAC: 60% / 75% = 80% DAC.',
          'With +6 dB transfer compensation applied (×2 amplitude): true flaw severity = 160% DAC.',
        ],
        conclusionAr: 'لولا إضافة تعويض النقل (+6 dB) لظهر العيب كأنه 80% DAC (دون الحد) بينما حقيقته الميدانية تتجاوز 160% DAC ويستلزم التقييم بقياس الطول.',
        conclusionEn: 'Without +6 dB transfer correction the flaw looks below 100% DAC (80%), whereas true acoustic severity equals 160% DAC requiring full length sizing.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME Sec V Art. 4 T-460 / Appendix III & Art. 5',
      codeRoleAr: 'إلزامية استخدام بلوك معايرة من نفس الرقم المجموعاتي (P-Number) وسماكة مطابقة (T-434.2)، وضبط 20% DAC أو 50% DAC لتسجيل المؤشرات.',
      codeRoleEn: 'Enforcing ASME Sec V Art. 4 T-434 calibration block rules (matching P-number & wall thickness tier) and recording threshold compliance.',
      editionNoteAr: 'في ASME Sec VIII Div 1 Appendix 12: أي انقطاع يتجاوز 20% من DAC يجب تسجيله وتقييم طبيعته (Crack/LOF مرفوضان بأي طول، وغير ذلك يُقارن بالطول المسموح حسب السماكة t).',
      editionNoteEn: 'ASME Sec VIII Appendix 12 requires recording every discontinuity exceeding 20% DAC; cracks, LOF, and incomplete penetration are automatically rejected regardless of length.',
      clauseGuide: [
        {
          clause: 'ASME Sec V Art. 4, T-434.1',
          codeName: 'Calibration Block P-No.',
          titleAr: 'مطابقة خامة كتلة المعايرة',
          titleEn: 'Calibration Block Material Match',
          ruleAr: 'يجب تصنيع كتلة المعايرة من نفس P-Number ومعالجة حرارية مماثلة للقطعة المفحوصة، وبانحناء مماثل إذا كان القطر ≤ 500 mm (20 in.).',
          ruleEn: 'Basic calibration blocks must match the test component P-Number and heat treatment, and utilize curved pipe blocks for diameters ≤ 500 mm (20 in.).',
        },
        {
          clause: 'ASME VIII Div 1, App. 12',
          codeName: 'UT Weld Acceptance',
          titleAr: 'عتبات الرفض السعوي والطولي في أوعية الضغط',
          titleEn: 'Amplitude & Length Acceptance Rules',
          ruleAr: 'أي عيب يتجاوز 100% DAC ويبلغ طوله > 6 mm (لـ t ≤ 19 mm) أو > t/3 (لـ 19 < t ≤ 57 mm) أو > 19 mm (لـ t > 57 mm) يكون مرفوضاً، وكذلك الشقوق بأي سعة.',
          ruleEn: 'Discontinuities >100% DAC are rejectable if length exceeds 6 mm (t ≤ 19 mm), t/3 (19 < t ≤ 57 mm), or 19 mm (t > 57 mm)—and ALL planar cracks/LOF are rejected regardless of amplitude.',
        },
      ],
      drills: [
        {
          id: 'drill_c2_1',
          titleAr: 'تدريب ASME VIII Appendix 12: تقييم مؤشر UT في وعاء ضغط بسماكة 30 mm',
          titleEn: 'Code Handling Drill: ASME VIII App. 12 Disposition on a 30 mm Vessel Shell',
          scenarioAr: 'أثناء فحص UT للحام وعاء ضغط بسماكة t = 30 mm (ضمن ASME VIII Div 1)، رصدت مؤشراً غير مستوٍ (يفسر كشائبة خبث وليست شقّاً) عند 125% DAC، وقست طوله بطريقة 6 dB Drop فكان 14 mm.',
          scenarioEn: 'Inspecting a 30 mm ASME Sec VIII Div 1 shell weld by UT, a volumetric slag-like indication reaches 125% DAC and sizes at 14 mm length via 6 dB drop.',
          dataReadout: 't = 30 mm | Flaw: Volumetric Slag | Amp = 125% DAC | Length = 14 mm',
          questionAr: 'ما الحكم القانوني الصحيح وفق ASME Sec VIII Div 1 Mandatory Appendix 12؟',
          questionEn: 'What is the authoritative code ruling under ASME Sec VIII Div 1 Appendix 12?',
          optionsAr: [
            'مرفوض (Reject)؛ لأن السعة تجاوزت 100% DAC وطول المؤشر 14 mm يتخطى الحد الأقصى t/3 = 30/3 = 10 mm',
            'مقبول (Accept) لأن الحد المسموح لجميع السماكات هو 19 mm',
            'مقبول إذا خفضنا كسب الجهاز 3 dB ليصبح تحت 100% DAC',
            'يُعاد الفحص بـ PT لحسم العمق الداخلي',
          ],
          optionsEn: [
            'REJECT: Amplitude exceeds 100% DAC AND measured length (14 mm) exceeds the allowable limit of t/3 = 10 mm',
            'ACCEPT: Maximum allowable length across all thicknesses is 19 mm',
            'ACCEPT by turning gain down 3 dB',
            'Resolve subsurface slag acceptance using surface PT',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec VIII Div 1 Mandatory Appendix 12-1',
          explanationAr: 'السماكة t = 30 mm تقع في الشريحة 19–57 mm حيث أقصى طول مسموح = t/3 = 10 mm. بما أن المؤشر 14 mm > 10 mm وسعته > 100% DAC فهو مرفوض قطعاً.',
          explanationEn: 'For t = 30 mm (between 19 and 57 mm), Appendix 12 caps >100% DAC volumetric indications at t/3 = 10 mm. At 14 mm length, it is strictly rejected.',
        },
      ],
    },
  },

  mod_c2_2: {
    quizId: 'q_c2_2_pack',
    technicalSummaryAr:
      'منهجية التعامل المباشر مع أكواد القبول العالمية (ASME B31.3 vs ASME VIII vs API 1104 vs AWS D1.1): مقارنة فصول التفتيش والتمييز الحاسم بين نوع الخدمة ونوع المادة عند قراءة الجداول.',
    technicalSummaryEn:
      'Cross-code disposition fluency: navigating ASME B31.3, ASME Sec VIII Div 1, API 1104 Sec 9, and AWS D1.1 Table 6.1, isolating service class (Normal vs Severe Cyclic) and flaw type.',
    reviewNoteAr: 'مراجعة المستوى الثاني: تطبيق جداول القبول الدولية وقراءة أفلام RT بدقة وفق ASME V/VIII و API 1104.',
    reviewNoteEn: 'Level II review: Multi-code radiographic & weld acceptance disposition.',
    explanationSections: [
      {
        titleAr: '١. التمييز المنهجي بين أكواد الإنشاء الأربعة الكبرى',
        titleEn: '1. Systematic Cross-Walk Across the Four Construction Codes',
        bodyAr:
          'أكثر خطأ مكلف لمفتشي المستوى الثاني هو تطبيق معايير كود على مشروع خاضع لكود آخر! فـ ASME B31.3 Table 341.3.2 يميز بقسوة بين الخدمة السائلة العادية (Normal) والخدمة الدورية الحرجة (Severe Cyclic)؛ بينما API 1104 Section 9 يفصل معايير شوائب الخبث المتطاولة (ESI) والخبث المعزول (ISI) وخطوط الانصهار؛ و ASME VIII Div 1 UW-51 يربط طول الخبث المسموح مباشرة بسمك اللحام t.',
        bodyEn:
          'Mixing acceptance rules across construction codes is a costly inspector error: ASME B31.3 Table 341.3.2 varies strictly between Normal Fluid vs Severe Cyclic service; API 1104 Section 9 enforces specific ESI/ISI slag length rules and burn-through caps; ASME Sec VIII UW-51 ties slag limits directly to shell thickness t (1/4 in, t/3, 3/4 in).',
        pitfallAr:
          'في فيلم RT لخط أنابيب API 1104 يقبل الكود أحياناً قصور اختراق جذري غير ممتد عند الجذر بشروط طول قصيرة (≤ 25 mm مثلاً)، بينما يرفضه ASME VIII UW-51 و AWS D1.1 نهائياً عند أي طول!',
        pitfallEn:
          'Under API 1104 Sec 9.3, minor isolated root IP can be acceptable within strict length limits (e.g. ≤ 25 mm), whereas ASME VIII UW-51 & B31.3 Severe Cyclic enforce zero tolerance.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_c2_2_multi_code',
        titleAr: 'مثال مقارن: تقييم شائبة خبث بطول 10 mm في لحام أنبوب سماكته 12 mm عبر 3 أكواد',
        titleEn: 'Worked Example: Evaluating a 10 mm Elongated Slag Inclusion in a 12 mm Weld Across Codes',
        scenarioAr:
          'أظهر فيلم RT شائبة خبث خطية معزولة بطول 10 mm وعرض 1.5 mm في وصلة لحام سماكتها t = 12 mm.',
        scenarioEn:
          'A radiograph reveals a single isolated linear slag inclusion 10 mm long × 1.5 mm wide in a t = 12 mm butt weld.',
        stepsAr: [
          'تحت ASME VIII UW-51: لسمك t < 19 mm (3/4 in.)، أقصى طول خبث مسموح = 6 mm (1/4 in.) ← 10 mm مرفوض (REJECT).',
          'تحت ASME B31.3 Table 341.3.2 (Normal Service): الحد لخبث خطي = t/3 = 4 mm (أو ≤ 6 mm حسب الشرط) ← 10 mm مرفوض (REJECT).',
          'تحت API 1104 Sec 9.3.8 (ESI): أقصى طول لخبث ESI معزول قد يصل إلى 50 mm بشرط العرض ≤ 1.6 mm ← قد يُقبل تحت API 1104 إذا تحقق التباعد والسمك!',
        ],
        stepsEn: [
          'ASME Sec VIII UW-51: For t ≤ 19 mm, max slag length is 6 mm (1/4 in.) → 10 mm REJECTED.',
          'ASME B31.3 Table 341.3.2 (Normal Service): Limit for elongated slag is ≤ t/3 = 4 mm → 10 mm REJECTED.',
          'API 1104 Sec 9.3.8 (ESI): Single elongated slag up to 50 mm long and ≤ 1.6 mm wide can be ACCEPTABLE when isolated.',
        ],
        conclusionAr: 'لا تصدر حكم قبول أو رفض من الذاكرة أبداً؛ حدد الكود التعاقدي والجدول الدقيق ثم السماكة وفئة الخدمة قبل كتابة القرار.',
        conclusionEn: 'Never evaluate flaws from memory; verify contract code, service classification, wall thickness, and exact table clause first.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME B31.3 Table 341.3.2 / ASME VIII UW-51 / API 1104 Sec 9',
      codeRoleAr: 'إتقان شجرة اتخاذ القرار (Decision Tree): الكود المرجعي ⇐ فئة الخدمة ⇐ نوع العيب (مستوٍ vs حجمي) ⇐ السماكة ⇐ مقارنة الطول والعرض والتجمع.',
      codeRoleEn: 'Mastering the multi-code Decision Tree: Governing Code -> Service Category -> Flaw Morphology -> Thickness Bracket -> Quantitative Limit.',
      editionNoteAr: 'أشر دائماً في تقريرك إلى رقم الجدول والفقرة (مثلاً: Accepted per API 1104 22nd Ed., Cl. 9.3.8.2) لحمايتك هندسياً وقانونياً.',
      editionNoteEn: 'Always cite exact edition, table, and sub-clause in final inspection reports to make every sign-off audit-proof.',
      clauseGuide: [
        {
          clause: 'ASME B31.3 Table 341.3.2',
          codeName: 'Process Piping',
          titleAr: 'الفرق الحاد بين Normal و Severe Cyclic Service',
          titleEn: 'Normal Fluid vs Severe Cyclic Service',
          ruleAr: 'الخدمة الدورية الحرجة (Severe Cyclic) تفرض رفضاً صفرياً لأي قصور اختراق جذري أو قصور انصهار بيني أو مسامية متجمعة لا ترفضها أحياناً الخدمة العادية.',
          ruleEn: 'Severe Cyclic service drastically tightens root IP, undercut, and slag thresholds compared to Normal Fluid service—verify service class on the piping line list first.',
        },
        {
          clause: 'ASME VIII UW-51(b)',
          codeName: 'Vessel Radiography',
          titleAr: 'حساب حدود الخبث المتطاول في أوعية الضغط',
          titleEn: 'Slag Limits in 100% Radiographed Vessels',
          ruleAr: 'أي شقّ أو منطقة قصور انصهار بيني أو قصور اختراق جذري مرفوض تماماً؛ والخبث المستطيل يُقبل فقط حتى 6 mm لسمك ≤ 19 mm، و t/3 لـ 19–57 mm، و 19 mm لأعلى من 57 mm.',
          ruleEn: 'Cracks/LOF/IP carry zero tolerance; elongated slag is bounded at 6 mm (t ≤ 19 mm), t/3 (19 < t ≤ 57 mm), and 19 mm (t > 57 mm).',
        },
      ],
      drills: [
        {
          id: 'drill_c2_2',
          titleAr: 'تدريب كود B31.3: مقارنة حكم عيب واحد تحت فئتي خدمة مختلفتين',
          titleEn: 'Code Handling Drill: B31.3 Normal Fluid vs Severe Cyclic Service',
          scenarioAr: 'في خط أنابيب بخار عادي (Normal Service) سماكته 14 mm ظهر قصور اختراق جذري بطول 10 mm غير متواصل؛ بينما ظهر قصور اختراق جذري آخر بطول 4 mm في خط ضاغط ترددي مصنَّف Severe Cyclic.',
          scenarioEn: 'On a 14 mm Normal Service steam line, RT shows 10 mm intermittent root IP; on a reciprocating compressor branch tagged Severe Cyclic, RT shows 4 mm root IP.',
          dataReadout: 'Line A: Normal (10 mm IP) | Line B: Severe Cyclic (4 mm IP) | Code: B31.3',
          questionAr: 'ما الحكم الصحيح على الخطين طبقاً لجدول ASME B31.3 Table 341.3.2؟',
          questionEn: 'What is the correct dual disposition per ASME B31.3 Table 341.3.2?',
          optionsAr: [
            'قبول الخط A فقط إذا بقي ضمن حد ≤ 38 mm لكل 150 mm لحام (ولم يكن تآكلياً خاصاً)، ورفض الخط B فوراً لأن Severe Cyclic يفرض صفراً مطلقاً على قصور الاختراق الجذري',
            'رفض الخط A وقبول الخط B لأن 4 mm أصغر من 10 mm',
            'قبول الخطين معاً لأن كل شيء دون 12 mm مقبول',
            'رفض الخطين لأن ASME B31.3 يطابق AWS D1.1 دائماً',
          ],
          optionsEn: [
            'Line A may be acceptable (within Normal Service ≤ 38 mm per 150 mm cumulative IP cap), whereas Line B is strictly REJECTED (zero IP tolerance in Severe Cyclic)',
            'Line A is rejected while Line B is accepted because 4 mm < 10 mm',
            'Both are acceptable below 12 mm',
            'Both are rejected automatically',
          ],
          correctIndex: 0,
          governingClause: 'ASME B31.3 Table 341.3.2 (Incomplete Penetration)',
          explanationAr: 'يكمن جوهر الاحترافية الهندسية في قراءة رأس العمود في Table 341.3.2: تسمح الخدمة العادية بحد 1 mm عمق و ≤ 38 mm طول في كل 150 mm لحام، أما Severe Cyclic فحدها (None Permitted) أي صفر مطلق!',
          explanationEn: 'Checking the column header in B31.3 Table 341.3.2 prevents deadly mistakes: Normal service allows minor root IP (≤38 mm in 150 mm, ≤1 mm depth), whereas Severe Cyclic reads "None Permitted".',
        },
      ],
    },
  },

  mod_c3_1: {
    quizId: 'q_c3_1_pack',
    technicalSummaryAr:
      'السلطة الاستشارية للمستوى الثالث: بناء الممارسة المكتوبة Written Practice طبقاً لـ SNT-TC-1A و CP-189، صياغة إجراءات الفحص المعتمدة وضبط المتغيرات الأساسية في ASME V Art. 1، وإدارة كفاءة الكوادر.',
    technicalSummaryEn:
      'Level III institutional authority: engineering corporate Written Practices per SNT-TC-1A & CP-189, writing ASME Sec V Art. 1 stamped NDT procedures, managing Essential Variables, and validating POD.',
    reviewNoteAr: 'مراجعة المستوى الثالث: الفروقات الإلزامية بين SNT-TC-1A (إرشادي مرن) و CP-189 (معيار ملزم).',
    reviewNoteEn: 'Level III review: Governing distinctions between SNT-TC-1A vs ANSI/ASNT CP-189 and ASME Sec V Art. 1.',
    explanationSections: [
      {
        titleAr: '١. الممارسة المكتوبة: SNT-TC-1A مقابل CP-189 و ISO 9712',
        titleEn: '1. Written Practice Architecture: SNT-TC-1A vs CP-189 & ISO 9712',
        bodyAr:
          'رغم اعتماد كثير من الشركات على SNT-TC-1A الذي يُعد وثيقة «ممارسة موصى بها» (Recommended Practice) تمنح صاحب العمل مرونة في ساعات التدريب بشرط التوثيق، فإن ANSI/ASNT CP-189 معيار إلزامي (Standard) يفرض حدوداً دنيا جامدة: يجب أن يكون من يشرف ويصادق على الإجراءات والامتحانات حاصلاً على ASNT NDT Level III سارية الصلاحية ولا يكتفي بالاعتماد الداخلي، مع امتحان عملي على عينات مشوبة بعيوب حقيقية.',
        bodyEn:
          'Whereas ASNT SNT-TC-1A is a flexible Recommended Practice permitting employer tailoring if justified in the Written Practice, ANSI/ASNT CP-189 is a strict binding Standard: the Level III certifying authority MUST hold an active ASNT-issued Level III certificate (not purely employer-based), training hours are hard minimums, and practical exams require master flawed samples.',
        pitfallAr:
          'تعيين Level III من داخل الشركة بمجرد أقدمية الخبرة في عقد يفرض CP-189 يؤدي لرفض جميع تقارير التفتيش أثناء المراجعة الخارجية!',
        pitfallEn:
          'Designating an in-house Level III without an active ASNT central certificate when CP-189 applies causes total regulatory audit rejection of every issued test report.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_c3_1_procedure_var',
        titleAr: 'مثال تطبيقي: مراجعة تغيير متغير في إجراء فحص UT المعتمد (Essential Variable)',
        titleEn: 'Worked Example: Evaluating Essential vs Non-Essential Variable Change in an Approved UT Procedure',
        scenarioAr:
          'مقاول يريد تغيير شركة تصنيع سائل الاقتران، وفي نفس الوقت زيادة سرعة مسح المسبار من 150 mm/s إلى 220 mm/s في إجراء فحص معتمد وفق ASME Sec V Art. 4 Table T-421.',
        scenarioEn:
          'A contractor wants to switch ultrasonic couplant brand AND increase scan travel speed from 150 mm/s to 220 mm/s inside a stamped ASME Sec V Art. 4 procedure.',
        stepsAr: [
          'افتح الجدول الإلزامي Table T-421 في ASME Sec V Art. 4.',
          'تغيير نوع سائل الاقتران أو تجاريّته متغير غير أساسي (Non-essential Variable)؛ يكفي توثيقه بمراجعة تحريرية دون إعادة تأهيل الإجراء.',
          'رفع أقصى سرعة مسح متغير أساسي (Essential Variable)؛ لا يُقبل إلا بإثبات عملي مبرهن (Procedure Demonstration) يثبت كشف جميع عاكسات المعايرة بالسرعة الجديدة.',
        ],
        stepsEn: [
          'Consult mandatory Table T-421 in ASME Sec V Article 4.',
          'Couplant brand/type is typically a Non-Essential Variable (unless ultrasonic properties change attenuation outside tolerance): editorial revision suffices.',
          'Maximum scanning speed above 150 mm/s is an Essential Variable: requires formal written procedure revision AND documented practical requalification demonstration.',
        ],
        conclusionAr: 'وافق على تعديل نوع الجل تحريرياً بشرط تطابق درجة الحرارة، وارفض زيادة سرعة المسح حتى يثبت التأهيل المعملي كفاءة الالتقاط.',
        conclusionEn: 'Approve couplant brand update editorially, but block speed increase pending formal Table T-421 requalification proof.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASNT SNT-TC-1A / ANSI-ASNT CP-189 / ASME Sec V Art. 1',
      codeRoleAr: 'إتقان التمييز بين «Shall» الإلزامية و«Should» الإرشادية، وضوابط التعيين، وفحص حدة البصر Jaeger J1 وتجديد الشهادات (كل 5 سنوات في ISO 9712 / ASNT).',
      codeRoleEn: 'Mastering "Shall" vs "Should" legal weight across SNT-TC-1A, CP-189, and ASME Sec V Table T-421 / T-221 Essential Variables.',
      editionNoteAr: 'في ISO 9712 و ASNT حديثاً: الجدارات البصرية سنوية (Jaeger J1/J2 واختبار عمى الألوان Ishihara)، وإعادة الاعتماد كل 5 سنوات.',
      editionNoteEn: 'Near-vision acuity (Jaeger 1) is audited annually while Level I/II/III recertification runs on 5-year cycles.',
      clauseGuide: [
        {
          clause: 'ANSI/ASNT CP-189 Cl. 4.3',
          codeName: 'Certifying Authority',
          titleAr: 'شرط شهادة ASNT المركزية للمستوى الثالث',
          titleEn: 'Mandatory Central ASNT Level III',
          ruleAr: 'تحت CP-189 يجب أن يحمل المستوى الثالث المسؤول شهادة ASNT NDT Level III سارية في نفس الطريقة قبل إصدار اعتماد داخلي للمستوى 1 أو 2.',
          ruleEn: 'Under CP-189, the Principal Level III MUST hold an active ASNT NDT Level III certificate in the applicable method.',
        },
        {
          clause: 'ASME Sec V Art. 1, T-150(a)',
          codeName: 'Procedure Demonstration',
          titleAr: 'متى يجب برهنة كفاءة إجراء الفحص؟',
          titleEn: 'Procedure Qualification Demonstration',
          ruleAr: 'كل إجراء يتضمن متغيرات أساسية معدلة يجب إثبات فعاليته أمام المفتش المعتمد (Authorized Inspector) قبل التشغيل الإنتاجي.',
          ruleEn: 'Whenever essential variables change or when required by the referencing code, procedure adequacy must be demonstrated to the Authorized Inspector.',
        },
      ],
      drills: [
        {
          id: 'drill_c3_1',
          titleAr: 'تدريب Level III Audit: فحص سلامة ملف تأهيل شركة مقاولات تحت CP-189',
          titleEn: 'Code Handling Drill: Auditing a Contractor Written Practice Under CP-189',
          scenarioAr: 'خلال تدقيق تأهيل لمقاول أنابيب، وجدت أن الإجراء اعتُمد من مهندس مُنح لقب Level III داخلياً بالخبرة فقط، ولم يخضع أحد الفنيين لفحص Jaeger J1 منذ 16 شهراً، بينما كود العقد يفرض CP-189.',
          scenarioEn: 'During a contractor audit under a CP-189 contract, the Written Practice was approved by an employer-only appointed Level III, and one UT tech’s Jaeger J1 vision test expired 16 months ago.',
          dataReadout: 'Contract: CP-189 | Level III: Employer-Appointed Only | Eye Test: 16 mo old',
          questionAr: 'ما حزمة القرارات التدقيقية الإلزامية من المستشار؟',
          questionEn: 'Which audit findings must the Lead Level III issue immediately?',
          optionsAr: [
            'توقيف اعتماد المقاول (Major NCR): لأن CP-189 يلزم بحمل Level III شهادة ASNT المركزية، كما يجب تجديد فحص البصر كل 12 شهراً دون تجاوز وإعادة مراجعة تقارير آخر 4 أشهر',
            'تمديد فحص البصر إلى 24 شهراً لأنه سنوي تقريبي',
            'الاعتماد الداخلي للـ Level III يكفي تماماً في CP-189 مثل SNT-TC-1A',
            'إغلاق الملاحظة شفهياً دون إيقاف الفحص',
          ],
          optionsEn: [
            'Issue Major Non-Conformance: CP-189 requires an active ASNT central Level III certificate, AND annual Jaeger J1 vision tests (>12 months expired) mandate immediate suspension and audit of recent reports',
            'Extend vision acuity validity to 24 months automatically',
            'In-house employer Level III satisfies CP-189 equally to SNT-TC-1A',
            'Handle as a minor verbal observation',
          ],
          correctIndex: 0,
          governingClause: 'ANSI/ASNT CP-189 Cl. 4.3 & Cl. 5',
          explanationAr: 'انتهاك CP-189 مزدوج: فقدان شهادة ASNT Level III المركزية يبطل سلطة الاعتماد كاملة، وتجاوز 12 شهراً على فحص البصر J1 يوقف صلاحية المفتش.',
          explanationEn: 'Both findings are Major Non-Conformances under CP-189: missing central ASNT Level III certification invalidates procedure/staff approvals, and expired >12-month J1 acuity suspends technician eligibility.',
        },
      ],
    },
  },

  mod_c3_2: {
    quizId: 'q_c3_2_pack',
    technicalSummaryAr:
      'أعلى درجات التحكيم الهندسي: فض التعارض بين تقارير RT و UT، تطبيق معادلات ميكانيكا الكسر LEFM و قانون باريس لتقييم عمر الشقّ، وإعداد تقارير الفشل الميتالورجي RCFA.',
    technicalSummaryEn:
      'Peak engineering arbitration: reconciling RT vs UT inspection conflicts, applying LEFM fracture toughness (K_IC) and Paris Law cyclic crack propagation models, and leading metallurgical RCFA investigations.',
    reviewNoteAr: 'مراجعة المستوى الثالث: التحكيم الميداني وميكانيكا الكسر وفق API 579 / BS 7910 و ASTM E399.',
    reviewNoteEn: 'Level III review: Conflict arbitration, LEFM fracture calculations, and RCFA governance.',
    explanationSections: [
      {
        titleAr: '١. حل النزاع التحكيمي بين UT و RT في الشقوق المستوية',
        titleEn: '1. Arbitrating Divergent Results Between UT and RT',
        bodyAr:
          'من الطبيعي ألا تتطابق نتائج RT و UT تماماً؛ فالمسامية الكروية وخبث التنجستن أوضح بكثير في RT بينما قد تعطي صدىً خافتاً في UT، وعلى النقيض تماماً فإن الشقوق المستوية الضيقة المائلة على طول شطفة اللحام (Bevel LOF أو Fatigue Cracks) تختفي في فيلم RT إذا لم يُصوَّب الشعاع موازياً تماماً لسطح الشقّ، في حين يلتقطها مسبار UT الزاوي أو PAUT بقوة فائقة لأنها تعكس الصوت عمودياً كمرآة.',
        bodyEn:
          'RT and UT excel at complementary flaw geometries: RT clearly images volumetric slag and spherical porosity, whereas tight planar lack-of-fusion along weld bevels or transverse cracks oriented off-axis to the gamma beam frequently drop invisible on radiographs while bouncing massive specular echoes back to angle-beam UT/PAUT.',
        pitfallAr:
          'إلغاء نتيجة UT أو PAUT بمجرد أن «فيلم RT نظيف» خطأ هندسي فادح أدى تاريخياً لانفجارات أنابيب وأوعية ضغط بسبب شقوق قصور الانصهار البيني (LOF) المائلة.',
        pitfallEn:
          'Overruling a crisp UT/PAUT planar echo simply because "the RT film looks clean" is an engineering fallacy that ignores radiographic beam-alignment physics.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_c3_2_lefm',
        titleAr: 'مثال حسابي استشاري: حساب الطول الحرج للشقّ (a_c) قبل الانهيار الهش في وعاء ضغط',
        titleEn: 'Worked Example: Calculating Critical Crack Size (a_c) Using LEFM',
        scenarioAr:
          'فولاذ وعاء ضغط يمتلك متانة كسر K_IC = 85 MPa√m، ويعمل عند إجهاد شد تصميمي σ = 250 MPa لشقّ سطحي بعامل هندسي Y = 1.12. احسب عمق الشقّ الحرج a_c الذي يحدث عنده الانفجار الهش الفوري.',
        scenarioEn:
          'A pressure vessel steel exhibits fracture toughness K_IC = 85 MPa√m under hoop tensile stress σ = 250 MPa with surface flaw geometry factor Y = 1.12. Compute critical crack depth a_c.',
        formula: 'K_IC = Y × σ × √(π × a_c)   ⇒   a_c = (1 / π) × (K_IC / (Y × σ))²',
        stepsAr: [
          'احسب المقام: Y × σ = 1.12 × 250 = 280 MPa.',
          'اقسم معامل المتانة على الإجهاد المرجّح: 85 / 280 = 0.3036 √m.',
          'ربّع الناتج واقسم على π: a_c = (0.3036)² / 3.1416 = 0.09216 / 3.1416 = 0.0293 m = 29.3 mm.',
        ],
        stepsEn: [
          'Multiply stress by geometry factor: Y × σ = 1.12 × 250 = 280 MPa.',
          'Ratio K_IC / (Y × σ) = 85 / 280 = 0.3036 √m.',
          'Square and divide by π: a_c = (0.3036)² / 3.1416 = 0.0293 m = 29.3 mm.',
        ],
        conclusionAr: 'إذا وصل عمق الشقّ إلى 29.3 mm سيقع الانهيار الهش الفوري دون تحذير. يُضاف عامل أمان لإيقاف الشقّ عند أقل من a_c/2 ويُبرمج فحص دوري بحساب قانون باريس.',
        conclusionEn: 'Brittle fracture occurs instantaneously at 29.3 mm crack depth; schedule TOFD/PAUT intervals with conservative safety factor well below a_c.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME VIII Div 1 / ASME Case 2235 / BS 7910 / API 579-1',
      codeRoleAr: 'ضوابط استخدام الفحص بالموجات فوق الصوتية بدلاً من الأشعة (UT in lieu of RT) في الكود، ومتطلبات التسجيل الإلكتروني المشفر (Encoded PAUT/TOFD) والتحكيم عند الاختلاف.',
      codeRoleEn: 'Governing rules for UT in lieu of RT (ASME VIII App. 12 / Code Case 2235) and engineering criticality escalation under API 579 / BS 7910.',
      editionNoteAr: 'لا يسمح ASME باستبدال RT بـ UT إلا بوجود إجراء مسجل رقمياً (Encoded Scan) وتأهيل عملي خاص على عينات حقيقية وفق Article 4 Mandatory Appendix VIII/IV.',
      editionNoteEn: 'ASME VIII permits substituting UT for RT only with encoded automated recording and performance demonstration qualifications.',
      clauseGuide: [
        {
          clause: 'ASME VIII Div 1 UW-51 & App. 12',
          codeName: 'RT vs UT Substitution',
          titleAr: 'شروط استبدال التصوير الإشعاعي بالموجات فوق الصوتية',
          titleEn: 'Mandatory Conditions for UT Replacing RT',
          ruleAr: 'إذا نُفذت UT بدلاً من RT يلزم أن تكون مسحاً مشفراً ببيانات كاملة قابلة للاسترجاع والتقييم الموحد باستخدام معايير ميكانيكا الكسر أو قبول الكود المعتمد.',
          ruleEn: 'UT substitution for RT demands fully encoded raw A-scan storage across the entire weld volume plus qualified flaw-sizing procedures.',
        },
      ],
      drills: [
        {
          id: 'drill_c3_2',
          titleAr: 'تدريب تحكيمي Level III: نزاع بين فيلم RT سليم ومسبار PAUT يرصد شقّ شطفة',
          titleEn: 'Code Handling Drill: Arbitrating Clean RT Film vs Crisp PAUT Bevel Indication',
          scenarioAr: 'في وصلة شطفة مفردة بزاوية 35° بسماكة 45 mm، أظهر فيلم RT الخالي من الشوائب صورة نظيفة تماماً، بينما رصد مسح PAUT مشفر إشارة مستمرة بطول 32 mm على جدار الشطفة بزاوية توافق 35° (Bevel LOF). يطلب المقاول اعتماد تقرير RT وإلغاء PAUT.',
          scenarioEn: 'On a 45 mm thick single-V 35° weld, RT film is spotless, while encoded PAUT logs a 32 mm planar indication riding the 35° bevel face. The contractor demands accepting the RT result.',
          dataReadout: 't = 45 mm | Bevel = 35° | RT: Clean | PAUT: 32 mm Planar Bevel Signal',
          questionAr: 'ما الحكم الاستشاري القاطع للمستوى الثالث؟',
          questionEn: 'What is the definitive Level III arbitration ruling?',
          optionsAr: [
            'ترجيح PAUT ورفض الوصلة للقطع والإصلاح: لأن نقص الانصهار المستوي على شطفة 35° لا يُغير السماكة الإشعاعية عمودياً فيختفي في RT، بينما يضربه شعاع PAUT الساقط عمودياً بزاوية 55° فيظهره بوضوح',
            'اعتماد RT لأنه المعيار الوحيد الدقيق للحامات 45 mm',
            'طلب إعادة RT بـ Co-60 لحسم النزاع بنفس الزاوية العمودية',
            'التوسط بقبول نصف الطول (16 mm)',
          ],
          optionsEn: [
            'Uphold PAUT and REJECT for repair: tight 35° bevel lack-of-fusion presents zero path-length change to normal-incidence RT, whereas a 55° PAUT shear beam hits the bevel face at 90° specular angle',
            'Validate RT because radiography always overrides ultrasonics',
            'Re-shoot vertically using higher-energy Co-60',
            'Compromise by cutting out half the indication',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec V Art. 4 & Physics of Planar Detection',
          explanationAr: 'الفيزياء تحسم النزاع: الشعاع الإشعاعي العمودي يخترق فجوة مستوية رفيعة مائلة بزاوية 35° دون تباين ملموس؛ أما الموجة فوق الصوتية بزاوية 55° فتصطدم بوجه الشطفة 35° بزاوية عمودية مثالية (35+55=90°) وتعكس الصدى كاملاً.',
          explanationEn: 'Wave physics settles the arbitration: a 55° shear wave strikes a 35° bevel perpendicularly (35° + 55° = 90°), producing unambiguous specular detection where vertical RT fails.',
        },
      ],
    },
  },
};
