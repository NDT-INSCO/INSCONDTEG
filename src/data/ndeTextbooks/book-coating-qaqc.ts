import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-coating-qaqc',
    discipline: 'COATING_QAQC',
    colorTheme: {
      primary: 'text-emerald-400',
      gradient: 'from-[#072b20] via-[#0a3c2d] to-[#041812]',
      border: 'border-emerald-500/40',
      badgeBg: 'bg-emerald-500/20',
      badgeText: 'text-emerald-300',
      accent: 'border-emerald-400'
    },
    titleAr: 'المرجع الهندسي في هندسة الطلاء والحماية من التآكل وضمان الجودة QA/QC',
    titleEn: 'Industrial Coatings, Corrosion Protection & QA/QC Engineering',
    subtitleAr: 'نقطة الندى ISO 8501-1، سمك الطلاء SSPC-PA 2، فحص NACE SP0188، وخطط الجودة ITP و ISO 17025',
    subtitleEn: 'Dew Point, ISO 8501-1 Blast Grades, SSPC-PA 2 DFT, NACE SP0188 Holiday Testing & ITP / ISO 17025 QA/QC',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 6,
    applicableStandards: ['ISO 8501-1', 'SSPC-PA 2', 'NACE SP0188', 'ASTM D4541', 'EN 10204', 'ISO/IEC 17025', 'ISO 9712'],
    coverSummaryAr: 'دليل متكامل لمتخصصي الطلاء والتآكل ومهندسي الجودة يغطي خلايا التآكل الكهروكيميائية، قياس نقطة الندى وظروف السفع الرملي، حسابات WFT و DFT وإحصاء SSPC-PA 2، فحوصات الالتصاق والفجوات الكهربائية Holiday Testing، إدارة ITP وسجلات EN 10204 والاعتماد المخبري ISO 17025.',
    coverSummaryEn: 'Complete engineering manual spanning electrochemical corrosion cells, dew-point & ISO 8501-1 surface prep, WFT/DFT & SSPC-PA 2 statistics, ASTM D4541 adhesion & NACE SP0188 holiday testing, ITP hold points, EN 10204 traceability, and ISO/IEC 17025 metrology & POD.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: الكيمياء الكهربائية للتآكل وطرق الحماية',
        chapterTitleEn: 'Chapter 1: Corrosion Electrochemistry & Protection Fundamentals',
        pageTitleAr: 'أركان الخلية الجلفانية الأربعة ومنع التآكل بالطلاء والحماية الكاثودية',
        pageTitleEn: 'The Four Corrosion Cell Elements, Barrier Coatings & Cathodic Protection',
        learningObjectivesAr: [
          'تحديد العناصر الأربعة لخلية التآكل الكهروكيميائية (الأنود، الكاثود، الإلكتروليت، والمسار المعدني).',
          'شرح آليات الحماية من التآكل عبر الطلاءات الحاجزة والحماية الكاثودية والتثبيط.',
          'ربط كسر أي عنصر من الخلية بتصميم استراتيجية الوقاية المناسبة.'
        ],
        learningObjectivesEn: [
          'Identify the four elements of a corrosion cell (anode, cathode, electrolyte, metallic path).',
          'Explain barrier protection, sacrificial/cathodic protection, and corrosion inhibition.',
          'Link breaking any cell element directly to practical industrial corrosion-control measures.'
        ],
        contentAr: `التآكل المعدني هو تفاعل كهروكيميائي تلقائي لا يحدث إلا باكتمال أربعة عناصر في دائرة واحدة: المصعد (Anode حيث يتأكسد المعدن ويفقد إلكترونات)، المهبط (Cathode)، الموصل الإلكتروني المعدني، والإلكتروليت الناقل للأيونات.
1. تفقد المعادن ذات الجهد الأكثر سالبية في السلسلة الجلفانية (مثل الزنك والمغنيسيوم) إلكتروناتها لحماية الفولاذ عند تلامسهما في وجود رطوبة، وهو مبدأ الأنود المضحي والطلاءات الغنية بالزنك.
2. تعمل منظومات الطلاء الصناعية عبر ثلاث آليات: العزل الحاجز (Barrier مثل الإيبوكسي)، المنع الكاثودي التضحوي (Sacrificial Zn)، أو التثبيط الكيميائي (Inhibitive Primers).`,
        contentEn: `Metallic corrosion requires four simultaneous electrochemical components forming a complete circuit: an Anode (site of metal dissolution/oxidation), a Cathode (reduction site), a metallic electron path, and an ionic Electrolyte.
1. Breaking any single element halts corrosion: protective coatings isolate the substrate from electrolytes, while sacrificial anodes (zinc, aluminum, magnesium) polarize steel cathodically.
2. Industrial protective coatings work through Barrier protection (high-build epoxy/glass flake), Sacrificial protection (inorganic zinc silicate), or Inhibitive passivation.`,
        keyPointsAr: [
          'إزالة أي ركن من أركان الخلية الأربعة توقف عملية التآكل فوراً.',
          'اتصال معدن نبيل صغير المساحة مع مصعد كبير يقلل خطورة التسارع مقارنة بالعكس (مصعد صغير مع مهبط كبير).'
        ],
        keyPointsEn: [
          'An unfavorable area ratio (small anode coupled to massive cathode) drives catastrophic localized galvanic attack.',
          'Impressed Current Cathodic Protection (ICCP) and sacrificial anodes must be paired with disbondment-resistant coatings.'
        ],
        experimentId: 'exp-coating-dewpoint-lab',
        experimentFocus: 'corrosion_cell'
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: تجهيز السطح والبيئة المناخية قبل الطلاء',
        chapterTitleEn: 'Chapter 2: Environmental Monitoring & Surface Preparation',
        pageTitleAr: 'شرط هامش نقطة الندى 3°C، التنظيف السطحي ISO 8501-1، وخشونة السطح',
        pageTitleEn: 'Dew Point Margin (>= 3°C), ISO 8501-1 Blast Grades & Anchor Profile',
        learningObjectivesAr: [
          'التحقق من الشروط المناخية قبل الطلاء (حرارة السطح أعلى من نقطة الندى بـ ≥3°C وحدود الرطوبة).',
          'التمييز بين درجات تنظيف السطح بالرمل وفق ISO 8501-1 (مثل Sa 2.5 وSa 3).',
          'قياس خشونة السطح (Anchor Profile) ومراقبة الأملاح الذائبة قبل تطبيق طبقة الأساس.'
        ],
        learningObjectivesEn: [
          'Verify ambient conditions prior to coating (surface ≥3°C above dew point, RH controls).',
          'Distinguish abrasive-blast cleanliness grades per ISO 8501-1 (e.g., Sa 2.5, Sa 3).',
          'Measure anchor profile and assess soluble-salt contamination before priming.'
        ],
        contentAr: `تفشل أكثر من 70% من منظومات الطلاء بسبب سوء تحضير السطح أو تطبيق الطلاء في رطوبة مرتفعة، ولذلك يفرض الكود شروطاً بيئية وسطحية صارمة قبل السفع والرش:
1. يجب أن تكون حرارة سطح الفولاذ أعلى بمقدار لا يقل عن 3°C (5°F) من درجة نقطة الندى (Dew Point)، وألا تتجاوز الرطوبة النسبية عادة 85% لمنع التكثف الخفي قبل جفاف الطلاء.
2. معيار ISO 8501-1 يحدد درجات السفع الكاشط: Sa 2.5 (سفع شبه أبيض عالي النظافة مقبول لمعظم الأنظمة البحرية) و Sa 3 (سفع لمعدن أبيض ناصع للغمر الكيميائي الشديد).
3. تقاس خشونة السطح (Surface Profile / Anchor Pattern) باستخدام شريط Replica Tape أو الميكرومتر لضمان تماسك ميكانيكي ضمن النطاق الموصى به (عادة 50–75 ميكرون).`,
        contentEn: `Strict climatic and mechanical surface controls prevent premature blistering and delamination:
1. Steel substrate temperature must stay at least 3°C (5°F) above ambient Dew Point with relative humidity typically below 85% throughout blasting, priming, and curing.
2. ISO 8501-1 visual standards establish Sa 2.5 (Very Thorough Blast Cleaning / SSPC-SP10 Near-White) for severe marine/process service and Sa 3 (White Metal / SSPC-SP5) for continuous immersion linings.
3. Anchor profile depth is quantified using ASTM D4417 replica tape or depth micrometers, ensuring sufficient peak-to-valley tooth without rogue peaks piercing the primer coat.`,
        keyPointsAr: [
          'قياس الأملاح الذائبة (Bresle Patch ISO 8502-6) يمنع التقرح الأسموزي لاحقاً.',
          'مقارنة Sa 2.5 يكافئ SSPC-SP 10 / NACE No. 2.'
        ],
        keyPointsEn: [
          'Soluble chloride salt screening (Bresle test per ISO 8502-6) prevents osmotic blistering in immersion tanks.',
          'Always re-check ambient dew point every 4 hours or whenever weather shifts.'
        ],
        experimentId: 'exp-coating-dewpoint-lab',
        experimentFocus: 'dewpoint'
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: قياس سماكة الفيلم الرطب والجاف WFT/DFT',
        chapterTitleEn: 'Chapter 3: Wet & Dry Film Thickness Governance',
        pageTitleAr: 'معادلة تحويل WFT إلى DFT وبروتوكول الفحص الإحصائي SSPC-PA 2',
        pageTitleEn: 'Volume Solids WFT-to-DFT Math & SSPC-PA 2 Gauge Protocol',
        learningObjectivesAr: [
          'تحويل سماكة الفيلم الرطب إلى الجاف (DFT = WFT × %Volume Solids) بدقة حسابية.',
          'تطبيق بروتوكول أخذ القراءات والموافقة الإحصائية وفق SSPC-PA 2 / ISO 19840.',
          'تفسير مخاطر زيادة أو نقص سماكة الفيلم الجاف على الالتصاق والتشقق والعمر التشغيلي.'
        ],
        learningObjectivesEn: [
          'Calculate Wet-to-Dry Film Thickness conversions accurately using percent volume solids.',
          'Apply spot/area measurement sampling rules per SSPC-PA 2 / ISO 19840.',
          'Explain failure risks caused by under-film corrosion or over-thickness solvent entrapment.'
        ],
        contentAr: `تحقيق السماكة التصميمية الجافة (Dry Film Thickness - DFT) يبدأ أثناء الرش مباشرة عبر مشط الفيلم الرطب (Wet Film Comb) ثم يُعتمد نهائياً بجهاز القياس المغناطيسي أو الدوامي المعاير بعد الجفاف:
1. معادلة الرش الأساسية: WFT = DFT / (% Volume Solids)، وعند إضافة مخفف (Thinner) بنسبة R تزداد نسبة التخفيف بالمقام إلى (VS / (1 + R)) مما يتطلب طبقة رطبة أثخن للوصول لنفس DFT.
2. معيار SSPC-PA 2: داخل كل 10 أمتار مربعة تُؤخذ 5 قياسات موضعية (Spots)، وكل Spot يتكون من متوسط 3 قراءات مجهرية. القاعدة القياسية (80/20 أو وفق مستويات التقييد المحددة) تسمح بانحراف محكوم للبقعة الواحدة (عادة >= 80% من الحد الأدنى المسموح وأقصى 120% عند المستوى القياسي) مع اشتراط بقاء المتوسط العام في النطاق التصميمي.`,
        contentEn: `Specifiers control Wet Film Thickness (WFT) in real time during spraying so cured Dry Film Thickness (DFT) meets engineering barrier lifetime:
1. Governing relation: WFT = Target DFT / Volume Solids Fraction. With thinner dilution ratio R, effective volume solids becomes VS / (1 + R).
2. SSPC-PA 2 Protocol: Measure 5 spots per 10 m² (~100 ft²), each spot averaging 3 gauge readings. Spot averages typically must not fall below 80% of specified minimum (or level-specific limit) while the overall area mean remains above specified minimum.`,
        keyPointsAr: [
          'يجب معايرة جهاز قياس DFT على نفس خشونة الفولاذ أو استخدام عامل تصحيح BMR.',
          'الطلاء الرقيق يسبب فشل الحاجز، والطلاء المفرط السمك قد يتشقق بالانكماش (Mud Cracking).'
        ],
        keyPointsEn: [
          'Zero Type 2 electronic gauges on smooth steel shims over representative blasted profiles (BMR correction).',
          'Excessive zinc-silicate DFT causes mud-cracking; insufficient epoxy DFT causes pinpoint rusting.'
        ],
        formula: {
          latex: 'WFT = \\frac{DFT}{VS\\% / 100}',
          descriptionAr: 'العلاقة بين سماكة الفيلم الرطب المطلوبة WFT والسمك الجاف ونسبة المواد الصلبة بالحجم VS',
          descriptionEn: 'Wet Film Thickness required for target DFT given coating Volume Solids (%)'
        }
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: اختبارات الالتصاق الميكانيكية (Adhesion)',
        chapterTitleEn: 'Chapter 4: Mechanical Adhesion Verification',
        pageTitleAr: 'اختبار الشد العمودي Pull-Off (ASTM D4541) واختبار التقاطع Cross-Cut',
        pageTitleEn: 'Pull-Off Adhesion (ASTM D4541) & Cross-Hatch Tape Testing',
        learningObjectivesAr: [
          'تنفيذ اختبارات الالتصاق الميكانيكية (Pull-Off ASTM D4541 وCross-Hatch ASTM D3359).',
          'تفسير نمط الفشل (تماسكي Cohesive أم التصاقي Adhesive) لتحديد سبب ضعف الطلاء بدقة.',
          'تقييم ما إذا كانت نتيجة الاختبار تحقق متطلبات المواصفة وتحديد نقطة الإصلاح المطلوبة.'
        ],
        learningObjectivesEn: [
          'Perform pull-off (ASTM D4541) and cross-hatch tape adhesion tests properly.',
          'Diagnose cohesive, adhesive, and substrate failure modes to identify root causes.',
          'Compare measured adhesion strength against specification thresholds and repair criteria.'
        ],
        contentAr: `تضمن اختبارات الالتصاق عدم انفصال طبقات الطلاء عن السطح الفولاذي أو عن بعضها البعض تحت الإجهادات الحرارية والميكانيكية:
1. اختبار الشد الهيدروليكي/الهوائي Pull-Off (ASTM D4541): يُلصق قرص ألومنيوم (Dolly) على الطلاء المتصلب، ثم يُجرح محيطه حتى الركيزة أحياناً ويُسحب عمودياً حتى الانهيار لتوثيق قيمة الضغط (MPa أو psi) ونمط الكسر.
2. تحليل أنماط الفشل: الفشل التماسكي داخل الطبقة (Cohesive failure in coat) مرغوب عند الضغوط العالية ويثبت جودة الالتصاق البيني؛ أما الفشل اللاصق عند الفولاذ (Adhesive A/B) بقوة منخفضة فيكشف قصور التحضير السطحي.
3. للطبقات الرقيقة (< 250 ميكرون) يُستخدم اختبار الشبكة المتقاطعة ASTM D3359 / ISO 2409 وتُقيَّم نسبة التقشر على مقياس 0B إلى 5B.`,
        contentEn: `Mechanical adhesion verification quantifies interlayer and substrate bond integrity after full cure:
1. Pull-Off Adhesion (ASTM D4541 / ISO 4624): An aluminum dolly is bonded to the coating surface and pulled axially at a controlled rate until fracture.
2. Inspectors must report both failure stress (MPa/psi) AND failure mode: Cohesive failure within a coat indicates sound interfacial adhesion, whereas Adhesive failure at substrate-to-primer (A/B) flags blast/contamination defects.
3. For thin films (< 250 µm), ASTM D3359 cross-cut tape adhesion grades flaking from 5B (0% detached) down to 0B (>65% flaked).`,
        keyPointsAr: [
          'تجريح محيط القرص (Scoring) يجب أن يلتزم بتحديد العقد لتجنب انتقال القص الجانبي.',
          'الفشل في الصمغ (Glue failure) فوق الحد التصميمي يعني أن الالتصاق الفعلي أعلى من الرقم المسجل.'
        ],
        keyPointsEn: [
          'Always record percentage of adhesive vs. cohesive vs. glue failure for valid QA disposition.',
          'Glue failure above the minimum specified MPa threshold is acceptable because coating bond exceeds recorded value.'
        ]
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: الكشف الكهربائي عن المسام والفجوات (Holiday Testing)',
        chapterTitleEn: 'Chapter 5: Continuity & Holiday Detection (NACE SP0188)',
        pageTitleAr: 'فحص الإسفنجة المبللة منخفض الجهد والجهد العالي النبضي للبطانات السميكة',
        pageTitleEn: 'Low-Voltage Wet-Sponge vs. High-Voltage Spark Testing',
        learningObjectivesAr: [
          'التمييز بين اختبار الإسفنجة الرطبة منخفض الجهد (للطلاءات الرقيقة) واختبار الشرارة عالي الجهد وفق NACE SP0188.',
          'حساب الجهد الآمن لتفادي إتلاف الطلاء السليم وضمان كشف الثقوب الدقيقة (Pinholes/Holidays).',
          'تطبيق احتياطات السلامة الكهربائية والتأريض الصحيح أثناء فحص العزل الكهربائي.'
        ],
        learningObjectivesEn: [
          'Select low-voltage wet-sponge vs. high-voltage spark testing per NACE SP0188.',
          'Set test voltage safely to detect pinholes without causing dielectric breakdown of sound film.',
          'Follow grounding and electrical-safety controls during holiday detection.'
        ],
        contentAr: `في الخزانات المغمورة وخطوط الأنابيب المدفونة، يؤدي ثقب مجهري واحد غير مرئي (Pinhole / Holiday) إلى تآكل سريع مركز، ولذلك يُلزم الكود NACE SP0188 بالكشف الكهربائي الكامل:
1. كاشف الإسفنجة الرطبة منخفض الجهد (Low-Voltage Wet Sponge): يعمل بجهد مستمر بين 5V و 90V (غالباً 67.5V) مع إضافة عامل ترطيب (Wetting Agent)؛ يقتصر على الطلاءات غير الموصلة ذات DFT <= 500 ميكرون (20 mil).
2. كاشف الجهد العالي (High-Voltage Spark Detector): يُستخدم للبطانات السميكة فوق 500 ميكرون مع ضبط الجهد بدقة وفق معادلة NACE حسب السماكة (مثلاً 250V × جذر السماكة بالميل أو الجدول المعتمد) حتى لا تحترق الطبقة السليمة بالانهيار العازلي.`,
        contentEn: `Immersion linings and buried pipeline coatings require 100% continuity testing per NACE SP0188 / ISO 29601 to detect microscopic pinholes before service:
1. Low-Voltage Wet-Sponge Detectors (5–90 V DC, commonly 67.5 V with non-sudsing wetting agent) apply safely to non-conductive thin films up to 500 µm (20 mils) without damaging film dielectric strength.
2. High-Voltage Holiday Detectors (continuous or pulsed DC spark testers) inspect thick linings > 500 µm. Voltage must be calibrated precisely to film thickness tables to detect voids without burning sound coating.`,
        keyPointsAr: [
          'يُحظر استخدام كاشف الجهد العالي على الطلاءات الغنية بالزنك الموصلة كهربائياً لأنها تسبب إشارات خاطئة.',
          'يجب تأريض الكاشف مباشرة على الفولاذ المكشوف للمعدة والتحقق من سلامة التأريض قبل كل مسح.'
        ],
        keyPointsEn: [
          'Verify bare-steel ground return continuity at the farthest weld seam before starting holiday sweeping.',
          'Conductive zinc-rich primers will continuously trigger holiday alarms; test over non-conductive topcoats only.'
        ],
        experimentId: 'exp-coating-dewpoint-lab',
        experimentFocus: 'holiday'
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: خطط الفحص والاختبار ITP وتوثيق المواد MTR',
        chapterTitleEn: 'Chapter 6: QA/QC Inspection & Test Plans & Material Traceability',
        pageTitleAr: 'نقاط التوقف والشهود (Hold/Witness Points) وشهادات EN 10204 3.1 و 3.2',
        pageTitleEn: 'ITP Hold vs. Witness Governance & EN 10204 3.1 / 3.2 MTR Verification',
        learningObjectivesAr: [
          'إدارة خطط الفحص والاختبار (ITP) والتمييز بين نقاط التوقف (Hold) والمشاهدة (Witness) والمراجعة (Review).',
          'مراجعة شهادات المواد (EN 10204 3.1 / 3.2 MTRs) والتحقق من تتبع رقم الصبّة (Heat Number).',
          'ربط كل نشاط جودة بالسجل المرجعي لضمان جاهزية ملف التسليم النهائي (Dossier).'
        ],
        learningObjectivesEn: [
          'Manage Inspection & Test Plans (ITPs) distinguishing Hold, Witness, and Review points.',
          'Verify material traceability and chemical/mechanical compliance on EN 10204 3.1/3.2 MTRs.',
          'Link quality records cleanly to compile complete turnover inspection dossiers.'
        ],
        contentAr: `يمثل نظام الجودة في المشاريع الإنشائية والبتروكيماوية الدرع التنظيمي الذي يضمن تنفيذ كافة مواصفات الهندسة عبر خطة الفحص والاختبار (Inspection & Test Plan - ITP):
1. نقطة التوقف الإلزامية (Hold Point - H): مرحلة حرجة يُحظر تماماً متابعة التصنيع أو إغلاق اللحام/العزل بعدها دون حضور وموافقة وتوقيع مفتش الجهة المحددة كتابةً.
2. نقطة الشهود (Witness Point - W): يُخطر العميل مسبقاً بموعد الفحص (مثلاً قبل 48 ساعة)، ويجوز متابعة العمل إذا لم يحضر الممثل بعد الإخطار الرسمي الموثق.
3. التحقق من شهادات الخامات EN 10204 (MTR): شهادة 3.1 يصدرها المصنع وتصادق عليها إدارة جودة مستقلة عن خط الإنتاج، بينما شهادة 3.2 تتطلب مصادقة ومراجعة طرف ثالث مستقل (Third-Party Inspector) مع مطابقة أرقام الصب (Heat Numbers).`,
        contentEn: `An Inspection & Test Plan (ITP) translates design codes and project specifications into sequential verifiable quality gates:
1. Hold Point (H): Work MUST stop and cannot proceed past the gate until the designated party (Contractor QA, Client, or Third-Party) witnesses, inspects, and signs off in writing.
2. Witness Point (W): Formal advance notice is issued per contract timeline; if the client waives attendance or does not arrive after documented notification, work may proceed.
3. EN 10204 Material Test Certificates: Type 3.1 requires verification by the manufacturer’s independent QA department separate from production; Type 3.2 mandates joint validation by both manufacturer’s QA and the purchaser's authorized inspector or independent third party, fully traceable by Heat Number.`,
        keyPointsAr: [
          'تغيير نوع المعاينة M / R / W / H يحتاج موافقة هندسية رسمية وليس قراراً فردياً في الموقع.',
          'مضاهاة رقم الصب (Heat Number Transfer) تحافظ على تتبع الخامة بعد القص والتشكيل.'
        ],
        keyPointsEn: [
          'Always verify Heat Number hard-stamping transfer before cutting plate or pipe spools.',
          'EN 10204 2.2 reflects non-specific batch averages, whereas 3.1/3.2 provide specific heat-traceable mechanical and chemical results.'
        ],
        experimentId: 'exp-qaqc-itp-lab',
        experimentFocus: 'itp_gates'
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: جودة المختبرات ISO/IEC 17025 واحتمالية الكشف POD',
        chapterTitleEn: 'Chapter 7: ISO/IEC 17025 Metrology & Probability of Detection',
        pageTitleAr: 'الإسناد القياسي، حساب الارتياب (Uncertainty)، ومنحنيات POD الهندسية',
        pageTitleEn: 'Traceability, Measurement Uncertainty & 90/95 POD Reliability Curves',
        learningObjectivesAr: [
          'شرح متطلبات جودة مختبرات المعايرة والفحص وفق ISO/IEC 17025 وقابلية التتبع (Traceability).',
          'تفسير عدم اليقين في القياس (Measurement Uncertainty) ومفهوم منحنيات احتمال الكشف (POD 90/95).',
          'ربط دقة المعايرة بموثوقية قرارات القبول والرفض داخل مشاريع الجودة.'
        ],
        learningObjectivesEn: [
          'Outline ISO/IEC 17025 laboratory competence, calibration traceability, and audit controls.',
          'Interpret measurement uncertainty and 90/95 Probability of Detection (POD) concepts.',
          'Connect metrological rigor directly to defensible QA/QC acceptance decisions.'
        ],
        contentAr: `لا تصبح القراءة المخبرية أو الميدانية موثوقة دولياً إلا عبر إطار ISO/IEC 17025 لإدارة كفاءة مختبرات الفحص والمعايرة:
1. سلسلة الإسناد القياسي (Metrological Traceability): سلسلة متصلة من المعايرات تربط كل جهاز ميداني بمعايير وطنية ودولية (SI Units) مع حساب ميزانية الارتياب الكلي (Combined & Expanded Uncertainty عند معامل تغطية k=2 لثقة 95%).
2. موثوقية الفحص غير الإتلافي عبر منحنيات احتمالية الكشف (POD Curves): تحدد أصغر حجم عيب (a_90/95) يمكن كشفه باحتمالية 90% وبمستوى ثقة إحصائية 95%؛ وهو مدخل جوهري في تصاميم تحمل الضرر (Damage Tolerance) وبرامج RBI.`,
        contentEn: `ISO/IEC 17025 ensures global technical validity and impartial traceability of testing and calibration laboratories:
1. Metrological Traceability requires an unbroken chain of documented calibrations linking field instruments back to national/international SI realizations, accompanied by a quantified Expanded Uncertainty budget (typically coverage factor k = 2 for ~95% confidence).
2. Probability of Detection (POD) analysis quantifies NDE reliability statistically across flaw size; the benchmark metric a_90/95 defines the minimum flaw size detectable with 90% probability at 95% statistical confidence.`,
        keyPointsAr: [
          'تمييز حاسم في ISO 17025: التحقق (Verification) يثبت مطابقة الجهاز قبل العمل، بينما المعايرة (Calibration) تحدد الانحراف والارتياب مقارنة بمرجع مسند.',
          'مختبرات الفحص الميداني قد تخضع لـ ISO/IEC 17020 كهيئات تفتيش مستقلة (Type A/B/C).'
        ],
        keyPointsEn: [
          'Distinguish Calibration (quantifying bias and uncertainty against SI reference) from Field Verification (daily performance check before testing).',
          'a_90/95 is the foundational NDE input metric used in probabilistic fracture mechanics and ASME/API RBI life extension.'
        ],
        formula: {
          latex: 'U = k \\cdot \\sqrt{\\sum u_i^2}',
          descriptionAr: 'حساب الارتياب الموسع Expanded Uncertainty بضرب الجذر التربيعي لمجموع تباين المصادر في معامل التغطية k',
          descriptionEn: 'Expanded measurement uncertainty U = k * u_combined across independent error sources'
        },
        experimentId: 'exp-measurement-uncertainty',
        experimentFocus: 'accuracy_repeatability'
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: تقارير عدم المطابقة، السلامة بالحبال، والتقييم النهائي',
        chapterTitleEn: 'Chapter 8: NCR/CAPA, Rope Access Safety & Review Exam',
        pageTitleAr: 'معالجة عدم المطابقة NCR/CAPA، قواعد IRATA، ومقارنة ISO 9712 مع SNT-TC-1A',
        pageTitleEn: 'NCR Root-Cause CAPA, IRATA Rope Access, ISO 9712 & Final Check',
        learningObjectivesAr: [
          'تطبيق دورة إغلاق عدم المطابقة (NCR/CAPA) وإجراءات السلامة الأساسية للعمل بالحبال (IRATA).',
          'مراجعة المفاهيم الشاملة لتقنيات الطلاء، الجودة، القياس، والتوثيق عبر أسئلة التقييم النهائي.',
          'تحديد نقاط المراجعة المطلوبة قبل التطبيق الميداني أو اختبارات التأهيل المهني.'
        ],
        learningObjectivesEn: [
          'Execute NCR/CAPA closure workflows and foundational rope-access safety (IRATA) controls.',
          'Review integrated coating, QA/QC, metrology, and ISO 9712 concepts via the final assessment.',
          'Identify readiness gaps requiring focused review before field assignment or exams.'
        ],
        contentAr: `تكتمل منظومة المهندس المحترف بإدارة الحيود عن المواصفات وإجراءات السلامة والتأهيل:
1. تقرير عدم المطابقة (NCR) والإجراء التصحيحي والوقائي (CAPA): توثيق الحيود الهندسي، تحديد الإجراء الفوري (Repair / Rework / Use-As-Is بموافقة التصميم / Reject)، ثم تحليل السبب الجذري (5-Whys / Fishbone) لمنع التكرار.
2. الوصول بالحبال (IRATA): يتطلب خطَي حبال مستقلين (Main Working Line + Backup Safety Line)، فحص معدات الوقاية الشخصية PPE يومياً، وخطة إنقاذ موثقة قبل البدء بالعمل.
3. تأهيل الأفراد ومثال حسابي على الطلاء:
   - لسمك طلاء جاف مستهدف DFT = 250 µm بنسبة مواد صلبة VS = 65%، تكون سماكة الفيلم الرطب المطلوبة WFT = 250 / 0.65 ≈ 385 µm؛ ويجب أن تتجاوز حرارة الركيزة نقطة الندى بـ >= 3°C مع درجة سفع Sa 2.5 وتأكيد ITP Hold Point قبل الرش.`,
        contentEn: `Quality closure and safe field access complete the engineering inspection lifecycle:
1. Non-Conformance Report (NCR) and Corrective/Preventive Action (CAPA) distinguish immediate disposition (Rework, Repair, Reject, Use-As-Is with design engineering sign-off) from systemic Root-Cause elimination.
2. Rope Access NDT (IRATA): Demands dual independent anchor and rope systems (working line + backup safety line), pre-use harness/hardware logs, and a practiced rescue plan on site.
3. Qualification & Worked Coating Math: ISO 9712 uses independent central certification whereas SNT-TC-1A relies on employer-based Written Practice. For target DFT = 250 µm at 65% volume solids, required WFT = 250 / 0.65 = 385 µm after verifying >= 3°C dew-point margin and Sa 2.5 hold point.`,
        keyPointsAr: [
          'لا تستخدم كاشف الجهد العالي NACE SP0188 فوق طلاءات الزنك الموصلة، واضبط الجهد على سماكة الطلاء العازل.',
          'نقطة التوقف H توقف العمل تماماً حتى التوقيع المكتوب، بينما نقطة الشهود W تتيح المتابعة بعد الإخطار الرسمي.'
        ],
        keyPointsEn: [
          'Verify substrate dew-point margin (>= 3 deg C) and SSPC-PA 2 5-spot gauge averages before closing coating hold points.',
          'Hold Points (H) strictly halt work pending written sign-off; Witness Points (W) require prior documented notification.'
        ],
        experimentId: 'exp-safety-qualification-lab',
        experimentFocus: 'qual',
        quizQuestion: {
          questionAr: 'في نظام الجودة ITP ووفق مواصفة SSPC-PA 2 للطلاء، أي شرط من الشروط التالية يمثل نقطة توقف إلزامية (Hold Point) ومطلباً بيئياً أساسياً قبل تطبيق الطلاء؟',
          questionEn: 'In QA/QC coating inspection under ITP governance and ISO 8501-1 / SSPC-PA 2, which condition represents an essential pre-application hold verification?',
          optionsAr: [
            'تجاوز حرارة الفولاذ لدرجة نقطة الندى بـ 3°C على الأقل والتحقق من نظافة السفع Sa 2.5 قبل الرش',
            'تطبيق الطبقة النهائية مباشرة فوق الصدأ السطحي لتسريع الجدول الزمني',
            'استخدام كاشف الجهد العالي على طلاء أساس غني بالزنك بسمك 65 ميكرون',
            'الاعتماد على شهادة EN 10204 2.2 كبديل كامل عن السجل الهندسي 3.1 في أوعية الضغط الحرجة'
          ],
          optionsEn: [
            'Verifying steel temperature is at least 3°C above dew point and blast grade meets Sa 2.5 before priming',
            'Spraying topcoat directly over mill scale to accelerate construction schedule',
            'Running a high-voltage spark tester directly on a 65 µm conductive zinc primer',
            'Substituting an EN 10204 2.2 certificate in place of a 3.1/3.2 MTR for critical pressure boundaries'
          ],
          correctIndex: 0,
          explanationAr: 'نقطة التوقف قبل التبطين تتطلب تأكيد هامش نقطة الندى (≥ 3°C فوق Dew Point) وتحقيق درجة النظافة وخشونة السطح المطلوبة لمنع تقشر الطلاء لاحقاً.',
          explanationEn: 'Pre-priming Hold Points require verifying the >= 3°C steel-to-dew-point margin and ISO 8501-1 blast cleanliness/anchor profile prior to coating application.'
        }
      }
    ]
  };

export default textbook;
