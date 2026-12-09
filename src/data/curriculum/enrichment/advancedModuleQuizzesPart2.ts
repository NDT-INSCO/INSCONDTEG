import type { LessonQuizQuestion, BilingualQuizText } from '../../curriculumLessonQuizzes';

const bt = (ar: string, en: string): BilingualQuizText => ({ ar, en });

export const ADVANCED_MODULE_QUIZZES_PART2: Record<string, LessonQuizQuestion[]> = {
  mod_api_2_vessels_tanks: [
    {
      id: 'q_api2vt_1',
      codeReference: 'API 510 Cl. 7.4 (Away-From-Weld E = 1.0)',
      question: bt(
        'متى يسمح كود API 510 بإعادة حساب السماكة الدنيا t_min باستخدام كفاءة وصلة E = 1.0 بدلاً من E = 0.85 على صفيحة وعاء ضغط فُحصت بـ Spot RT؟',
        'Under API 510 Section 7.4, when can corroded shell thickness away from welds on a Spot-RT vessel (stamped E = 0.85) be evaluated using E = 1.0?'
      ),
      options: [
        bt('عندما تقع منطقة التآكل بعيداً عن أي لحام طولي أو محيطي بمسافة أكبر من 25 مم (1 بوصة) أو ضعف السماكة الاسمية أيهما أكبر', 'When the corroded area sits at least max(1 in. / 25 mm, 2t) away from any longitudinal or circumferential weld seam'),
        bt('فقط عندما يكون التآكل واقعاً فوق خط اللحام الطولي مباشرة', 'Only when corrosion sits directly along the longitudinal seam'),
        bt('في أي موضع بمجرد انتهاء ضمان المصنع بعد سنة واحدة', 'Anywhere on the shell once the 1-year vendor warranty expires'),
        bt('يُحظر دائماً استخدام E = 1.0 في API 510', 'API 510 never permits using E = 1.0 on existing vessels'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الخصم 0.85 يختص باحتمالية وجود عيب في معدن اللحام نفسه؛ أما الصفيحة السليمة المدرفلة البعيدة عن اللحامات فتحمل كفاءة 1.0 كاملة ما يوفر ~15% من هامش الجدار.',
        'Joint efficiency discounts weld integrity, not wrought parent plate; API 510 allows E = 1.0 outside the weld-influence margin.'
      ),
    },
    {
      id: 'q_api2vt_2',
      codeReference: 'API 653 Cl. 12.3 (Major Repair Hydrotest)',
      question: bt(
        'أي من إصلاحات الخزانات البترولية التالية يُصنّف كـ "إصلاح جوهري Major Repair" يفرض اختبار هيدروستاتيك كاملاً في API 653 ما لم تصدر موافقة استثناء هندسي وفق 12.3.2؟',
        'Under API 653 Section 3 & Section 12.3, which tank repair classifies as a "Major Repair" mandating a full hydrotest unless strictly exempted per 12.3.2?'
      ),
      options: [
        bt('استبدال صفيحة أو رقعة في جدار الكورس الأول أو لحام تلاقي الجدار بالقاع يتجاوز الحدود الطولية المعفاة في 12.3.2', 'Installing a shell insert plate or cutting/re-welding the shell-to-bottom joint beyond Cl. 12.3.2 minor repair thresholds'),
        bt('إعادة طلاء سقف الخزان من الخارج', 'Repainting the exterior fixed cone roof'),
        bt('تغيير مسامير فتحة التفتيش في السقف العلوي (Roof Manway Gasket)', 'Replacing bolts and gasket on a roof manway cover'),
        bt('تنظيف الرواسب في أرضية الخزان بالماء المضغوط', 'High-pressure water washing sludge off the tank floor'),
      ],
      correctIndex: 0,
      explanation: bt(
        'إصلاحات لحامات الجدار السفلي والتقاء الجدار بالقاع تتعرض لأعلى إجهاد طوقي هيدروستاتيكي وخطر كسر هش؛ لا يسقط اختبار المياه إلا بشروط صارمة موثقة من مهندس خزانات.',
        'Lower-course shell and shell-to-bottom repairs alter primary pressure boundary stress paths, requiring full hydrostatic proof or rigid 12.3.2 exemption.'
      ),
    },
    {
      id: 'q_api2vt_3',
      codeReference: 'API 653 Annex B (Edge Settlement)',
      question: bt(
        'لماذا يشترط كود API 653 Annex B تقييم الهبوط التفاضلي لجدار الخزان بمطابقة منحنى جيب التمام (Cosine Curve Fit) وتحديد الانحراف خارج المستوى (Out-of-Plane)?',
        'Under API 653 Annex B, why is tank perimeter settlement checked via Cosine Curve fitting for Out-of-Plane distortion?'
      ),
      options: [
        bt('لأن الهبوط المستوي المائل ككتلة واحدة يولد إجهادات محدودة، بينما الهبوط الموجي غير المنتظم خارج المستوى يشوه استدارة الجدار ويعطل عمل السقف العائم ويفشل لحام القاع', 'Uniform planar tilt induces minimal shell stress, whereas harmonic Out-of-Plane edge/perimeter buckling ovals the shell, jams floating roofs, and tears the shell-to-bottom weld'),
        bt('لحساب كثافة النفط الخام المخزن بالبرميل', 'To compute stored crude oil API gravity'),
        bt('لمعرفة سرعة الرياح القصوى على السطح', 'To calculate peak wind gusts on site'),
        bt('للتأكد من استواء صمامات الأمان فقط', 'Solely to level top pressure/vacuum vents'),
      ],
      correctIndex: 0,
      explanation: bt(
        'يميز تحليل فورييه / جيب التمام بين الهبوط المنتظم (Tilt + Uniform) الذي يتحمله الخزان والهبوط المتعرج الموضعي الذي يولّد عزم ثني خطيراً على الجدار.',
        'Fitting a rigid-body cosine plane isolates dangerous differential out-of-plane shell distortion from harmless uniform settlement or planar tilt.'
      ),
    },
  ],

  mod_api_2_ffs: [
    {
      id: 'q_api2ffs_1',
      codeReference: 'API 579-1 / ASME FFS-1 Part 5 (RSF)',
      question: bt(
        'في تقييم الصلاحية للخدمة المستوى الأول API 579 Part 5 لتآكل موضعي (LTA)، ماذا يحدث إذا كانت قيمة معامل القوة المتبقية المحسوب RSF = 0.81 أقل من RSF_a = 0.90 لوعاء ضغطه 3.0 MPa؟',
        'In an API 579 Part 5 Level 1 local thin area check on a vessel with MAWP = 3.0 MPa, if computed RSF = 0.81 (< RSF_a = 0.90), what reduced MAWP_r is safe at Level 1?'
      ),
      options: [
        bt('تخفيض الضغط الآمن إلى MAWP_r = 3.0 × (0.81 / 0.90) = 2.70 MPa (أو الترقية إلى Level 2/3 لإزالة تحفظ المستوى الأول)', 'Derate MAWP_r = 3.0 × (0.81 / 0.90) = 2.70 MPa (or advance to Level 2/3 assessment to reduce Level 1 conservatism)'),
        bt('رفع الضغط إلى 3.33 MPa لتقوية المعدن بالشد', 'Increase pressure to 3.33 MPa for work-hardening'),
        bt('تشغيل الوعاء عند 3.0 MPa بدون تعديل تحت المستوى الأول', 'Continue operating at 3.0 MPa claiming Level 1 passed'),
        bt('ضرب الضغط في 0.50 فقط دائماً', 'Cut operating pressure strictly by 50% regardless of RSF'),
      ],
      correctIndex: 0,
      explanation: bt(
        'صيغة تخفيض MAWP في API 579 هي: MAWP_r = MAWP × (RSF / RSF_a) مع RSF_a القياسي = 0.90 لمعدات المصافي.',
        'API 579 defines safe Level 1 derating cleanly as MAWP_r = MAWP × (RSF / RSF_a) when RSF falls below the 0.90 allowable cap.'
      ),
    },
    {
      id: 'q_api2ffs_2',
      codeReference: 'ASME PCC-2 Article 206 (Repair Sleeves)',
      question: bt(
        'ما الفرق الفاصل بين طوق الإصلاح المعدني الملحوم من النوع Type A والنوع Type B طبقاً لمعيار ASME PCC-2 Article 206؟',
        'Per ASME PCC-2 Article 206, what fundamentally distinguishes a Type-A full-encirclement sleeve from a Type-B sleeve?'
      ),
      options: [
        bt('النوع Type A يُلحم طولياً فقط ولا يحتوي على لحامات محيطية مع الأنبوب لذا يُمنع لاحتواء التسربات؛ أما Type B فيُلحم محيطياً وطولياً ليصبح حاجز ضغط محكماً يحتجز التسربات والثقوب', 'Type A has longitudinal sleeve seams ONLY without circumferential pipe welds and CANNOT contain leaks; Type B has full circumferential fillet/groove pressure-seal welds capable of containing leaks'),
        bt('النوع Type A مصنوع من البلاستيك المقوى بالكربون و Type B من الخشب', 'Type A is fiberglass and Type B is timber'),
        bt('النوع Type A يُستخدم للشقوق النافذة والنوع B للتآكل السطحي غير النافذ', 'Type A is for leaking cracks and Type B is for surface paint scratches'),
        bt('كلاهما يعتمد على البراغي فقط دون أي لحام', 'Both rely strictly on bolted gaskets with zero welding'),
      ],
      correctIndex: 0,
      explanation: bt(
        'في وجود ثقب نافذ أو تآكل داخلي نشط يُحتمل اختراقه للجدار، يُمنع Type A تماماً لأنه سيُسرّب من طرفيه المفتوحين، ويُفرض Type B الملحوم بإحكام.',
        'Because Type A sleeves remain open at both ends, any active internal corrosion perforation will leak live process fluid unless a pressure-containing Type B sleeve is used.'
      ),
    },
    {
      id: 'q_api2ffs_3',
      codeReference: 'API 579 Part 5 Exclusions',
      question: bt(
        'أي حالة مما يلي تُخرج العيب تلقائياً من تقييم الفقد المعدني البسيط API 579 Part 5 وتُلزم بنقله إلى Part 9؟',
        'Which finding disqualifies a region from simple Part 5 Local Thin Area (LTA) metal-loss evaluation and mandates Part 9 assessment?'
      ),
      options: [
        bt('وجود شقوق أو تشققات حادة (Crack-Like Flaws / HIC Steps / SOHIC) مقترنة بمنطقة التآكل أو متاخمة للحام', 'Presence of planar crack-like flaws (fatigue, SCC, SOHIC) inside or intersecting the corroded metal-loss pocket'),
        bt('أن تكون منطقة التآكل ناتجة عن تآكل عام أملس خارج اللحامات', 'Smooth uniform exterior oxidation far from weldments'),
        bt('أن يتراوح طول منطقة التآكل بين 50 و 100 مم', 'Corroded zone measuring 50–100 mm across'),
        bt('إزالة العزل قبل إجراء مسح سماكة الشبكة CTP', 'Stripping insulation prior to grid UT mapping'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الجزء 5 لا يحسب معاملات تركيز شدة الإجهاد K_I؛ أي شقّ حاد أو SOHIC يستوجب ميكانيكا الكسر في الجزء 9 (Crack-Like Flaws).',
        'Part 5 smooth-contour equations cannot model sharp crack-tip stress intensities; crack-like discontinuities must transfer to Part 9.'
      ),
    },
  ],

  mod_api_3_rbi_iow: [
    {
      id: 'q_api3rbi_1',
      codeReference: 'API RP 581 (Damage Factor & Inspection Effectiveness)',
      question: bt(
        'في منهجية API RP 581 الكمية، كيف يُعدّل إجراء فحص عالي الفعالية (Effectiveness Tier A) احتمالية الفشل PoF مقارنة بفحص عشوائي ضعيف (Tier D)؟',
        'In quantitative API RP 581 modeling, how does performing a Highly Effective (Tier A) inspection alter calculated Probability of Failure?'
      ),
      options: [
        bt('يرفع مستوى الثقة البايزية في حالة التدهور الحقيقية فيخفض عامل التلف D_f المقدر، مما يخفض PoF ويمدد الفترة التشغيلية الآمنة دون المساس بالسلامة', 'Bayesian confidence updating reduces the active Damage Factor D_f substantially, lowering PoF and optimizing safe run intervals without compromising mechanical integrity'),
        bt('يزيد قيمة عواقب الانفجار CoF بمقدار الضعف', 'It doubles flammable Consequence of Failure area (CoF)'),
        bt('يلغي وجود المائع الهيدروكربوني داخل المعدة', 'It eliminates hydrocarbon toxicity permanently'),
        bt('يحذف التآكل الكيميائي من المصنع تلقائياً دون إصلاح', 'It physically repairs pitting inside the vessel via telemetry'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تمنح جداول API 581 وزناً بايزياً ضخماً لفحص الفئة A (مثلاً مسح 100% PAUT/TOFD موجه لآلية التلف)، مقارنة بفحص عشوائي لا يزيل عدم اليقين.',
        'High-effectiveness targeted NDE collapses uncertainty in true degradation rates, earning much lower Damage Factors under API 581 Bayesian updating.'
      ),
    },
    {
      id: 'q_api3rbi_2',
      codeReference: 'API RP 584 (Integrity Operating Windows)',
      question: bt(
        'بماذا يتميز تجاوز نافذة التشغيل الحرجة "Critical IOW" عن تجاوز النافذة المعيارية "Standard IOW" في إدارة سلامة المصافي API 584؟',
        'Under API RP 584, what distinguishes a "Critical IOW" exceedance from a "Standard IOW" excursion?'
      ),
      options: [
        bt('اختراق Critical IOW يعني بدء آلية تلف سريعة قد تفشل المعدة خلال أيام/ساعات ويستوجب تدخلاً فورياً للعودة للآمان أو إيقاف الوحدة؛ أما Standard IOW فيضع حداً زمنياً تراكمياً قبل تسارع التآكل', 'Exceeding a Critical IOW threatens rapid, catastrophic degradation requiring immediate operational intervention or unit shutdown, whereas Standard IOW sets time-bounded correction before cumulative corrosion accelerates'),
        bt('Critical IOW يخص إضاءة المكاتب و Standard يخص الأفران', 'Critical IOW covers office lighting while Standard tracks heaters'),
        bt('لا حاجة لإبلاغ مهندس التفتيش عند اختراق Critical IOW', 'Inspection engineering does not monitor Critical IOWs'),
        bt('كلاهما اختياري يمكن تجاهله لمدة 10 سنوات', 'Both are optional guidelines ignored across turnaround cycles'),
      ],
      correctIndex: 0,
      explanation: bt(
        'أمثلة Critical IOW: حقن مياه الغسيل في REAC ضد NH4HS أو تجاوز نقطة الندى الحامضية أو حد نقطة الوميض/الهيدروجين HTHA؛ اختراقها يستدعي تحركاً فورياً.',
        'Critical IOWs guard immediate safety barriers (such as HCl acid dew-point or REAC NH4HS wash water) where delayed action causes rapid perforation or rupture.'
      ),
    },
    {
      id: 'q_api3rbi_3',
      codeReference: 'API RP 580 Cl. 14 (Evergreening)',
      question: bt(
        'متى يجب إجراء مراجعة وتحديث إلزامي (Evergreening / Re-assessment) لنموذج المخاطر RBI قبل حلول موعد التفتيش الدوري؟',
        'Under API RP 580, when must an RBI assessment be updated ("Evergreened") before the scheduled inspection date?'
      ),
      options: [
        bt('عند حدوث تغييرات في لقيم النفط الخام أو كيمياء العمليات، اختراق نوافذ IOW، تعديل MOC، أو اكتشاف آلية تلف جديدة غير متوقعة في وحدة مجاورة', 'Following feedstock/process MOC changes, Critical IOW excursions, equipment repairs/rerates, or unexpected damage discoveries in similar service circuits'),
        bt('كل 30 سنة فقط بغض النظر عن التشغيل', 'Strictly every 30 years regardless of feedstock shifts'),
        bt('فقط عندما يتقاعد مدير المصنع', 'Only when the plant manager retires'),
        bt('عند طلاء السور الخارجي للمصفاة', 'Whenever perimeter fencing is repainted'),
      ],
      correctIndex: 0,
      explanation: bt(
        'صلاحية خطة RBI تعتمد على بقاء افتراضاتها مستقرة؛ أي تغيير في المواد أو الكيمياء (MOC) أو قراءات IOW يستلزم إعادة احتساب المخاطر فوراً.',
        'RBI models are evergreen engineering tools: Management of Change (MOC) or IOW excursions render prior risk dates stale until re-evaluated.'
      ),
    },
  ],

  mod_api_3_turnaround: [
    {
      id: 'q_api3ta_1',
      codeReference: 'API 510 Cl. 6.5.2 (NII Criteria)',
      question: bt(
        'متى يُرفض الاعتماد الكلي على الفحص الخارجي غير التداخلي (NII) بديلاً عن الفتح الداخلي البشري لوعاء ضغط وفق API 510 و HOIS؟',
        'Under API 510 Cl. 6.5.2 & HOIS NII Best Practice, when must Non-Intrusive Inspection be REJECTED as a standalone substitute for internal entry?'
      ),
      options: [
        bt('عند وجود تبطين داخلي غير معدني (إيبوكسي، مطاط، حراريات) يقي الجدار أو مكونات داخلية حاملة/حاجزة أو تاريخ تلف غير متوقع أو عمر متبقٍ قصير (< 4 سنوات)', 'When vessel integrity relies on opaque internal non-metallic linings (glass-flake/rubber/refractory), critical welded internals, unknown damage history, or short remaining life (< 4 yrs)'),
        bt('عندما يكون القطر أكبر من 500 مم', 'Whenever vessel diameter exceeds 500 mm'),
        bt('عندما يكون الوعاء مصنوعاً من الفولاذ الكربوني غير المبطن وتلفه متوقعاً وممسوحاً 100%', 'On bare carbon vessels with predictable wall loss mapped 100% by PAUT'),
        bt('في حالة وجود تقرير RBI محدث ومستقر', 'Whenever a validated evergreen RBI model exists'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الموجات فوق الصوتية الخارجية تقيس الفولاذ لا سلامة المطاط أو الإيبوكسي أو الصواني الداخلية؛ لذا فإن تبطين الحماية يفرض الفتح البشري وفحص Holiday الداخلي.',
        'External NDE cannot inspect non-metallic barrier linings or mechanical internal trays/demisters for blistering, cracking, or loose fasteners.'
      ),
    },
    {
      id: 'q_api3ta_2',
      codeReference: 'API RP 576 (PRD As-Received Testing)',
      question: bt(
        'لماذا يفرض معيار API RP 576 تسجيل ضغط الفتح الأولي لصمام الأمان "كما استُلم" (As-Received Pop Test) قبل تفكيكه وتنظيفه في الورشة؟',
        'Why does API RP 576 mandate an "As-Received" pop-test pressure check BEFORE cleaning or dismantling a Pressure Relief Valve in the turnaround shop?'
      ),
      options: [
        bt('لكشف الالتصاق الفعلي بالفحم أو الصدأ أو تعب النابض كما كان أثناء الخدمة؛ لأن التنظيف المسبق يطمس الدليل وقد يعطي قراءة كاذبة لتعديل فترات الفحص', 'To expose true in-service coking, corrosion sticking, or spring set drift; pre-cleaning destroys failure evidence needed to adjust future test intervals'),
        bt('لتلميع جسم الصمام بالرمل قبل المعايرة', 'To polish the exterior bonnet before bench clamping'),
        bt('لخفض تكلفة شمعات الترصيص الرصاصية', 'To save lead-wire tamper seals'),
        bt('لاختبار الصمام بالهيدروجين المشتعل بدلاً من النيتروجين', 'To pop-test valves using live hydrogen gas'),
      ],
      correctIndex: 0,
      explanation: bt(
        'لو التهم الفحم مقعد صمام وفتحه عند +25% فوق الضبط، ثم نظفناه أولاً، سيفتح عند الضبط المثالي وستُكرّر المصفاة نفس الفترة الطويلة حتى يحدث انفجار في الدورة القادمة.',
        'If fouling froze a valve seat +20% above set pressure and shop technicians wash it first, the hazard disappears from records and stays unmitigated in the next run cycle.'
      ),
    },
    {
      id: 'q_api3ta_3',
      codeReference: 'ASME VIII / API 520 Set Pressure Tolerance',
      question: bt(
        'ما التفاوت القياسي المسموح لضغط الضبط لـ PSV فوق 5 bar (70 psi) طبقاً لـ ASME VIII UG-134 عند إعادة معايرته للخدمة؟',
        'For Pressure Relief Valves set above 70 psi (~5 bar), what ASME VIII UG-134 set-pressure tolerance applies during bench certification?'
      ),
      options: [
        bt('±3% من ضغط الضبط المعتمد', '±3% of marked set pressure'),
        bt('±25% من ضغط الضبط', '±25% of marked set pressure'),
        bt('+50% / -0%', '+50% / -0%'),
        bt('±0.001% فقط', '±0.001%'),
      ],
      correctIndex: 0,
      explanation: bt(
        'للمعدات فوق 70 psi يُسمح بتفاوت ±3% عند الاختبار (وللأقل أو المساوية لـ 70 psi يُسمح ±2 psi)، مع ضرورة تحري أسباب تجاوز 10% في As-Received.',
        'ASME VIII UG-134 grants ±3% set-pressure tolerance above 70 psi (±2 psi at ≤70 psi), while API 576 escalates intervals if As-Received tests drift significantly.'
      ),
    },
  ],

  mod_coat_2_linings: [
    {
      id: 'q_coat2l_1',
      codeReference: 'ASTM D4541 (Pull-Off Adhesion)',
      question: bt(
        'عند اختبار شد الالتصاق ASTM D4541 لنظام 3 طبقات: انفصل قرص السحب الاختباري (Dolly) عند 4.5 MPa بانفصال 100% داخل طبقة اللاصق (Adhesive Y/Z)، بينما انفصل قرص آخر عند 4.8 MPa بين الفولاذ والبرايمر (A/B). كيف تقيّم النتيجتين؟',
        'In an ASTM D4541 pull-off test (min spec 6.5 MPa): Dolly 1 pulls at 4.5 MPa with 100% Y glue failure; Dolly 2 pulls at 4.8 MPa with 100% A/B Steel-Primer separation. How do you classify them?'
      ),
      options: [
        bt('القرص 1 باطل إجرائياً (فشل لاصق ويُعاد الاختبار)، أما القرص 2 (4.8 MPa عند A/B) فهو فشل حقيقي وخطير في التصاق البرايمر بالفولاذ', 'Dolly 1 is an invalid glue failure (re-test required); Dolly 2 (4.8 MPa at A/B steel interface) is a true critical coating-to-steel adhesion FAILURE'),
        bt('كلا القرصين مقبولان لأن الكسر فوق 4 MPa', 'Both pass as long as pull exceeds 4 MPa'),
        bt('القرص 1 يثبت فشل الطلاء والقرص 2 ممتاز', 'Dolly 1 proves coating failure while Dolly 2 passes'),
        bt('متوسط القرصين يُعتمد دون إعادة', 'Average both values and release tank'),
      ],
      correctIndex: 0,
      explanation: bt(
        'لا يقيس فشل اللاصق قوة الطلاء؛ أما انفصال A/B تحت الحد الأدنى فيثبت ضعف تحضير السطح أو وجود رطوبة/ملوثات عند السفع.',
        'Glue-line splits measure only adhesive quality and are discarded/re-run; true A/B primer-to-steel separation below spec exposes defective surface bonding.'
      ),
    },
    {
      id: 'q_coat2l_2',
      codeReference: 'ASTM D4752 (IOZ MEK Rub Test)',
      question: bt(
        'لماذا يُختبر برايمر إيثيل سيليكات الزنك غير العضوي (IOZ) باختبار الفرك بـ MEK (ASTM D4752) قبل رش الطبقة الإيبوكسية الوسطى، وما معنى التشقق الطيني Mudcracking؟',
        'Why is an Inorganic Zinc (IOZ) primer checked via ASTM D4752 MEK double-rubs before topcoating, and what causes IOZ "mudcracking"?'
      ),
      options: [
        bt('يتحقق MEK من إتمام البلمرة المائية بالرطوبة (درجة 4–5)، بينما ينشأ Mudcracking عند تطبيق سماكة مفرطة فيمر التبخر السطحي بانكماش يكسر الفيلم شبكياً ويستلزم إعادة سفع المناطق المتشققة', 'MEK verifies moisture-hydrolysis cure readiness (Rating 4–5), whereas excessive DFT triggers rapid surface-skin shrinkage cracking ("mudcracking") requiring abrasive re-blasting of affected zones'),
        bt('يثبت MEK لون الطلاء الذهبي بعد 5 دقائق من الخلط', 'MEK tests golden pigment saturation after 5 minutes'),
        bt('التشقق الطيني علامة ممتازة تزيد الالتصاق بالطبقة التالية', 'Mudcracking improves mechanical keying for topcoats'),
        bt('يحدث Mudcracking بسبب نقص سماكة الطلاء عن 10 ميكرون', 'Mudcracking occurs only below 10 µm DFT'),
      ],
      correctIndex: 0,
      explanation: bt(
        'بمجرد تشقق طلاء الزنك غير العضوي من زيادة السماكة، تتفكك الصفيحة من جذورها؛ تغطيتها بالإيبوكسي تخفي قنبلة تقشر سريعة وتستوجب السفع.',
        'Over-thick IOZ cracks into fragile polygonal tiles; sealing over mudcracks traps weak zones that peel off with the topcoat—necessitating removal.'
      ),
    },
    {
      id: 'q_coat2l_3',
      codeReference: 'Amine Blush / Intercoat Adhesion',
      question: bt(
        'كيف يتشكل ما يعرف بـ "Amine Blush" على الإيبوكسي وما الإجراء الإلزامي قبل وضع الطبقة النهائية فوقه؟',
        'What environmental conditions trigger "Amine Blush" on amine-cured epoxy primers, and what prep is mandatory before applying the next coat?'
      ),
      options: [
        bt('تفاعل الأمين الحر مع الرطوبة العالية والبرودة مكوناً طبقة شمعية باهتة غير متماسكة؛ يلزم غسلها بماء دافئ ومنظف ثم السفع الخفيف/الصنفرة قبل إعادة الطلاء', 'Cool, humid curing causes free amine to react with moisture & CO₂ forming a greasy waxy haze; it must be scrubbed with clean water/detergent and sweep-abraded prior to topcoating'),
        bt('ينشأ عند درجة حرارة 85°C ويترك بلا غسل ليزيد اللمعان', 'Forms above 85°C and is left unwashed to increase gloss'),
        bt('يرش فوقه مباشرة بالثينر ليمتزج مع الطبقة الجديدة', 'Simply wipe once with dry cotton rags without washing'),
        bt('يتكون فقط على الطلاءات المائية المنزلية', 'Occurs strictly on indoor water-based latex'),
      ],
      correctIndex: 0,
      explanation: bt(
        'بقاء طبقة Amine Blush الشمعية تحت البولي يوريثان أو الإيبوكسي يقطع الروابط البينية ويؤدي لتسلخ الطبقات في شهور قليلة.',
        'Amine carbamate haze acts as a chemical release agent separating subsequent coats unless detergent-washed and mechanically abraded.'
      ),
    },
  ],

  mod_coat_2_cp: [
    {
      id: 'q_coat2cp_1',
      codeReference: 'NACE SP0169 / Instant-Off Potential',
      question: bt(
        'في قياس كفاءة الحماية الكاثودية على أنبوب مدفون مطلي بـ FBE، قُرئ الجهد والمنظومة موصولة (ON) = -960 mV CSE، وقرئ لحظة القطع (Instant-Off) = -780 mV CSE. ما الحكم الصحيح؟',
        'On a buried FBE pipeline, Rectifier-ON potential reads -960 mV vs CSE, while Instant-Off reads -780 mV vs CSE. How does this evaluate per NACE SP0169?'
      ),
      options: [
        bt('الأنبوب غير محمي كافياً (Under-Protected): سقوط الجهد في التربة IR-Drop شوه القراءة بمقدار 180 mV، والجهد المستقطب الحقيقي -780 mV أضعف من حد -850 mV CSE', 'UNDER-PROTECTED: 180 mV soil IR-drop distorted the ON reading; true polarized potential (-780 mV) fails the -850 mV CSE criterion'),
        bt('الأنبوب محمي بزيادة خطيرة (-960 mV)', 'Dangerously over-protected at -960 mV'),
        bt('الأنبوب مطابق تماماً لأن قراءة ON وحدها كافية في التربة الجافة', 'Compliant because ON potential supersedes Instant-Off'),
        bt('يجب قطع سلك الحماية الكاثودية تماماً', 'Disconnect CP rectifier permanently'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تشترط NACE SP0169 و ISO 15589-1 تصفية أخطاء الجهد الأومي في التربة عبر قياس Instant-Off لتقييم الاستقطاب الفعلي على سطح المعدن.',
        'Soil voltage drop inflates apparent ON readings; only IR-free Instant-Off potential confirms whether bare steel at coating holidays reaches -850 mV.'
      ),
    },
    {
      id: 'q_coat2cp_2',
      codeReference: 'ASTM G8 / Cathodic Disbondment Over-Protection',
      question: bt(
        'ماذا يحدث لطلاء الأنابيب الواقي عندما يتجاوز الجهد المستقطب سالباً نحو -1450 mV أو -1600 mV مقابل CSE؟',
        'What severe failure mechanism occurs when pipeline Instant-Off cathodic potentials drop more negative than -1200 to -1600 mV vs CSE?'
      ),
      options: [
        bt('انفصال وتقشر الطلاء الكاثودي (Cathodic Disbondment) بفعل غاز الهيدروجين والبيئة القلوية العالية OH⁻ عند الثغرات بالإضافة لخطر التقصف الهيدروجيني للأنبوب', 'Cathodic Disbondment caused by aggressive H₂ bubble evolution & alkaline OH⁻ attack at coating holidays, alongside hydrogen stress-cracking risk'),
        bt('يتمدد طلاء FBE ليلحم الثقوب ذاتياً', 'FBE softens and self-heals pinholes'),
        bt('تنخفض قلوية التربة لتصبح حمضية جداً', 'Soil pH drops below 2.0 at pipe interface'),
        bt('تزداد قوة الالتصاق الكيميائي للطلاء ثلاث مرات', 'Coating pull-off adhesion triples'),
      ],
      correctIndex: 0,
      explanation: bt(
        'التحكم في جهد CP في حيز [-850 mV إلى -1150 mV CSE] يحمي الفولاذ ويصون التصاق طلاء الفحم/الإيبوكسي/البولي إيثيلين معاً.',
        'Maintaining polarized potentials between -850 mV and ~-1150 mV CSE arrests corrosion while avoiding H₂/alkali-driven cathodic disbondment.'
      ),
    },
    {
      id: 'q_coat2cp_3',
      codeReference: 'ISO 21809-2 (FBE Plant QC)',
      question: bt(
        'أي اختبار مخبري سريع يقيس درجة اكتمال التشابك الحراري لطلاء الأنابيب FBE (Cure Completeness ΔTg) في مصنع الطلاء؟',
        'Which laboratory test directly measures Fusion-Bonded Epoxy (FBE) thermal cross-linking cure completeness (ΔTg) at the pipe coating mill?'
      ),
      options: [
        bt('التحليل الحراري المسحي التفاضلي DSC (Differential Scanning Calorimetry) لقياس ΔTg', 'Differential Scanning Calorimetry (DSC) measuring glass transition ΔTg shift'),
        bt('اختبار السقوط بالرمل الجاف فقط', 'Dry falling-sand abrasion alone'),
        bt('قياس نقطة الندى في ساحة التصدير', 'Yard ambient dew point measurement'),
        bt('فحص الطلاء بكاشف الموجات الموجهة LRUT', 'Guided wave LRUT screening'),
      ],
      correctIndex: 0,
      explanation: bt(
        'يقارن DSC حرارة التحول الزجاجي في دورتي تسخين متعاقبتين؛ فرق ΔTg الصغير (مثلاً ≤ 5°C) يثبت اكتمال بلمرة بودرة الإيبوكسي أثناء التسخين الحثي.',
        'DSC quantifies residual cure exotherm and ΔTg between first and second thermal scans, ensuring thermal cure meets ISO 21809-2 adhesion/disbondment targets.'
      ),
    },
  ],

  mod_coat_3_spec: [
    {
      id: 'q_coat3s_1',
      codeReference: 'NORSOK M-501 System 2 / ISO 2063 (TSA)',
      question: bt(
        'ما المتطلبان الإلزاميان لتحضير السطح قبل تطبيق الألمنيوم المرشوش حرارياً TSA للحماية من التآكل تحت العزل CUI؟',
        'Per NORSOK M-501 System 2 & ISO 2063, which two surface preparation prerequisites are mandatory prior to Thermal Spray Aluminum (TSA) application?'
      ),
      options: [
        bt('درجة نظافة السفع Sa 3 (المعدن الأبيض الخالي تماماً من القشور) + سفع بمادة زاوية حادة تحقق خشونة عميقة 75–100 µm للربط الميكانيكي', 'ISO Sa 3 White Metal blast cleanliness + sharp angular grit yielding deep 75–100 µm anchor profile for mechanical interlocking'),
        bt('تنظيف بالفرشاة اليدوية St 2 مع خشونة 20 µm', 'Hand wire-brush St 2 cleaning with 20 µm profile'),
        bt('سفع بكريات معدنية دائرية Round Shot ودرجة Sa 1', 'Round steel shot blasting to Sa 1 grade'),
        bt('تطبيق برايمر إيبوكسي سميك 300 µm قبل الرش الحراري', 'Applying 300 µm thick epoxy primer underneath TSA'),
      ],
      correctIndex: 0,
      explanation: bt(
        'يمسك الألمنيوم المنصهر بالتشابك الميكانيكي مع قمم وأودية الفولاذ الزاوية الحادة فقط؛ أي بقعة أكسيد أو بروفايل أملس ناعم ينسلخ تحتها TSA تماماً.',
        'Arc-sprayed TSA creates mechanical—not welded—bonding; only bright Sa 3 metal with deep jagged grit anchor peaks sustains high thermal-shock pull-off strength.'
      ),
    },
    {
      id: 'q_coat3s_2',
      codeReference: 'ISO 12944-2 / -9 (Corrosivity & Durability)',
      question: bt(
        'ما الفئة التآكلية الأشد المخصصة للمنشآت البحرية والمنصات المعرضة لرذاذ الملح والرطوبة المرتفعة جداً في معيار ISO 12944-2:2017؟',
        'Which ISO 12944-2:2017 atmospheric corrosivity category governs extreme offshore marine splash/salt-laden industrial structures?'
      ),
      options: [
        bt('الفئة CX (Extreme Offshore) إلى جانب بيئات الغمر البحري المعززة Im4', 'Category CX (Extreme), alongside Im4 immersed with cathodic protection'),
        bt('الفئة C1 (داخل المباني الجافة المكيفة)', 'Category C1 (heated dry interiors)'),
        bt('الفئة C2 (الأرياف منخفضة التلوث)', 'Category C2 (low-pollution rural)'),
        bt('لا يغطي معيار ISO 12944 المنصات البحرية', 'ISO 12944 excludes marine atmospheres'),
      ],
      correctIndex: 0,
      explanation: bt(
        'أضاف تحديث 2017 فئة CX (والجزء ISO 12944-9 بديلاً لـ ISO 20340) مع فئة المتانة فائقة الطول Very High > 25 عاماً.',
        'ISO 12944-2/9 introduced Category CX and Very High durability (>25 yrs) requiring strict 4,200-hour cyclic salt/UV/freeze qualification.'
      ),
    },
    {
      id: 'q_coat3s_3',
      codeReference: 'UL 1709 / ISO 22899 (Hydrocarbon PFP)',
      question: bt(
        'على ماذا تعتمد سماكة الطلاء الإيبوكسي المنتفخ المقاوم لحرائق الهيدروكربون (PFP Epoxy Intumescent) اللازمة لحماية عمود صلب لمدة ساعتين؟',
        'What structural steel geometry parameter primarily determines the required UL 1709 Hydrocarbon PFP epoxy thickness for a 2-hour fire rating?'
      ),
      options: [
        bt('معامل المقطع Hp/A (المحيط المعرض للحريق مقسوماً على مساحة مقطع الفولاذ) لأن الأعمدة النحيفة عالية Hp/A تسخن أسرع وتحتاج PFP أسمك', 'Section Factor Hp/A (heated perimeter divided by steel cross-sectional area)—thin high-Hp/A sections heat faster and require thicker PFP'),
        bt('طول خط الأنابيب الأفقي بالكيلومتر فقط', 'Total horizontal pipe rack length in kilometers'),
        bt('درجة لمعان الطلاء الجمالي الخارجي (Gloss)', 'Topcoat 60° specular gloss units'),
        bt('قطر خزان الهواء الخاص بمضخة الطلاء', 'Spray pump air compressor tank diameter'),
      ],
      correctIndex: 0,
      explanation: bt(
        'كلما زادت نسبة مساحة السطح إلى الكتلة المعدنية Hp/A ارتفع معدل امتصاص الحرارة أثناء حريق بركة هيدروكربونية (1100°C) لذا يزداد حد السماكة في جدول UL 1709.',
        'High Hp/A beams have lower thermal mass per unit flame-exposed surface area, demanding thicker intumescent char insulation to stay below critical failure temperature (~538°C).'
      ),
    },
  ],

  mod_coat_3_forensic: [
    {
      id: 'q_coat3f_1',
      codeReference: 'Forensic Pathology / Osmotic vs Solvent Blistering',
      question: bt(
        'في التشخيص الهندسي المتقدّم لأسباب فشل طلاء خزان، ما النتيجة المختبرية القاطعة التي تثبت أن سبب التقشر هو أملاح كلوريدات تُركت على الفولاذ يوم السفع وليس عيباً في تصنيع الإيبوكسي؟',
        'In a forensic tank-lining failure audit, which analytical combination proves pre-primer steel chloride contamination rather than paint batch failure?'
      ),
      options: [
        bt('مطابقة طيف FTIR لقشرة الطلاء مع العينة المرجعية (نفي خطأ التركيبة/الخلط) مقترنة بظهور ذروة كلور مرتفعة بالـ SEM-EDS على الوجه الخلفي لبرايمر الفقاعات الرطبة', 'FTIR spectrum matching reference A:B resin cure (ruling out batch/mix defect) PLUS SEM-EDS chloride peaks mapped directly onto the primer underside at wet blisters'),
        bt('اختلاف درجة اللون الأصفر قليلاً تحت إضاءة الشمس فقط', 'Slightly warmer yellow hue outdoors'),
        bt('زيادة سماكة الطلاء بمقدار 5 ميكرون فوق المطلوب', '5 µm higher average DFT'),
        bt('فحص سماكة الأنبوب بجهاز الموجات الموجهة LRUT', 'Scanning pipe wall via LRUT'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الربط بين صحة الكيمياء البوليمرية عبر FTIR ووجود الكلوريد الملتصق بظهر أول طبقة في واجهة الفولاذ يحسم النزاع علمياً ضد تحضير السطح.',
        'FTIR eliminates resin/hardener mis-proportioning while interfacial chloride on the back of peeled primer directly ties failure to residual soluble salts.'
      ),
    },
    {
      id: 'q_coat3f_2',
      codeReference: 'Alkaline Saponification Failure Mechanism',
      question: bt(
        'عند طلاء معدن مجلفن (زنك) أو خرسانة طازجة مباشرة بطلاء ألكيدي زيتي (Alkyd Enamel)، ما التفاعل المدمر الذي ينفصل معه الطلاء على هيئة طبقة صابونية زلقة؟',
        'When oil-modified alkyd topcoats are applied directly onto fresh galvanized steel (zinc) or green concrete, what chemical reaction strips the film off as greasy residue?'
      ),
      options: [
        bt('التصبن القلوي (Saponification): تفاعل إسترات الزيت في الألكيد مع هيدروكسيد الزنك/الخرسانة القلوي مكونة صابوناً يفقد الالتصاق', 'Alkaline Saponification: ester linkages in alkyd oil resins hydrolyze with alkaline zinc hydroxide/concrete into water-soluble metallic soap'),
        bt('التأكسد الإشعاعي بالنيوترونات', 'Neutron activation decay'),
        bt('الانتفاخ الكاثودي بالتيار المتردد', 'AC cathodic electro-deposition'),
        bt('الالتصاق الحبيبي الميكانيكي العميق', 'Enhanced mechanical anchoring'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الألكيدات غير مقاومة للقلويات؛ القواعد القوية على الجلفنة الرطبة أو الخرسانة تحول الرابط الزيتي لصابون مما يستوجب إيبوكسي مقاوم للقلويات أو برايمر متوافق.',
        'Never pair ester-containing alkyd paints directly over alkaline zinc or fresh concrete—use alkali-resistant epoxy or acrylic systems.'
      ),
    },
    {
      id: 'q_coat3f_3',
      codeReference: 'ASTM D4138 / Microscopic Cross-Section Audit',
      question: bt(
        'ماذا يكشف فحص الشريحة العرضية الميكروسكوبية (Cross-Section Microscopy ASTM D4138 / SEM) على رقاقة طلاء متقشرة في موقع النزاع؟',
        'What critical forensic information does cross-sectional microscopy (ASTM D4138 / optical-SEM) reveal on peeled coating flakes?'
      ),
      options: [
        bt('السمك الفعلي لكل طبقة منفردة (برايمر/وسط/علوي)، موضع حدوث الكسر البيني الدقيق، ووجود غبار سفع أو أملاح أو طبقة أكسيد حبيسة بين الطبقات', 'Exact per-coat individual DFTs, exact fracture plane location (intercoat vs steel interface), and trapped grit dust, mill scale, or void bubbles'),
        bt('سعر اللتر التجاري لطلاء المورد', 'Vendor commercial list price per liter'),
        bt('تاريخ صنع الرافعة التي حملت الصفيحة', 'Crane fabrication serial year'),
        bt('نسبة الفيريت في لحام الفولاذ المقاوم للصدأ', 'Ferrite number inside adjacent stainless welds'),
      ],
      correctIndex: 0,
      explanation: bt(
        'المقياس المغناطيسي DFT يقيس السماكة الإجمالية الكلية فقط؛ أما المقطع العرضي المجهري فيفضح هل وضع المقاول طبقة برايمر 10 ميكرون فقط وغطاها بـ 300 ميكرون علوي أم لا.',
        'Total-thickness DFT gauges cannot distinguish individual layer thicknesses or buried dust/oil barriers—only cross-section microscopy exposes exact intercoat anatomy.'
      ),
    },
  ],

  mod_qaqc_2_audit: [
    {
      id: 'q_q2aud_1',
      codeReference: 'ISO 19011:2018 (Audit Findings Grading)',
      question: bt(
        'أثناء تدقيق مورد أنابيب وفق ISO 19011، أي حالة تُصنّف قطعاً كمخالفة جسيمة "Major Nonconformity"؟',
        'During an ISO 19011 vendor quality audit, which objective finding classifies unequivocally as a Major Nonconformity?'
      ),
      options: [
        bt('الغياب التام للتحكم في تتبع أرقام الصبات الحرارية وشحن قطع ضغط بدون شهادات EN 10204 أو استخدام أجهزة معايرة منتهية على الإنتاج', 'Systemic control breakdown—shipping pressure components without heat-number traceability, valid MTRs, or using uncalibrated inspection gauges across production lots'),
        bt('وجود خطأ إملائي بسيط في ترويسة ملف إلكتروني غير رسمي مع سلامة كل الشهادات والمنتج', 'A harmless typo in an internal memo header while all product specs and certs are intact'),
        bt('اقتراح فني لتحسين ترتيب الطاولات في قاعة الاجتماعات', 'Suggestion to rearrange conference room seating'),
        bt('اختلاف لون غلاف مجلد الحفظ الورقي بين قسمين', 'Different colored binder folders between two archive cabinets'),
      ],
      correctIndex: 0,
      explanation: bt(
        'المخالفة الجسيمة Major تعني انهيار متطلب حرج في النظام أو شحن منتج مشكوك في مطابقته للسلامة أو المتطلبات التعاقدية.',
        'A Major Nonconformity occurs when a critical systemic barrier fails, creating high likelihood of shipping nonconforming or untraceable safety hardware.'
      ),
    },
    {
      id: 'q_q2aud_2',
      codeReference: 'ISO/IEC 17020 Annex A (Type A vs B/C)',
      question: bt(
        'ما الشرط الإلزامي لكي تحافظ جهة فحص على تصنيف "النوع أ" (Type A Third-Party Inspection Body) وفق ISO/IEC 17020؟',
        'Under ISO/IEC 17020 Annex A, what organizational boundary is mandatory for a Type A Third-Party Inspection Body?'
      ),
      options: [
        bt('عدم ارتباطها بتصميم أو تصنيع أو توريد أو تركيب أو صيانة الأصول التي تفحصها مع استقلالية مالية وإدارية كاملة تمنع تضارب المصالح', 'Complete structural, legal, and financial independence from design, manufacture, supply, installation, or operation of inspected items'),
        bt('أن تكون قسماً إنتاجياً يأخذ مكافأة على كل طن يقبله للمصنع', 'Operating inside the mill production line earning pass-rate bonuses'),
        bt('امتلاكها شاحنة واحدة فقط بدون إجراءات جودة', 'Owning a pickup truck with zero QMS procedures'),
        bt('إلزامها بتجاهل حدود المواصفة لصالح المقاول', 'Deferring code calls to the welding contractor'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تضمن استقلالية Type A للجهات التنظيمية والمشترين أن قرار التفتيش لا يخضع لضغط أرباح المصنع أو المقاول الشقيق.',
        'Type A accreditation guards public/asset safety by forbidding structural or commercial ties to fabrication or maintenance divisions.'
      ),
    },
    {
      id: 'q_q2aud_3',
      codeReference: 'CFSI / Counterfeit Material Controls',
      question: bt(
        'ما الإجراء الأولي الفوري عند اكتشاف تفاوت في خط الكتابة والتواقيع وغياب ختم رقم الصبة المادي (Hard Stamp) في شهادة MTR لشِفاه توصيل (Flanges) عالية الضغط؟',
        'Upon noticing inconsistent font formatting, erased values, and missing hard heat stamps on high-pressure flanges, what CFSI action applies?'
      ),
      options: [
        bt('تجميد وعزل الدفعة فوراً في حجر الجودة (Suspect/CFSI Quarantine) وإخضاعها لفحص OES-PMI وصلادة واختبار تحقق طرف ثالث وعدم تركيبها إطلاقاً', 'Immediately quarantine the entire shipment as Suspect/Counterfeit Item (CFSI), run OES PMI + hardness verification, and ban installation'),
        bt('كتابة رقم صبة مقترح بقلم التحديد الاعتيادي على شَفّة التوصيل لاستكمال الملف', 'Hand-write a guessed heat number onto the flange rim'),
        bt('تركيب شِفاه التوصيل في الخط ثم سؤال المورد بعد التشغيل', 'Weld flanges into line first and ask vendor later'),
        bt('شطب التعديل بالقلم الأبيض في الشهادة الورقية', 'Correct the vendor MTR with white-out correction fluid'),
      ],
      correctIndex: 0,
      explanation: bt(
        'المواد المغشوشة والمزورة (CFSI) تهدد بانهيار خطوط الضغط بالتمزق؛ الحظر الفوري وفحص التركيب المخبري OES خط الدفاع الأخير.',
        'Suspect/Counterfeit Items (CFSI) bypass mechanical toughness guarantees; instant quarantine and independent OES verification are essential.'
      ),
    },
  ],

  mod_qaqc_2_stats: [
    {
      id: 'q_q2st_1',
      codeReference: 'SPC Process Capability (Cp vs Cpk)',
      question: bt(
        'إذا كانت عملية إنتاج صمامات تمتلك قدرة تشتت عالية جداً Cp = 2.1، لكن مؤشر التمركز Cpk هبط إلى 0.72، ماذا يخبرك هذا التحليل الإحصائي فوراً؟',
        'If a machining line shows high spread capability Cp = 2.1 yet centered Cpk = 0.72, what does SPC tell the Quality Engineer?'
      ),
      options: [
        bt('التشتت ضيق وممتاز لكن متوسط الإنتاج منزاح بقوة تجاه أحد حدي التفاوت (USL أو LSL) مما ينتج قطعاً خارج المواصفة حتى يعاد ضبط تمركز الماكينة', 'Natural process scatter is very tight, but the process mean is severely shifted toward one tolerance limit—requiring immediate centering adjustment'),
        bt('التشتت واسع جداً والماكينة لا تستطيع تحقيق المواصفة أبداً', 'Machine scatter is unfixably wide and must be scrapped'),
        bt('العملية متمركزة في المنتصف تماماً وخالية من المرفوضات', 'Process is perfectly centered with zero out-of-spec defects'),
        bt('مؤشر Cpk لا يقيس التمركز بل يقيس عدد المفتشين', 'Cpk counts QC inspectors rather than dimensional centering'),
      ],
      correctIndex: 0,
      explanation: bt(
        'العلاقة Cp > 1.33 مع Cpk < 1.0 هي البصمة الكلاسيكية لعملية متماسكة ولكن غير مضبوطة المركز (Off-Center Bias).',
        'High Cp proves mechanical precision, while low Cpk reveals an off-center tool offset pushing production past one specification wall.'
      ),
    },
    {
      id: 'q_q2st_2',
      codeReference: 'ISO/IEC 17025 Cl. 7.8.6 / ILAC-G8 Decision Rules',
      question: bt(
        'تشترط مواصفة حاسمة: ألا تتعدى السماكة المقاسة 10.00 mm (حد أقصى)، والمختبر أعلن ارتياباً موسعاً U = ±0.12 mm عند ثقة 95% مع تطبيق قاعدة حراسة (Guard Band W = U). عند قراءة 9.94 mm، ما القرار؟',
        'A tight spec caps thickness ≤ 10.00 mm under a Guard-Banded Acceptance rule (W = Expanded Uncertainty U = ±0.12 mm). How is a measured reading of 9.94 mm judged?'
      ),
      options: [
        bt('لا يمكن إعلان القبول القطعي (Fail / Indeterminate Guard Zone) لأن 9.94 + 0.12 = 10.06 mm تقع خارج الحد الأقصى 10.00 mm ضمن منطقة الحراسة (فوق 9.88 mm)', 'Cannot issue a guaranteed Pass (falls in the 9.88–10.00 mm Guard Zone): 9.94 + 0.12 = 10.06 mm crosses the upper spec limit within 95% measurement uncertainty'),
        bt('قبول قطعي مضمون لأن 9.94 < 10.00 دائماً تحت أي قاعدة حراسة', 'Guaranteed Pass under strict guard-band decision rules'),
        bt('إلغاء الارتياب المتري تماماً', 'Delete calibration uncertainty from the report'),
        bt('طرح 0.50 mm من القراءة لتمريرها', 'Subtract 0.50 mm arbitrarily to force acceptance'),
      ],
      correctIndex: 0,
      explanation: bt(
        'قاعدة ILAC-G8 بالحراسة المشددة تقبل فقط عندما يقع القياس + كامل هامش الارتياب U داخل حد المواصفة (أي ≤ 10.00 − 0.12 = 9.88 mm).',
        'Under strict Guard-Banded Acceptance per ILAC-G8, guaranteed Pass requires values ≤ (USL − U) = 9.88 mm so true value stays safely within tolerance.'
      ),
    },
    {
      id: 'q_q2st_3',
      codeReference: 'ASME B31.3 345.5 / ASME PCC-2 Art. 501 (Pneumatic)',
      question: bt(
        'لماذا يُشترط في الاختبار النيوماتيكي بالهواء/النيتروجين إجراءات استثنائية (100% فحص لحامات مسبق، تقليل الضغط إلى 1.1×، ومنطقة إخلاء محسوبة الطاقة) بديلاً للهيدروستاتيك بالماء؟',
        'Why do ASME B31.3 & PCC-2 restrict Pneumatic testing strictly to water-ineligible lines with 100% NDE, lower 1.1× test ratio, and calculated blast zones?'
      ),
      options: [
        bt('بسبب انضغاطية الغاز العالية التي تخزن طاقة انفجار هائلة (تعادل مئات أضعاف الماء) تقذف الشظايا القاتلة عند أي تمزق مفاجئ', 'Because gas compressibility stores massive explosive energy (hundreds of times higher than water) that hurls lethal shrapnel upon sudden rupture'),
        bt('لأن النيتروجين أثقل من الزئبق بمئة مرة', 'Because nitrogen liquid weighs 100× more than mercury'),
        bt('لأن ضغط الهواء 1.1× أعلى من ضغط الماء 1.5×', 'Because 1.1× exceeds 1.5× hydrostatic pressure'),
        bt('لأن أجهزة قياس الضغط لا تقيس الغاز', 'Because mechanical pressure gauges cannot read nitrogen pressure'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الماء غير قابل للانضغاط تقريباً فيهبط ضغطه فوراً عند أول ثقب؛ أما الغاز المضغوط فيتمدد بعنف كقنبلة متفجرة في الموقع.',
        'Incompressible water depressurizes harmlessly with minimal volume loss, whereas compressed gas expands explosively—demanding rigorous stored-energy blast zoning.'
      ),
    },
  ],

  mod_qaqc_3_qms: [
    {
      id: 'q_q3qms_1',
      codeReference: 'ISO 3834-2 / ISO 14731 (RWC)',
      question: bt(
        'ما الدور الإلزامي المطلوب تعيينه وتفويضه في مصنع يعمل وفق نظام الجودة الشامل للحام ISO 3834-2?',
        'Which formally appointed technical authority is mandatory in any fabrication shop certified to ISO 3834-2 Comprehensive Welding Quality?'
      ),
      options: [
        bt('منسق اللحام المسؤول (Responsible Welding Coordinator - RWC) المؤهل وفق ISO 14731 والمخول بإدارة وإيقاف عمليات اللحام', 'A qualified Responsible Welding Coordinator (RWC per ISO 14731) holding formal stop-work and WPS/WPQ release authority'),
        bt('حارس البوابة الأمنية فقط', 'A night security guard'),
        bt('مندوب المبيعات التجارية غير الفني', 'A commercial non-technical sales representative'),
        bt('لا يتطلب ISO 3834-2 أي مسؤول لحام مؤهل', 'ISO 3834-2 forbids welding coordination'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تُعد ISO 14731 قلب ISO 3834-2: يجب وجود RWC مؤهل علمياً وعملياً لتدقيق متطلبات التصميم والمواد واللحام والمعالجة والـ NDT.',
        'ISO 3834-2 requires comprehensive technical welding coordination overseen by competent ISO 14731 RWC personnel across every project phase.'
      ),
    },
    {
      id: 'q_q3qms_2',
      codeReference: 'Cost of Quality (PAF Model / 1-10-100)',
      question: bt(
        'في نموذج تكلفة الجودة PAF، أين ينبغي توجيه الميزانية الذكية لخفض التكلفة الإجمالية لسوء الجودة (COPQ) عبر عمر المشروع؟',
        'Using the PAF Cost of Quality model, where should strategic QA investment shift to minimize Total Cost of Poor Quality?'
      ),
      options: [
        bt('تعزيز أنشطة المنع المبكر (Prevention: تدقيق التجهيز، تأهيل الـ WPS، وتدريب اللحامين) لتقليص تكاليف الفشل الداخلي والخارجي الباهظة (10x إلى 100x)', 'Investing upstream in Prevention (fit-up gates, procedure vetting, consumables bake-out, training) to collapse 10×–100× Internal and External failure rework'),
        bt('إيقاف الفحص تماماً وتسليم كل العيوب للمشروع الميداني البحري', 'Eliminate shop inspection entirely and discover leaks offshore after start-up'),
        bt('زيادة ميزانية الحفر والإصلاح المتكرر دون فحص ما قبل اللحام', 'Budget 50% more for reactive gouging and repeat RT shots'),
        bt('تخفيض عدد ساعات معايرة الأجهزة لإتلافها سريعاً', 'Eliminate calibration budgets to cut Appraisal cost to zero'),
      ],
      correctIndex: 0,
      explanation: bt(
        'ينخفض مجموع (Prevention + Failure) بشدة كلما ارتفعت نسبة المنع المبكر قبل اشتعال قوس اللحام أو رش البرايمر.',
        'Prevention dollars save multiples in avoided gouging, cranage delays, repeat radiography, and catastrophic operational shutdowns.'
      ),
    },
    {
      id: 'q_q3qms_3',
      codeReference: 'ISO/IEC 17025 Cl. 7.7.2 & ILAC-P9 (PT)',
      question: bt(
        'عند حصول مختبر معتمد ISO/IEC 17025 على نتيجة |z-score| = 3.6 في جولة اختبار كفاءة دولي (Proficiency Test)، ما التصرف الملزم فوراً؟',
        'If an ISO/IEC 17025 accredited lab receives an Unsatisfactory |z-score| = 3.6 during an interlaboratory Proficiency Test (PT), what is mandatory?'
      ),
      options: [
        bt('فتح عدم مطابقة نظامي وتجميد إصدار التقارير المعتمدة لتلك الطريقة، ومراجعة الأثر الرجعي للعملاء السابقين وإصلاح السبب الجذري ثم النجاح في جولة تأكيد', 'Open formal nonconforming work (Cl. 7.10), halt accredited reporting for the method, evaluate impact on past client reports, fix root cause, and pass repeat PT'),
        bt('تجاهل النتيجة حتى التدقيق القادم بعد عامين', 'File result quietly until the next 2-year audit'),
        bt('إعادة حساب z-score بمقام مخصص لتصبح 1.5', 'Manually modify statistical formula so score drops to 1.5'),
        bt('زيادة سعر الاختبار فقط', 'Raise commercial testing fee'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تجاوز |z-score| ≥ 3.0 يثبت انحرافاً إحصائياً غير مقبول يهدد نزاهة القياسات المصدرة؛ يجب تطبيق بند 7.10 (العمل غير المطابق) وحماية العملاء.',
        '|z| ≥ 3.0 is an Unsatisfactory outlier requiring immediate containment, root-cause correction, and customer notification if historical data was skewed.'
      ),
    },
  ],

  mod_qaqc_3_arbitration: [
    {
      id: 'q_q3arb_1',
      codeReference: 'ASME VIII UW-51 & Use-As-Is Legal Scope',
      question: bt(
        'لماذا يُرفض أي طلب تنازل "Use-As-Is" لإبقاء قصور انصهار بيني (Lack of Fusion) في لحام طولي لوعاء ضغط جديد يُصنع لختم ASME "U-Stamp"؟',
        'Why must a "Use-As-Is" concession to leave an 8 mm Lack of Fusion flaw inside a newly built ASME VIII "U-Stamped" seam be REJECTED?'
      ),
      options: [
        bt('لأن كود التصنيع ASME VIII UW-51 يفرض صفراً لأي عيب مستوٍ (LOF/Crack)، ولا يملك لا المالك ولا لجنة التنازلات خرق شروط الكود الإلزامي لختم U-Stamp الجديد؛ بخلاف معدات التشغيل في API 579', 'Because ASME VIII UW-51 strictly bans any Lack of Fusion regardless of size on new U-Stamped vessels—neither Owner nor Concession Board can waive mandatory code law on new construction'),
        bt('لأن LOF مقبول في ASME VIII حتى 25 مم دائماً', 'Because UW-51 accepts up to 25 mm Lack of Fusion'),
        bt('لأن LOF يمكن إخفاؤه بزيادة الضغط الهيدروستاتيكي', 'Because hydrotest melts away lack of fusion'),
        bt('لأن كود ASME يشترط فقط قبول العيب من مقاول اللحام', 'Because only welder approval governs U-Stamping'),
      ],
      correctIndex: 0,
      explanation: bt(
        'أهم فارق في المستوى الثالث: قوانين FFS تطبّق على المعدات بعد دخولها الخدمة (Post-Construction)، أما الوعاء الجديد وقت الختم "U" فيجب أن يفي حرفياً بكل متطلبات UW-51/UW-52.',
        'Owner waivers can soften client-added extras ONLY down to the construction code floor—never below ASME mandatory planar flaw rejection rules on stamped new builds.'
      ),
    },
    {
      id: 'q_q3arb_2',
      codeReference: 'Contractual Order of Precedence',
      question: bt(
        'عند تعارض حد القساوة في كود ASME B31.3 (≤ 225 HBW) مع مواصفة المالك التعاقدية للمشروع (≤ 200 HBW لنفس السبيكة)، أي الحدّين يحكم التنفيذ؟',
        'When ASME B31.3 permits ≤ 225 HBW while the Project Owner Specification mandates ≤ 200 HBW on the same piping circuit, which governs?'
      ),
      options: [
        bt('الشرط الأشد صرامة وهو مواصفة المالك (≤ 200 HBW) ما لم يوافق المالك كتابياً عبر تنازل هندسي رسمي حتى حد الكود 225 HBW', 'The more stringent requirement (Owner Spec ≤ 200 HBW) governs unless formally relaxed via a written Owner Concession down to the 225 HBW Code limit'),
        bt('دائماً يؤخذ الرقم الأكبر لتسهيل العمل على المقاول', 'Always pick the looser limit to ease fabrication'),
        bt('متوسط القيمتين (212.5 HBW)', 'Average the two numbers (212.5 HBW)'),
        bt('يسقط الفحص المخبري تماماً عند أي تعارض', 'Cancel hardness testing whenever documents differ'),
      ],
      correctIndex: 0,
      explanation: bt(
        'المبدأ الحاكم في المشاريع الهندسية هو: "الأكثر تقييداً يطبّق"، حيث تمثل الأكواد الدولية الأرضية الدنيا وتمثل مواصفة المالك التشديد الخاص بالبيئة التشغيلية.',
        'Under contractual engineering precedence, the most stringent stipulation applies; only the Owner can formally waive an Owner-imposed tightening above code floor.'
      ),
    },
    {
      id: 'q_q3arb_3',
      codeReference: 'MDR Audit & ASME Form U-1A Traceability',
      question: bt(
        'أثناء تدقيق ملف تسليم وعاء ضغط (MDR) وقعت شهادة معايرة مقياس الضغط بتاريخ *لاحق* لتاريخ الاختبار الهيدروستاتيكي بـ 48 ساعة. ما القرار القانوني للمفتش المعتمد؟',
        'During final Form U-1A / MDR audit, a pressure-gauge calibration cert is dated 2 days AFTER the recorded hydrotest date. What audit action is mandatory?'
      ),
      options: [
        bt('إيقاف اعتماد U-1A وتجميد الختم؛ حتى تُثبت شهادة المعايرة السابقة سريانها يوم الاختبار أو يُعاد الاختبار الهيدروستاتيكي بمقياس معاير تحت إشراف المفتش', 'Withhold Form U-1A sign-off and stamping until a valid prior calibration cert proving in-date status on test day is produced—or repeat hydrotest cleanly'),
        bt('تعديل تاريخ الاختبار الهيدروستاتيكي يدوياً بقلم حبر ليوافق الشهادة', 'Manually alter the test log date to post-date calibration'),
        bt('حذف شهادة المعايرة من ملف الـ MDR', 'Remove the calibration sheet from the data dossier'),
        bt('تجاهل التواريخ والاعتماد السريع للشحن', 'Approve immediately so vessel can ship'),
      ],
      correctIndex: 0,
      explanation: bt(
        'موثوقية البيانات وسلامة التسلسل الزمني في ملف التسليم MDR خط أحمر لا يمكن تمريره قبل توقيع الـ U-1A أو وضع الختم الرسمي.',
        'Broken chronological calibration proof invalidates test validity and exposes the Authorized Inspector and manufacturer to statutory liability.'
      ),
    },
  ],

  mod_integrity_2_rbi: [
    {
      id: 'q_i2rbi_1',
      codeReference: 'Modified ASME B31G / ERF',
      question: bt(
        'ماذا يخبرك عامل الإصلاح المقدر ERF = MAOP / P_safe عندما تتجاوز قيمته 1.0 (مثلاً ERF = 1.15) لبقعة تآكل في خط أنابيب؟',
        'In pipeline integrity screening under Modified ASME B31G, what does Estimated Repair Factor ERF = MAOP / P_safe > 1.0 (e.g., 1.15) signify?'
      ),
      options: [
        bt('أن ضغط التشغيل الحالي MAOP يتخطى الضغط الآمن المحسوب للبقعة المتآكلة، ما يستوجب تخفيضاً فورياً لضغط التشغيل أو تركيب طوق إصلاح/استبدال عاجل', 'Operating MAOP exceeds the remaining safe pressure capacity of the corroded metal loss—triggering immediate pressure reduction or urgent sleeve/cutout repair'),
        bt('أن الأنبوب أقوى بـ 15% من التصميم الأصلي ولا يحتاج لصيانة', 'Pipe is 15% stronger than design and needs zero monitoring'),
        bt('أن معدل التآكل السنوي يساوي صفراً', 'Annual corrosion rate equals zero'),
        bt('أن الأنبوب مصنوع من التيتانيوم النقي', 'Linepipe alloy is Grade 5 titanium'),
      ],
      correctIndex: 0,
      explanation: bt(
        'عامل ERF ≥ 1.0 هو جرس الإنذار الحرج الذي ينقل خط الأنابيب إلى حالة تدخل أو خفض ضغط لحماية خط النقل من الانفجار.',
        'ERF ≥ 1.0 indicates insufficient burst safety margin under current MAOP, requiring pressure derating or urgent structural reinforcement.'
      ),
    },
    {
      id: 'q_i2rbi_2',
      codeReference: 'ASME B31.8S (Immediate Anomaly Criteria)',
      question: bt(
        'أي عيب تكتشفه الكاشطة الذكية (ILI) على خط غاز حي يُصنّف فوراً كـ "حالة استجابة فورية Immediate Action" وفق ASME B31.8S؟',
        'Which inline-inspection (ILI) anomaly classifies as an IMMEDIATE ACTION condition requiring rapid pressure reduction/excavation per ASME B31.8S?'
      ),
      options: [
        bt('انبعاج مقترن بفقد معدن أو أخدود (Dent with Gouge/Metal Loss) أو تآكل يبلغ عمقه ≥ 80% من سماكة الجدار', 'A dent coincident with mechanical gouging/metal loss, OR any corrosion defect ≥ 80% wall thickness loss'),
        bt('انبعاج أملس بعمق 1% في قاع الأنبوب بعيداً عن أي لحام', 'A smooth 1% plain bottom dent far from any weld'),
        bt('فقد معدن سطحي بعمق 8% على أنبوب سميك ERF = 0.4', '8% shallow external corrosion with ERF = 0.40'),
        bt('فرق لون خفيف في طلاء البولي إيثيلين الخارجي', 'Minor UV fading on exterior polyethylene wrap'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تتركز إجهادات الشد والانحناء في الانبعاج المصحوب بخدش/شقّ أو التآكل ≥ 80%؛ لذا يفرض B31.8S التدخل الفوري وعدم الانتظار.',
        'Coincident gouge-in-dent combinations and deep ≥80% metal loss threaten abrupt brittle or pin-hole blowout under live gas cycling.'
      ),
    },
    {
      id: 'q_i2rbi_3',
      codeReference: 'API Std 1163 (ILI Dig Verification / Unity Plot)',
      question: bt(
        'ما الغرض من رسم مخطط التوافق (Unity Plot) الذي يقارن قراءات عمق الكاشطة الذكية (ILI Predicted) بالقياسات الميدانية الفعلية بعد الحفر (Field Laser/Pit Gauge) وفق API 1163؟',
        'What is the engineering purpose of building an API 1163 Unity Plot comparing ILI-predicted depth against actual field excavation measurements?'
      ),
      options: [
        bt('التحقق من دقة ومعايرة أداة الكاشطة الذكية (Tool Bias & Sizing Uncertainty) وهل يلزم إعادة تصحيح بقية الشذوذات غير المحفورة في التقرير', 'Validating ILI tool sizing bias and tolerance accuracy to determine whether unexcavated anomalies across the pipeline require statistical correction'),
        bt('حساب سعر بيع النفط الخام في الميناء', 'Pricing crude oil cargo deliveries'),
        bt('تحديد عمق حفر البئر المائي المجاور', 'Measuring adjacent water-well depth'),
        bt('معايرة أجهزة فحص الخرسانة بالمطرقة', 'Calibrating concrete rebound hammers'),
      ],
      correctIndex: 0,
      explanation: bt(
        'إذا اكتُشف بالـ Unity Plot أن الكاشطة تقلل تقدير عمق الحفر بـ 10% باستمرار (Under-calling Bias)، يجب إعادة ترقية أولوية عشرات الحفر الأخرى فوراً!',
        'If prove-up digs expose systematic ILI under-sizing bias on the Unity Plot, pipeline integrity engineers must adjust un-dug feature ERFs upward across the entire line.'
      ),
    },
  ],

  mod_integrity_2_rope_ndt: [
    {
      id: 'q_i2rn_1',
      codeReference: 'IRATA ICOP Part 2 (Haul Line vs Personal Lines)',
      question: bt(
        'عند حمل حقيبة PAUT ومضخة اقتران ومستلزمات فحص تزن 26 كجم للعمل المعلق على حبلين، ما الإجراء الأساسي المطلوب وفق IRATA ICOP؟',
        'When hoisting a 26 kg PAUT flaw detector, couplant tank, and scanner aloft on a rope-access rigging mission, what is mandatory per IRATA ICOP?'
      ),
      options: [
        bt('تعليق وتأمين حقيبة المعدات على خط رفع وسحب مستقل تماماً (Independent Haul Line) مع تأمين أدوات اليد بحبال ربط DROPS دون تحميلها على حزام نجاة الفني', 'Suspend heavy gear on an independent Load/Haul Line rather than weighting the technician’s personal harness, while securing hand items with DROPS tethers'),
        bt('ربط 26 كجم مباشرة في حبل أمان الفني الاحتياطي فقط', 'Clip all 26 kg directly onto the personal safety backup device'),
        bt('رفع الجهاز باليدين أثناء النزول بحبل واحد بدون أدوات كبح', 'Hold the 26 kg box in one hand while descending on one rope'),
        bt('إلقاء الأمتعة الثقيلة من الأعلى بحبل منفلت بدون مراقبة', 'Drop equipment bags over the handrail unguided'),
      ],
      correctIndex: 0,
      explanation: bt(
        'توصيات IRATA تحدد حمل المعدات الثقيلة (>10–15 kg) عبر نظام رفع مستقل حتى لا تتجاوز أوزان الصدمة قدرة أجهزة الكبح أثناء الإنقاذ أو السقوط.',
        'Keeping heavy NDE payloads on a dedicated haul line preserves backup device rated arrest loads and frees technician hands for safe twin-rope control.'
      ),
    },
    {
      id: 'q_i2rn_2',
      codeReference: 'IRATA ICOP Cl. 2.8 (Edge & Chemical Hazards)',
      question: bt(
        'ماذا تفعل فوراً إذا انسكب مزيل صدأ حمضي أو مذيب كيميائي مركز على حبل أمان من البولي أميد (Nylon Backup Line) أثناء تنظيف لحام؟',
        'What immediate action is mandatory if acidic scale remover or harsh chemical solvent splashes onto a polyamide (nylon) rope during elevated weld prep?'
      ),
      options: [
        bt('إنزال الفني بأمان، ثم سحب الحبل الملوث وإعدامه نهائياً بالقطع (Quarantine & Destroy) لأن الأحماض تدمر ألياف النايلون من الداخل صامتاً بلا علامة ظاهرية', 'Safely bring down the technician, immediately quarantine and cut/destroy the contaminated rope—acids invisibly degrade polyamide fiber strength'),
        bt('مسح الحبل بقطعة قماش جافة والعمل عليه لسنة قادمة', 'Wipe dry with a rag and continue using it for 12 months'),
        bt('استخدامه كحبل عمل بدلاً من حبل أمان', 'Demote it to Working Line duty only'),
        bt('غسله بالبنزين وتجفيفه فوق لهب مفتوح', 'Wash with gasoline and dry over open flame'),
      ],
      correctIndex: 0,
      explanation: bt(
        'البولي أميد حساس بشدة للأحماض؛ التآكل الكيميائي يدمر المتانة حتى 80% بينما يبدو الغلاف الخارجي سليماً بالعين المجردة.',
        'Polyamide fibers undergo rapid acid hydrolysis that causes catastrophic snap failure well below rated working loads without visible external fraying.'
      ),
    },
    {
      id: 'q_i2rn_3',
      codeReference: 'IEC 60079 (ATEX Zone 1/2) & Rope NDE',
      question: bt(
        'لماذا يجب استخدام أجهزة NDE ومصابيح UV-A معتمدة للانفجار (ATEX Ex) أو الحصول على تصريح عمل ساخن مع مراقبة غاز LEL مستمرة عند الفحص المعلق فوق وحدة غاز عاملة؟',
        'Why are ATEX/Ex-rated NDT electronics or Hot-Work gas monitoring controls required when conducting rope-access MT/UT above live oil/gas piping?'
      ),
      options: [
        bt('لمنع حدوث شرارة كهربائية مُشعِلة من مفاتيح النير المغناطيسي أو البطاريات في جو هيدروكربوني قابل للانفجار، وتفادي احتراق حبال النايلون التي تذوب عند ~250°C', 'Preventing electrical sparks from yokes/batteries igniting flammable hydrocarbon vapor clouds—which would also instantly melt nylon ropes (~250°C melting point)'),
        bt('لزيادة التوهج السطحي للأشعة السينية بدون مصدر', 'To double radiographic gamma strength'),
        bt('لأن أجهزة ATEX تلغي الحاجة إلى حبل الأمان الاحتياطي', 'Because Ex-rated kits replace secondary safety ropes'),
        bt('لتبريد جهاز UT تحت درجة التجمد', 'To refrigerate transducers below freezing'),
      ],
      correctIndex: 0,
      explanation: bt(
        'اجتماع التعليق فوق معدات هيدروكربونية حية وأجهزة غير محمية شررياً يضاعف خطر الحريق ويستدعي تصاريح Zone 1/2 الصارمة وكاشف غاز مستمر.',
        'Operating electrical yokes or unsealed batteries near live vents creates explosive flash risks that instantly sever synthetic access ropes.'
      ),
    },
  ],

  mod_integrity_3_ffs_life: [
    {
      id: 'q_i3ffs_1',
      codeReference: 'API 579-1 Part 9 / BS 7910 FAD Curve',
      question: bt(
        'على مخطط تقييم الفشل (Failure Assessment Diagram - FAD)، ماذا يمثل المحور الرأسي Kr والمحور الأفقي Lr، وأين يجب أن تقع نقطة العيب ليكون مقبولاً؟',
        'On an API 579 Part 9 / BS 7910 Failure Assessment Diagram (FAD), what do axes Kr and Lr represent, and where must a flaw plot to be acceptable?'
      ),
      options: [
        bt('Kr يقيس نسبة اقتراب الكسر الهش (K_I / K_mat) و Lr يقيس نسبة اقتراب الانهيار اللدن (σ_ref / σ_y)، ويجب أن تقع النقطة *أسفل/داخل* منحنى FAD', 'Kr tracks brittle fracture proximity (K_I / K_mat) and Lr tracks plastic collapse proximity (σ_ref / σ_y); the assessed coordinate MUST plot BELOW/INSIDE the FAD curve'),
        bt('يجب أن تقع النقطة فوق المنحنى وبعيداً عنه نحو اليمين لتكون آمنة', 'Safe points must plot well ABOVE/OUTSIDE the curve'),
        bt('Kr يقيس درجة الحرارة بالسيليزيوس و Lr يقيس عدد القفزات الصوتية', 'Kr is Celsius temperature and Lr is UT skip count'),
        bt('منحنى FAD يخص جودة مياه الغلايات فقط', 'FAD applies exclusively to boiler water TDS'),
      ],
      correctIndex: 0,
      explanation: bt(
        'المساحة المحصورة أسفل منحنى FAD تمثل المنطقة الآمنة من الكسر الهش والانهيار اللدن معاً؛ الخروج عنها يفرض تخفيض الحمل أو الإصلاح.',
        'Any (Lr, Kr) pair inside the FAD envelope holds safety margin against both cleavage fracture and plastic ligament yield collapse.'
      ),
    },
    {
      id: 'q_i3ffs_2',
      codeReference: 'API 579 Part 9 / Annex 9D (Residual Stress)',
      question: bt(
        'عند تقييم شقّ في وصلة لحام *غير معالجة حرارياً* (As-Welded) بواسطة ECA، لماذا يُعد إهمال الإجهاد المتبقي (Residual Stress = 0) خطأً قاتلاً؟',
        'When running a crack-like ECA under API 579 Part 9 / BS 7910 on an As-Welded seam, why is assuming zero residual stress critically non-conservative?'
      ),
      options: [
        bt('لأن الوصلات غير المعالجة تحتوي إجهادات شد متبقية قد تبلغ مقاومة خضوع اللحام نفسه فتضاعف قيمة Kr وتدفع النقطة خارج منحنى الأمان FAD نحو كسر هش مفاجئ', 'Because As-Welded joints harbor yield-scale residual tensile stresses that dramatically inflate total K_I and Kr, frequently pushing points past the FAD boundary'),
        bt('لأن الإجهاد المتبقي يضغط على الشقّ فيغلقه دائماً', 'Because residual tension always clamps cracks shut safely'),
        bt('لأن الوصلات غير المعالجة لا يمكن قياسها بالـ PAUT', 'Because As-Welded joints are invisible to PAUT'),
        bt('لأن الكود يحظر إدخال الإجهاد المتبقي في الحساب', 'Because BS 7910 prohibits secondary stresses in equations'),
      ],
      correctIndex: 0,
      explanation: bt(
        'مقاومة الكسر في الوصلات الملحومة يقودها مجموع الإجهاد الأساسي من الضغط + الإجهاد الثانوي المتبقي من التصلب الحراري للحام.',
        'Crack driving force depends on primary pressure plus secondary weld residual stress; omitting σ_res hides catastrophic brittle fracture exposure.'
      ),
    },
    {
      id: 'q_i3ffs_3',
      codeReference: 'Paris Crack Growth Law & Life Extension',
      question: bt(
        'كيف تُدمج نتائج فحوصات PAUT/TOFD مع قانون باريس لنمو الشقّ بالكلال (da/dN = C·ΔK^m) في برامج تمديد عمر المنشآت المتقادمة؟',
        'How are verified PAUT/TOFD crack-sizing data integrated into Paris Law fatigue curves (da/dN = C·ΔK^m) for Life Extension programs?'
      ),
      options: [
        bt('تحديد أقصى حجم شقّ ابتدائي (سواء مرصود أو عند حد الكشف a₉₀/₉₅) ثم حساب عدد دورات التشغيل اللازمة لنموه نحو الحجم الحرج لفرض فترة فحص دوري بنصف الزمن المتبقي قبل الانهيار', 'Establishing initial flaw height (actual TOFD size or a₉₀/₉₅ POD ceiling) and integrating cycles to critical FAD size to fix safe periodic re-inspection intervals'),
        bt('لإلغاء جميع الفحوصات طوال عمر التمديد لمدة 50 سنة', 'To waive all inspections across a 50-year life extension'),
        bt('لرفع ضغط التشغيل فوق ضغط الاختبار الهيدروستاتيكي', 'To push MAWP above hydrotest pressure'),
        bt('لتحويل الكلال الدوري إلى تآكل جلفاني ثابت', 'To turn cyclic fatigue into static uniform wear'),
      ],
      correctIndex: 0,
      explanation: bt(
        'في مرحلة Late-Life Extension فوق 25 سنة، تضبط حسابات ECA الدقيقة توقيت تكرار فحوصات الـ PAUT الدورية بحيث يُرصد أي نمو للشقّ قبل بلوغ النقطة الحرجة.',
        'Integrating TOFD/POD sizing with Paris-law crack growth sets engineering-defensible inspection frequencies during late-life asset extension.'
      ),
    },
  ],

  mod_integrity_3_irata_l3: [
    {
      id: 'q_i3l3_1',
      codeReference: 'IRATA ICOP Cl. 2.11 (Suspension Trauma & Rescue)',
      question: bt(
        'ما العيب القاتل في خطة إنقاذ طوارئ للعمل بالحبال داخل برج مغلق بارتفاع 45 متراً تنص على "الاعتماد على سيارة إسعاف وإطفاء خارجية تصل خلال 15–20 دقيقة"؟',
        'Why must an IRATA Level 3 reject any rope-access RAMS rescue plan relying on external emergency services (15–20 min ETA) for a 45 m column NDT job?'
      ),
      options: [
        bt('بسبب سباق الدقائق ضد صدمة التعلق (Suspension Trauma) التي قد تقتل المصاب المغمى عليه خلال 10–20 دقيقة واستحالة وصول سلالم الإطفاء لداخل برج مغلق؛ يلزم تواجد نظام إنقاذ داخلي فوري من الفريق نفسه', 'Suspension trauma can prove fatal within 10–20 minutes and external aerial ladders cannot reach inside enclosed columns—IRATA mandates pre-rigged immediate internal team rescue capability'),
        bt('لأن سيارة الإطفاء لا تعمل يوم الجمعة فقط', 'Because municipal trucks operate only on weekdays'),
        bt('الخطة مقبولة لأن 20 دقيقة زمن سريع كافٍ', 'Plan is valid because 20 min is amply fast'),
        bt('يكفي ربط صافرة في خوذة الفني المصاب', 'A helmet safety whistle replaces rescue rigging'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الاعتماد على الدفاع المدني الخارجي يخالف جوهر IRATA ICOP 2.11؛ يجب تدريب وتجهيز الفريق الفعلي فوق البرج لإنقاذ المصاب في غضون دقائق.',
        'Suspension trauma rapidly reduces cerebral venous return; live self-sufficient team rescue capability on-rope is the core mandate of IRATA ICOP.'
      ),
    },
    {
      id: 'q_i3l3_2',
      codeReference: 'UK LOLER Reg 9 / Statutory Thorough Examination',
      question: bt(
        'كم تبلغ المدة القانونية القصوى بين الفحوصات المعمّقة الموثقة (Thorough Examinations) لأحزمة وحبال وأجهزة الوصول بالحبال المستخدمة لرفع وتعليق الأفراد وفق لوائح LOLER و IRATA؟',
        'Under UK LOLER statutory regulations and IRATA ICOP, what is the maximum interval between documented Thorough Examinations for human-suspension rope access PPE?'
      ),
      options: [
        bt('كل 6 أشهر كحد أقصى (أو فوراً بعد أي حادث سقوط/صدمة أو تلف محتمل)', 'Every 6 months maximum (plus immediately following any exceptional event, shock fall arrest, or suspected chemical/heat exposure)'),
        bt('كل 5 سنوات فقط', 'Every 5 years'),
        bt('مرة واحدة عند الشراء من المتجر طوال العمر', 'Once at purchase for the entire lifetime'),
        bt('كل 3 سنوات للحبال و 10 سنوات للأحزمة', '3 years for ropes and 10 years for harnesses'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تفرض لوائح LOLER فحصاً مفصلاً مسجلاً كل ≤ 6 أشهر لمعدات حمل الأفراد بواسطة شخص كفء مستقل، إضافةً للفحص البصري قبل كل استخدام يومي.',
        'Equipment supporting suspended persons mandates 6-month LOLER Thorough Examinations alongside pre-use daily checks and instant retirement after fall loads.'
      ),
    },
    {
      id: 'q_i3l3_3',
      codeReference: 'IRATA ICOP Part 2 / Dynamic Shock Load Retirement',
      question: bt(
        'سقط فني لمسافة 1.2 متر وتوقّف بأمان على جهاز إيقاف السقوط Backup Device دون أي خدش ظاهر على الجهاز أو الحبل عند الفحص بالعين. ما مصير هذه المعدات؟',
        'A backup fall-arrest device and rope safely arrest a 1.2 m technician fall, showing zero visible scuffs or cracks afterward. What disposition applies?'
      ),
      options: [
        bt('عزل فوري عن العمل (Quarantine out of service) لإعدام الحبل وإحالة الجهاز للفحص الهندسي المعتمد/المصنّع أو الإتلاف، وعدم إعادته بالمعاينة البصرية فقط أبداً', 'Quarantine both immediately out of service for formal retirement/destruction or OEM certified inspection—NEVER return shock-loaded gear to service on visual check alone'),
        bt('مسح التراب عنها وإعادة استخدامها في نفس المساء', 'Dust them off and reuse immediately that afternoon'),
        bt('استخدامها لحمل 200 كجم في اليوم التالي لاختبارها ميدانياً', 'Field drop-test with 200 kg concrete weight before reuse'),
        bt('طلاء الجهاز لإخفاء أي علامة خفية', 'Spray-paint over the cam to seal micro-cracks'),
      ],
      correctIndex: 0,
      explanation: bt(
        'قد تُحدِث الصدمات الديناميكية إجهاداً لدناً دقيقاً في أجزاء الألمنيوم أو إتلافاً لألياف النواة الداخلية للنايلون دون أثر خارجي؛ العزل والإتلاف أو التقييم المعملي إلزامي.',
        'Dynamic fall shock causes invisible internal core-fiber strain and micro-yielding inside metallic cams; immediate withdrawal prevents subsequent catastrophic failure.'
      ),
    },
  ],
};
