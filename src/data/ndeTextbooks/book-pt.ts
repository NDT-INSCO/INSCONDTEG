import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-pt',
    discipline: 'PT',
    colorTheme: {
      primary: 'text-rose-400',
      gradient: 'from-[#380e1c] via-[#521327] to-[#200810]',
      border: 'border-rose-500/40',
      badgeBg: 'bg-rose-500/20',
      badgeText: 'text-rose-300',
      accent: 'border-rose-400'
    },
    titleAr: 'المرجع الأكاديمي في فحص السوائل النافذة (PT)',
    titleEn: 'Academic Textbook of Liquid Penetrant Testing (PT)',
    subtitleAr: 'الخاصية الشعرية، تصنيف AMS 2644، خطوات المعالجة الستة، وتفسير الدلالات',
    subtitleEn: 'Capillary Action, AMS 2644 Classification, 6-Step Processing, and Evaluation',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 6,
    applicableStandards: ['ASME Sec V Art 6', 'ASTM E165', 'AMS 2644', 'ISO 3452', 'AWS D1.1'],
    coverSummaryAr: 'مرجع كامل لفيزياء التوتر السطحي والخاصية الشعرية، تصنيف عائلات السوائل النافذة، التحكم في زمن المكوث (Dwell Time)، إجراءات الغسيل وإزالة الفائض، وتطبيق المظهر (Developer).',
    coverSummaryEn: 'Comprehensive guide covering surface tension physics, capillary wetting, AMS 2644 penetrant families, dwell time control, excess removal protocols, and developer mechanics.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: الأساس الفيزيائي للخاصية الشعرية',
        chapterTitleEn: 'Chapter 1: Capillary Action Physics',
        pageTitleAr: 'التوتر السطحي وزاوية التلامس وقانون لابلاس',
        pageTitleEn: 'Surface Tension, Contact Angle & Laplace Equation',
        learningObjectivesAr: [
          'شرح التوتر السطحي وزاوية التلامس والخاصية الشعرية ودورها في دخول السائل النافذ إلى الشقوق المفتوحة.',
          'ربط معادلة لابلاس (Laplace) ونصف قطر الشق بقوة السحب الشعري وقابلية البلل (Wettability).',
          'تفسير لماذا تقتصر طريقة PT على العيوب المفتوحة للسطح فقط ولا تكشف العيوب الداخلية المغلقة.'
        ],
        learningObjectivesEn: [
          'Explain surface tension, contact angle, and capillary action governing penetrant entry into flaws.',
          'Relate the Laplace pressure equation and flaw radius to wetting behavior and capillary rise.',
          'State why PT is restricted to surface-breaking discontinuities and cannot detect subsurface flaws.'
        ],
        contentAr: `يعتمد فحص السوائل النافذة (PT) على ظاهرة الخاصية الشعرية (Capillary Action) التي تُمكّن السائل من التغلغل داخل الشقوق السطحية الضيقة والمجهرية المفتوحة على السطح دون الحاجة لأي ضغط خارجي، حتى لو كان التغلغل ضد اتجاه الجاذبية الأرضية.
تحكم هذه العملية ثلاثة عوامل فيزيائية رئيسية:
1. التوتر السطحي (Surface Tension - γ): قوى التماسك بين جزيئات السائل النافذ.
2. زاوية التلامس والترطيب (Contact Angle - θ): الزاوية بين قطرة السائل والسطح المعدني. لكي يحدث ترطيب كامل واختراق شعري تلقائي، يجب أن تكون زاوية التلامس حادة جداً وتقترب من الصفر (θ < 90°، ومثالياً θ ≈ 0°).
3. الضغط الشعري (Capillary Pressure - ΔP): الضغط الذي يدفع السائل للداخل، ويتناسب عكسياً مع عرض فتحة الشق (W)؛ فكلما كان الشق أضيق، كان الضغط الشعري الدافغ للسائل أقوى وأعلى!`,
        contentEn: `Liquid Penetrant Testing (PT) exploits capillary action to draw liquid penetrant into tight, surface-breaking discontinuities without external pressure, even against gravity.
Governed by three primary physical properties:
1. Surface Tension (gamma): Cohesive intermolecular forces within the penetrant.
2. Wetting Contact Angle (theta): Must be acute and near zero (theta ≈ 0°) for spontaneous wetting.
3. Capillary Pressure (delta P): Inversely proportional to crack opening width (W). Extremely tight fissures exert tremendous capillary suction pressure!`,
        keyPointsAr: [
          'يجب أن يكون العيب مفتوحاً تماماً على السطح وخالياً من الزيوت أو الرطوبة أو نواتج الصدأ.',
          'لا يمكن لطريقة PT كشف العيوب الداخلية أو العيوب المغطاة بطبقات طلاء محكمة.'
        ],
        keyPointsEn: [
          'Discontinuities must be open to the clean outer surface, free of oil, moisture, or rust.',
          'PT cannot detect subsurface discontinuities or defects sealed beneath intact paint.'
        ],
        formula: {
          latex: '\\Delta P = \\frac{2 \\gamma \\cos \\theta}{r}',
          descriptionAr: 'معادلة لابلاس للضغط الشعري ΔP المتولد داخل الشق بدلالة نصف القطر r والتوتر السطحي γ وزاوية التلامس θ',
          descriptionEn: 'Young-Laplace equation for capillary pressure in a narrow cylindrical fissure'
        }
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: التجربة التفاعلية الحية',
        chapterTitleEn: 'Chapter 2: Interactive Virtual Laboratory',
        pageTitleAr: 'معمل محاكاة الخاصية الشعرية وزمن التغلغل في الشقوق المجهرية',
        pageTitleEn: 'Capillary Action & Penetrant Dwell Time Virtual Lab',
        learningObjectivesAr: [
          'استخدام المحاكاة التفاعلية لقياس أثر اللزوجة وزمن المكوث (Dwell Time) على عمق تغلغل السائل.',
          'مقارنة استجابة الشقوق الدقيقة والواسعة تحت ظروف درجة حرارة وزمن معالجة مختلفين.',
          'تحديد الحد الأدنى لزمن المكوث والتطوير وفق تعليمات المادة والكود المنطبق.'
        ],
        learningObjectivesEn: [
          'Use the interactive lab to analyze how viscosity and dwell time affect capillary penetration depth.',
          'Compare indication bleed-out across tight cracks and wider openings under varying conditions.',
          'Verify minimum dwell and development windows against material and code requirements.'
        ],
        contentAr: `شغّل المعمل التفاعلي أدناه لدراسة ديناميكا تغلغل السائل النافذ داخل شق معدني.
تحكم في عرض الشق (Crack Width) ولزوجة السائل وزاوية التلامس لمشاهدة سرعة الاختراق الشعري وحساب زمن المكوث الأدنى المطلوب لضمان وصول السائل إلى قاع الشق.`,
        contentEn: `Operate the interactive simulator below to analyze penetrant capillary dynamics.
Adjust crack aperture width, penetrant viscosity, and contact angle to visualize infiltration velocity and minimum dwell time.`,
        experimentId: 'exp-pt-capillary-lab',
        experimentFocus: 'capillary'
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: التصنيف الدولي AMS 2644',
        chapterTitleEn: 'Chapter 3: AMS 2644 International Classification',
        pageTitleAr: 'عائلات وأنواع السوائل النافذة وطرق الإزالة وأشكال المظهر',
        pageTitleEn: 'Penetrant Types, Methods, Sensitivity Levels & Forms',
        learningObjectivesAr: [
          'تصنيف السوائل النافذة حسب AMS 2644 (النوع Type، الطريقة Method، مستوى الحساسية Level، وشكل المظهر Form).',
          'اختيار منظومة الفحص المناسبة (فلورية أم مرئية، قابلة للغسل بالماء أم بعد الاستحلاب) وفق خشونة السطح وحرجية الجزء.',
          'تفسير أثر مستويات الحساسية (من 1/2 إلى 4) على وضوح الشروخ الدقيقة ومعدل الإشارات الخلفية.'
        ],
        learningObjectivesEn: [
          'Classify penetrant systems per AMS 2644 (Type, Method, Sensitivity Level, and Developer Form).',
          'Select visible or fluorescent systems based on surface roughness, geometry, and criticality.',
          'Explain how sensitivity levels (1/2 through 4) balance fine-crack detection against background noise.'
        ],
        contentAr: `تعتمد الصناعة المعيارية تصنيف المواصفة العسكرية الأمريكية القياسية AMS 2644 / ASTM E165:
1. النوع (Type):
   - Type I: فلوري (Fluorescent) يُفحص تحت الأشعة فوق البنفسجية (UV-A / Black Light) وهو الأعلى حساسية عالمياً.
   - Type II: صبغة مرئية حمراء (Visible Dye) تُفحص تحت الضوء الأبيض المرئي العادي.
2. طريقة إزالة الفائض (Method):
   - Method A: قابل للغسيل بالماء مباشرة (Water Washable).
   - Method B: مستحلب بعدي ذائب في الزيت (Post-Emulsified, Lipophilic).
   - Method C: قابل للإزالة بالمذيب العضوي (Solvent Removable) - الطريقة الأكثر شيوعاً في الفحص الميداني للمواقع.
   - Method D: مستحلب بعدي ذائب في الماء (Post-Emulsified, Hydrophilic).
3. مستويات الحساسية (Sensitivity Levels للنوع الفلوري):
   - Level ½ (حساسية منخفضة جداً)، Level 1 (منخفضة)، Level 2 (متوسطة)، Level 3 (عالية)، Level 4 (فائقة الحساسية لصناعات الطيران والفضاء).
4. أشكال المظهر (Developer Forms):
   - Form a (مسحوق جاف)، Form b (ذائب في الماء)، Form c (معلق في الماء)، Form d (غير مائي Nonaqueous aerosol - الأكثر حساسية في الميدان).`,
        contentEn: `AMS 2644 and ASTM E165 classify penetrant inspection materials into:
1. Type:
   - Type I: Fluorescent (viewed under UV-A black light, highest sensitivity).
   - Type II: Visible Red Dye (viewed under white ambient light).
2. Method (Excess Removal):
   - Method A: Water Washable.
   - Method B: Post-Emulsified, Lipophilic.
   - Method C: Solvent Removable (predominant for portable field piping inspection).
   - Method D: Post-Emulsified, Hydrophilic.
3. Sensitivity Levels (Type I): Level 1/2 to Level 4 (ultra-high for aerospace).
4. Developer Forms: Form a (Dry powder), Form d (Nonaqueous wet spray, highest portable sensitivity).`,
        keyPointsAr: [
          'يُحظر خلط مواد من شركات أو عائلات مختلفة؛ يجب استخدام مجموعة متوافقة (Family Group).',
          'النوع الفلوري Type I Level 4 إلزامي لشفرات توربينات الطيران ومحركات الصواريخ.'
        ],
        keyPointsEn: [
          'Intermixing materials from differing manufacturers or families is strictly prohibited.',
          'Fluorescent Type I Level 4 is mandatory for jet engine turbine blade inspections.'
        ]
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: خطوات المعالجة المعيارية الستة',
        chapterTitleEn: 'Chapter 4: The 6-Step Processing Sequence',
        pageTitleAr: 'دورة الفحص الكاملة من التنظيف الأولي حتى الفحص النهائي',
        pageTitleEn: 'Complete 6-Step Processing Cycle: Clean to Evaluation',
        learningObjectivesAr: [
          'تنفيذ التسلسل القياسي للخطوات الست من التنظيف المسبق حتى التقييم والتنظيف النهائي دون إخلال بالترتيب.',
          'تحديد مخاطر الغسل المفرط (Over-washing) أو التنظيف الميكانيكي القاسي الذي قد يغلق فوهات الشروخ.',
          'التحقق من زمن التجفيف وزمن التطوير وسماكة طبقة المظهر (Developer) لتحقيق وضوح مثالي للدلالات.'
        ],
        learningObjectivesEn: [
          'Execute the standard 6-step PT cycle sequentially from pre-cleaning through post-cleaning.',
          'Prevent over-washing and aggressive mechanical cleaning that can smear or mask crack openings.',
          'Control drying, developer application, and development duration for accurate bleed-out contrast.'
        ],
        contentAr: `تتطلب الطريقة اتباع 6 خطوات متسلسلة بدقة تامة:
1. التنظيف والتجفيف الأولي (Pre-cleaning & Drying): إزالة الزيوت والدهانات؛ والانتظار حتى يجف المذيب تماماً (5 دقائق على الأقل).
2. تطبيق السائل النافذ وزمن المكوث (Penetrant Application & Dwell Time): رش أو دهان السائل مع الالتزام بزمن مكوث يتراوح بين 10 إلى 30 دقيقة حسب المعدن ونوع العيب المحتمل.
3. إزالة السائل الفائض (Excess Penetrant Removal): مسح السطح بقطعة قماش جافة أولاً، ثم مسحه بقطعة قماش مبللة برفق بالمذيب (Method C). يُمنع منعاً باتاً رش المذيب مباشرة على السطح!
4. التجفيف (Drying): تجفيف السطح بالهواء الطبيعي دون استخدام هواء مضغوط عالي القوة.
5. تطبيق المظهر (Developer Application): رج العبوة جيداً ورش طبقة بيضاء رقيقة ومتجانسة من مسافة 20 إلى 30 سم.
6. زمن التظهير والتفسير (Developing Time & Interpretation): مراقبة السطح بعد 10 دقائق من وضع المظهر؛ حيث يعمل المظهر كنشافة تسحب السائل النافذ من الشقوق بفعل الخاصية الشعرية العكسية فتنزف الصبغة الحمراء فوق الخلفية البيضاء.`,
        contentEn: `The 6 fundamental steps:
1. Pre-cleaning & Drying: Degreasing and solvent evaporation.
2. Penetrant Application & Dwell Time: Immersion, spray, or brushing with 10-30 min dwell.
3. Excess Penetrant Removal: Wipe with clean dry rag, then with solvent-dampened cloth. Never spray solvent directly!
4. Drying: Clean air drying.
5. Developer Application: Thin, uniform white coat applied from 20-30 cm distance.
6. Developing Time & Evaluation: Observe bleed-out after 10-30 min under reverse capillary action.`,
        keyPointsAr: [
          'الرش المباشر للمذيب على السطح يُفرغ الشقوق من السائل ويُخفي العيوب (False Negative).',
          'طبقة المظهر السميكة جداً تمنع نزف الصبغة وتُخفي الشروخ الدقيقة.'
        ],
        keyPointsEn: [
          'Spraying solvent directly into flaws causes over-washing, washing away indications.',
          'Excessively thick developer blankets flaws, suppressing capillary bleed-out.'
        ],
        experimentId: 'exp-pt-capillary-lab',
        experimentFocus: 'process_cycle'
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: شروط الإضاءة والبيئة',
        chapterTitleEn: 'Chapter 5: Illumination & Environmental Constraints',
        pageTitleAr: 'متطلبات الضوء الأبيض وضوء الأشعة فوق البنفسجية UV-A',
        pageTitleEn: 'White Light & Black Light UV-A Requirements per ASME',
        learningObjectivesAr: [
          'التحقق من حدود شدة الإضاءة البيضاء (≥1076 lux للفحص المرئي) وإضاءة UV-A (≥1000 μW/cm² للفلوري).',
          'مراقبة درجة حرارة السطح والتكيف البصري للعين في الغرفة المظلمة وفق ASME Section V Article 6.',
          'تمييز مخاطر استخدام الكيماويات غير الملائمة على سبائك التيتانيوم أو النيكل أو الستانلس (الهالوجينات والكبريت).'
        ],
        learningObjectivesEn: [
          'Verify illumination limits (≥1076 lux visible; ≥1000 μW/cm² UV-A for fluorescent testing).',
          'Control surface temperature windows and dark-adaptation time per ASME Section V Article 6.',
          'Identify halogen and sulfur contamination restrictions for stainless steel, nickel, and titanium alloys.'
        ],
        contentAr: `يحدد كود ASME Sec V Art 6 وASTM E1417 شروط الإضاءة الواجب توفرها:
- في فحص الصبغة المرئية (Type II Visible):
  * الحد الأدنى لشدة الضوء الأبيض على السطح المفحوص هو 100 foot-candles (ما يعادل 1076 Lux).
- في فحص الصبغة الفلورية (Type I Fluorescent):
  * يجب إجراء الفحص في غرفة مظلمة بحيث لا يزيد الضوء المرئي المحيط عن 2 foot-candles (نحو 21.5 Lux).
  * يجب ألا تقل شدة مصباح الأشعة فوق البنفسجية (Black Light / UV-A) عن 1000 µW/cm² عند سطح القطعة بطول موجي اسمي 365 نانومتر.
  * يجب على المفتش البقاء في الظلام لمدة 5 دقائق على الأقل لتكييف العين (Dark Adaptation) قبل بدء التفتيش.`,
        contentEn: `ASME Sec V Article 6 illumination mandates:
- Type II Visible: Minimum 100 foot-candles (1076 lux) on the inspection surface.
- Type I Fluorescent:
  * Darkened booth with ambient visible light not exceeding 2 foot-candles (21.5 lux).
  * UV-A black light intensity >= 1000 micro-watts/cm² at 365 nm peak.
  * Minimum 5-minute dark eye adaptation period before commencing evaluation.`,
        keyPointsAr: [
          'يجب قياس شدة الأشعة فوق البنفسجية بمقياس UVX Radiometer معتمد يومياً.',
          'ارتداء نظارات واقية للأشعة فوق البنفسجية بدون تلوين يمنع توهج مقلة العين (Eyeball Fluorescence).'
        ],
        keyPointsEn: [
          'UV-A intensity must be verified daily with a calibrated digital radiometer.',
          'UV-blocking safety glasses protect eyes from fatigue and corneal clouding.'
        ]
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: تفسير وتقييم الدلالات',
        chapterTitleEn: 'Chapter 6: Interpretation & Flaw Characterization',
        pageTitleAr: 'التمييز بين الدلالات الحقيقية والزائفة واللا صلة لها',
        pageTitleEn: 'Discriminating True, False & Non-Relevant Indications',
        learningObjectivesAr: [
          'التمييز الدقيق بين الدلالات الحقيقية (Relevant) وغير الحقيقية (Non-Relevant) والكاذبة (False).',
          'ربط شكل الدلالة (خطية متقطعة، مستمرة، أو دائرية) بآلية العيب المحتملة كالشروخ أو المسامية.',
          'استخدام تقنية المسح الخفيف وإعادة التقييم لتفريق النزيف المتأخر عن التلوث السطحي.'
        ],
        learningObjectivesEn: [
          'Differentiate relevant, non-relevant, and false penetrant indications accurately.',
          'Correlate linear, aligned, and rounded bleed-out patterns with likely flaw mechanisms.',
          'Use wipe-and-re-examine discipline to distinguish real openings from surface contamination.'
        ],
        contentAr: `تصنف الدلالات المرصودة أثناء التفتيش إلى ثلاثة أنواع:
1. الدلالات الحقيقية (True Indications): ناتجة عن انقطاعات حقيقية في المعدن (شروخ كلال، مسامية، نقص انصهار).
2. الدلالات الزائفة (False Indications): ناتجة عن سوء تطبيق الفحص أو التلوث (مثل عدم التنظيف الكافي، لمس السطح بأصابع ملوثة بالصبغة، أو تطاير قطرات صبغة بعد وضع المظهر).
3. الدلالات عديمة الصلة (Non-Relevant Indications): ناتجة عن التصميم الهندسي الطبيعي للقطعة كالتداخلات الميكانيكية بالبرشام أو الخوابير أو الخيوط اللولبية.
أشكال الدلالات الحقيقية:
- الدلالة الخطية (Linear Indication): طولها يزيد عن ثلاثة أضعاف عرضها (مثل الشروخ ونقص الانصهار).
- الدلالة الدائرية (Rounded Indication): دائرية أو بيضاوية طولها يساوي أو يقل عن ثلاثة أضعاف عرضها (مثل المسام والجيوب الغازية).`,
        contentEn: `Three indication categories:
1. True Indications: Originate from real discontinuities (fatigue cracks, porosity, lack of fusion).
2. False Indications: Arise from procedural contamination, inadequate wash, or lint transfer.
3. Non-Relevant Indications: Result from intentional mechanical contours (threads, press fits, keyways).
Morphological shapes:
- Linear Indication: Length is greater than 3 times width (cracks, seam, laps).
- Rounded Indication: Circular or elliptical with length <= 3 times width (gas pockets).`,
        keyPointsAr: [
          'في حال الشك في دلالة زائفة، يجب إعادة تنظيف القطعة وفحصها بالكامل.',
          'الدلالات الخطية ذات النزف المستمر تشير إلى شروخ عميقة وحرجة.'
        ],
        keyPointsEn: [
          'Suspected false indications mandate complete re-cleaning and re-processing.',
          'Linear indications with rapid, wide bleed-out reflect deep, critical fissures.'
        ]
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: معايير القبول والرفض',
        chapterTitleEn: 'Chapter 7: Acceptance & Rejection Codes',
        pageTitleAr: 'معايير ASME Sec VIII وAWS D1.1 في قبول دلالات PT',
        pageTitleEn: 'ASME Sec VIII & AWS D1.1 Acceptance Criteria for PT',
        learningObjectivesAr: [
          'تطبيق معايير القبول في ASME Sec VIII Appendix 8 وAWS D1.1 للتمييز بين الدلالة الخطية والمدورة.',
          'تحديد حدود الإشارات المتجاورة والمتتابعة (Aligned) بناءً على الأبعاد المقاسة لا على عرض النزيف وحده.',
          'مراجعة شروط القبول والتعديل الهندسي عند الفحص بعد الإصلاح أو في المناطق الحساسة للكلال.'
        ],
        learningObjectivesEn: [
          'Apply ASME Sec VIII Appendix 8 and AWS D1.1 criteria for linear vs. rounded indications.',
          'Assess aligned and closely spaced indications using actual measured dimensions.',
          'Confirm applicable edition limits before dispositioning repaired or fatigue-critical welds.'
        ],
        contentAr: `تُقرأ حدود قبول دلالات PT من نص الكود المعمول به وإصداره، ولا تُدمج أكواد مختلفة في جدول واحد:
1) ASME Sec VIII Div 1 — Mandatory Appendix 8: الدلالة ذات صلة (Relevant) تتجاوز بعداً قدره 1.5 ملم (1/16 بوصة) بعد زمن التطوير وتحت ظروف الإضاءة المحددة؛ وتُرفض الدلالات الخطية ذات صلة (بما فيها الشروخ ونقص الانصهار) مهما كان طولها، والدائرية ذات صلة التي يتجاوز قياسها 5 ملم (3/16 بوصة)، وأربع دلالات دائرية أو أكثر متراصفة يفصل بين حوافها 1.5 ملم أو أقل. هذه الأرقام تُطبَّق بالسياق الوارد في الإصدار المعتمد عقداً/تشغيلياً مع نوع الوصلة والخدمة.
2) AWS D1.1: لغته وحدوده مستقلة في القسم 6 من الإصدار المعتمد؛ لا تُخلط حدوده مع Appendix 8 دون بيان المصدر لكل رقم.
3) تعريف «الدلالة ذات صلة» ونوع الفحص (جزئي أو كل مسطح) ودرجة التنفيذ تختلف بين المصادر؛ تُوثَّق في التقرير مع البند والإصدار المستخدمين فعلاً، ولا يُكتفى برقم من ملخص.`,
        contentEn: `PT acceptance limits are read from the governing code text and its edition; different codes are never merged into one table:
1) ASME Sec VIII Div 1 — Mandatory Appendix 8: an indication is relevant when any measured dimension exceeds 1.5 mm (1/16 in) after the specified development time and lighting; relevant linear indications (including cracks and lack of fusion) are rejected regardless of length, relevant rounded indications over 5 mm (3/16 in) are rejected, and four or more aligned rounded indications separated by 1.5 mm or less are rejected. These numbers apply only with the scope stated in the contractually adopted edition, joint type and service.
2) AWS D1.1: its wording and limits are independent in Clause 6 of the adopted edition; do not mix its numbers with Appendix 8 without citing the source of each value.
3) The definition of "relevant indication", the examination type (spot or 100%) and the execution level differ between sources; the report must record the clause and edition actually applied, not a number taken from a summary.`,
        keyPointsAr: [
          'رفض الشروخ والدلالات الخطية مشروط بالبند المنطبق من الكود والإصدار ونوع الوصلة والخدمة — لا بعبارة عامة «لجميع الأكواد».',
          'يجب قياس أبعاد الدلالة المنزوفة (Bleed-out dimension) وليس حجم الشق الفيزيائي.'
        ],
        keyPointsEn: [
          'Crack and linear-indication rejection is governed by the applicable clause, code edition, joint type and service — not by a blanket "all codes" statement.',
          'Evaluation dimensions apply to the developer bleed-out mark, not the physical crack width.'
        ]
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: اختبار الفهم والتقييم الذاتي',
        chapterTitleEn: 'Chapter 8: Self-Assessment Examination',
        pageTitleAr: 'أسئلة مراجعة الباب في فحص السوائل النافذة',
        pageTitleEn: 'Liquid Penetrant Testing Review Examination',
        learningObjectivesAr: [
          'تقييم الإلمام الشامل بفيزياء الخاصية الشعرية، تصنيف AMS 2644، وتسلسل خطوات الفحص.',
          'تشخيص الأخطاء الإجرائية وحساب متطلبات الإضاءة والقبول في أسئلة تطبيقية.',
          'تحديد الجوانب التي تحتاج تدريبًا عمليًا إضافيًا في ضبط التنظيف والتقييم البصري.'
        ],
        learningObjectivesEn: [
          'Assess mastery of capillary physics, AMS 2644 classification, and the 6-step PT cycle.',
          'Diagnose procedural errors and verify lighting/acceptance requirements in exam scenarios.',
          'Pinpoint weak areas for targeted practice prior to Level II practical examination.'
        ],
        contentAr: `الخلاصة الهندسية المركّزة لفحص السوائل النافذة (PT) ومصفوفة المعايرة:
1. مصفوفة اختيار عائلة الفحص (AMS 2644 / ASME Sec V Art 6):
   - النوع الفلوري Type I (UV-A >= 1000 uW/cm² تحت إضاءة محيطة <= 21.5 Lux) يمتاز بأعلى حساسية للعيوب الدقيقة مقارنة بالصبغة المرئية Type II (>= 1076 Lux).
   - طرق الإزالة: Method A بالماء، Method C بالمذيب العضوي ميدانياً، وMethod B/D بالمستحلبات البعدية.
2. مثال حسابي وميزانية زمنية ميدانية لعينة اختبار لحام (سماكة 16 mm، حرارة 22°م):
   - التجفيف بعد التنظيف الأولي >= 5 دقائق، زمن المكوث Dwell = 15 دقيقة، زمن التظهير والتقييم = 10 إلى 30 دقيقة.
   - بموجب ASME Sec VIII App. 8: أي دلالة ذات صلة (> 1.5 mm) خطية (الطول > 3 × العرض) تُرفض مهما كان طولها، وتُرفض الدلالة الدائرية > 5 mm أو >= 4 دلالات دائرية متراصفة بتباعد <= 1.5 mm.
3. أبرز 3 أخطاء ميدانية:
   - رش المذيب مباشرة على عينة الاختبار أثناء الإزالة (Over-washing) مما يسحب النافذ من داخل الشَقّ ويولّد نتيجة سلبية كاذبة.
   - وضع طبقة كثيفة جداً من المظهر مما يحجب النزف الشعري الدقيق.
   - الفحص على أسطح حديدية أو فولاذ مقاوم للصدأ بمحاليل تحتوي كلوريدات أو كبريتات تتجاوز حدود ASME Sec V (1% أو الحدود التعاقدية المنخفضة).`,
        contentEn: `Engineering Capstone Synthesis for Liquid Penetrant Testing (PT):
1. AMS 2644 & Illumination Comparison Matrix:
   - Type I Fluorescent requires darkened booths (<= 21.5 lux ambient) and >= 1000 uW/cm^2 UV-A at 365 nm, delivering superior sensitivity over Type II Visible Dye (>= 1076 lux white light).
   - Excess removal: Method A (water washable), Method C (portable solvent wipe), Method B/D (lipophilic/hydrophilic post-emulsified).
2. Worked Field Sequence & Code Threshold Example (16 mm weld specimen at 22 deg C):
   - Pre-clean dry >= 5 min, Penetrant dwell = 15 min, Developer evaluation window = 10 to 30 min.
   - ASME Sec VIII App. 8 evaluates indications > 1.5 mm: ANY relevant linear indication (L > 3W) is rejected; rounded indications > 5.0 mm or >= 4 aligned within 1.5 mm edge-to-edge are rejected.
3. Top 3 Field Pitfalls:
   - Spraying solvent directly onto the specimen during Method C removal, flushing penetrant out of tight cracks (false negative).
   - Over-applying thick chalky developer coats that smother fine capillary bleed-out.
   - Neglecting low-halogen/sulfur certification on austenitic stainless steel and nickel-alloy components.`,
        keyPointsAr: [
          'معادلة لابلاس ΔP = 2γ cos(θ) / r تفسر سبب حاجة الشقوق فائقة الضيق لزمن مكوث أطول في الفولاذ.',
          'ميّز دائماً بين الدلالة الخطية (L > 3W) والدائرية (L <= 3W) مع إثبات عدم الصلة بإعادة الفحص.'
        ],
        keyPointsEn: [
          'Laplace pressure Delta P = 2*gamma*cos(theta)/r explains why ultra-tight fatigue cracks require longer dwell times.',
          'Always measure bleed-out morphology strictly: linear (L > 3W) vs rounded (L <= 3W) under calibrated lighting.'
        ],
        quizQuestion: {
          questionAr: 'ما هو السبب الهندسي الصارم لمنع رش مذيب التنظيف (Solvent Remover) مباشرة على سطح القطعة أثناء إزالة السائل النافذ في Method C؟',
          questionEn: 'Why is spraying solvent remover directly onto test parts strictly prohibited during excess penetrant removal in Method C?',
          optionsAr: [
            'لأنه يذيب السائل النافذ داخل الشقوق ويغسله للخارج مسبباً دلالات سلبية كاذبة وإخفاء العيوب الخطيرة',
            'لأنه يرفع درجة حرارة القطعة بشكل مفاجئ',
            'لأنه يحول الصبغة المرئية إلى صبغة فلورية',
            'لأنه يجعل السائل النافذ يتجمد في مكانه'
          ],
          optionsEn: [
            'Because solvent dissolves penetrant inside flaws and washes it out, causing false-negatives and masking defects',
            'Because it abruptly spikes part temperature',
            'Because it transforms visible dye into fluorescent dye',
            'Because it instantly freezes the penetrant'
          ],
          correctIndex: 0,
          explanationAr: 'الرش المباشر للمذيب يؤدي لظاهرة الغسيل الزائد (Over-washing) حيث يتسرب المذيب لداخل الشقوق الشعرية ويفرغها من الصبغة، فلا تنزف أي مؤشرات بعد وضع المظهر، مما يعطي انطباعاً مضللاً بخلو القطعة من الشروخ.',
          explanationEn: 'Direct solvent application flushes penetrant out of capillary openings (over-washing), wiping away defect reservoirs and causing catastrophic false-negative inspections.'
        }
      }
    ]
  };

export default textbook;
