import type { BookPage, NdtTextbook } from './ndeTextbooksData';

/**
 * Academic university-grade expansion pages for INSCO NDT Textbooks.
 * Covers Priority 1 mathematical derivations, worked examples, calibration/imaging,
 * radiation safety, and end-of-chapter assessments without fabricating code clause numbers.
 */
export const ACADEMIC_EXPANSION_PAGES: Partial<Record<NdtTextbook['id'], Omit<BookPage, 'pageNumber'>[]>> = {
  'book-ut': [
    {
      chapterTitleAr: 'الفصل السادس: خصائص الحزمة الصوتية والتوهين',
      chapterTitleEn: 'Chapter 6: Sound Beam Characteristics & Attenuation',
      pageTitleAr: 'المجال القريب والبعيد (Near Field & Far Field) وانتشار الحزمة',
      pageTitleEn: 'Near Field, Far Field & Beam Spread Calculations',
      contentAr:
        'أهداف التعلم: فهم توزيع الضغط الصوتي أمام المجس، وحساب طول المجال القريب وزاوية انتشار الحزمة.\n\n' +
        'ينقسم المجال الصوتي المنبعث من المجس إلى منطقتين رئيسيتين:\n' +
        '1) المجال القريب (Near Field / Fresnel Zone): منطقة تتداخل فيها الموجات الصادرة من نقاط مختلفة على سطح البلورة، مما يسبب قممًا وقيعانًا في شدة الصوت، لذا يُفضل تجنب تقييم العيوب الحرجية داخلها قدر الإمكان.\n' +
        '2) المجال البعيد (Far Field / Fraunhofer Zone): منطقة يتناقص فيها الضغط الصوتي بانتظام مع المسافة وفق قانون التربيع العكسي، وتبدأ الحزمة بالانتشار بزاوية محددة.\n\n' +
        'مثال محلول: مجس قطره D = 12 mm وتردده f = 4 MHz يُستخدم في فحص الصلب (سرعة الموجة الطولية v = 5900 m/s = 5.9 mm/μs).\n' +
        '• الطول الموجي: λ = v / f = 5.9 / 4 = 1.475 mm.\n' +
        '• طول المجال القريب: N = D² / (4λ) = 144 / (4 × 1.475) ≈ 24.4 mm.\n' +
        '• نصف زاوية انتشار الحزمة (عند −6 dB): sin(θ) = 1.22 × λ / D = 1.22 × 1.475 / 12 ≈ 0.15 → θ ≈ 8.6°.',
      contentEn:
        'Learning Objectives: Understand acoustic pressure distribution in front of a transducer and calculate Near Field length and Beam Spread angle.\n\n' +
        'The ultrasonic beam from a flat circular transducer consists of two zones:\n' +
        '1) Near Field (Fresnel Zone): Constructive and destructive interference creates amplitude fluctuations, making amplitude-based defect sizing unreliable inside N.\n' +
        '2) Far Field (Fraunhofer Zone): Pressure decays smoothly with distance and the beam diverges at a predictable spread angle.\n\n' +
        'Worked Example: A 12 mm diameter, 4 MHz probe on carbon steel (longitudinal velocity v = 5900 m/s = 5.9 mm/μs):\n' +
        '• Wavelength: λ = v / f = 5.9 / 4 = 1.475 mm.\n' +
        '• Near Field length: N = D² / (4λ) = 144 / (4 × 1.475) ≈ 24.4 mm.\n' +
        '• Half-angle beam spread (−6 dB): sin(θ) = 1.22 × λ / D = 1.22 × 1.475 / 12 ≈ 0.15 → θ ≈ 8.6°.',
      keyPointsAr: [
        'يزداد طول المجال القريب N بزيادة قطر المجس D أو التردد f.',
        'يقل انتشار الحزمة (تحسن الدقة الجانبية) بزيادة التردد أو قطر المجس.',
        'التوهين الصوتي (Attenuation) ينتج عن الامتصاص (Absorption) والتشتت (Scattering) عند حدود الحبيبات.'
      ],
      keyPointsEn: [
        'Near field length N increases with larger transducer diameter D or higher frequency f.',
        'Beam spread decreases (better lateral resolution) at higher frequencies or larger diameters.',
        'Acoustic attenuation combines absorption and grain-boundary scattering.'
      ],
      formula: {
        latex: 'N = \\frac{D^2}{4\\lambda} = \\frac{D^2 f}{4v}, \\qquad \\sin(\\theta) = 1.22\\frac{\\lambda}{D}',
        descriptionAr: 'معادلة طول المجال القريب N ونصف زاوية انتشار الحزمة θ (حيث D القطر، λ الطول الموجي، f التردد، v سرعة الصوت).',
        descriptionEn: 'Near field length N and half-angle beam spread θ (D = element diameter, λ = wavelength, f = frequency, v = acoustic velocity).'
      },
      quizQuestion: {
        questionAr: 'إذا تضاعف تردد مجس الموجات فوق الصوتية مع ثبات القطر وسرعة الصوت في المادة، فماذا يحدث لطول المجال القريب N؟',
        questionEn: 'If the transducer frequency doubles while diameter and material velocity remain constant, what happens to the Near Field length N?',
        optionsAr: ['يقل إلى النصف', 'يتضاعف', 'يبقى ثابتًا', 'يزداد أربع مرات'],
        optionsEn: ['Halves', 'Doubles', 'Remains constant', 'Quadruples'],
        correctIndex: 1,
        explanationAr: 'بما أن N = D²f / (4v)، فإن N يتناسب طرديًا مع التردد f؛ لذا يتضاعف عند مضاعفة التردد.',
        explanationEn: 'Since N = D²f / (4v), N is directly proportional to frequency f, so it doubles.'
      }
    },
    {
      chapterTitleAr: 'الفصل السابع: المعايرة ومنحنيات تقييم العيوب',
      chapterTitleEn: 'Chapter 7: Calibration Blocks & Sizing Curves (DAC / TCG / DGS)',
      pageTitleAr: 'قوالب المعايرة ومنحنيات DAC وTCG وDGS وتفسير الشاشات',
      pageTitleEn: 'Calibration Blocks, DAC/TCG/DGS & A/B/C-Scan Interpretation',
      contentAr:
        'أهداف التعلم: التمييز بين قوالب المعايرة القياسية وطرق تعويض المسافة والسعة (DAC / TCG / DGS)، وتفسير عروض A-Scan وB-Scan وC-Scan.\n\n' +
        '• قوالب المعايرة (Calibration Blocks): مثل IIW V1 وV2 وقوالب الثقوب الجانبية (SDH) والفتحات (Notches)، وتُستخدم لضبط سرعة الصوت، ونقطة خروج الحزمة (Index Point)، وزاوية الانكسار الفعلية، والحساسية المرجعية.\n' +
        '• منحنى DAC (Distance Amplitude Correction): يربط قمم الصدى لعاكسات متماثلة (مثل SDH) على أعماق مختلفة لتعويض التوهين وانتشار الحزمة.\n' +
        '• منحنى TCG (Time Corrected Gain): يرفع كسب الجهاز إلكترونيًا مع الزمن لتظهر العاكسات المتساوية بنفس الارتفاع على الشاشة.\n' +
        '• طريقة DGS (Distance Gain Size): تقارن صدى العيب بصدى مرجعي لتقدير الحجم المكافئ لعاكس قرصي مسطح (FBH).\n' +
        '• عروض الفحص: A-Scan (السعة مقابل الزمن/المسافة)، B-Scan (مقطع عرضي ثنائي الأبعاد للعمق)، C-Scan (خريطة إسقاط أفقي ثنائية الأبعاد للعيوب).',
      contentEn:
        'Learning Objectives: Distinguish standard calibration blocks, distance-amplitude compensation methods (DAC/TCG/DGS), and A/B/C-Scan displays.\n\n' +
        '• Calibration Blocks: IIW V1/V2, Side-Drilled Holes (SDH), and reference notches verify velocity, probe index point, actual refracted angle, and reference sensitivity.\n' +
        '• DAC (Distance Amplitude Correction): Plots echo peaks from identical reflectors at increasing depths to compensate for attenuation and beam spread.\n' +
        '• TCG (Time Corrected Gain): Electronically increases gain with time-of-flight so equal reflectors appear at equal screen height.\n' +
        '• DGS (Distance Gain Size): Estimates equivalent flat-bottom hole (FBH) size by comparing defect echo to a reference echo.\n' +
        '• Scan Displays: A-Scan (amplitude vs. time/path), B-Scan (cross-sectional depth view), C-Scan (plan-view defect map).',
      keyPointsAr: [
        'يجب التمييز بين الإشارات الحقيقية (Relevant) والإشارات الهندسية (Non-relevant) مثل صدى جذر اللحام أو تغير السماكة.',
        'الفحص بالتماس (Contact) يتطلب مادة رابطة (Couplant)، بينما الفحص بالغمر (Immersion) يوفر اقترانًا ثابتًا وسرعة مسح أعلى.',
        'توثيق تقرير UT يشمل: بيانات المجس والزاوية، قالب المعايرة، مستوى الحساسية (dB)، موقع العيب وطوله وتقييمه.'
      ],
      keyPointsEn: [
        'Distinguish relevant flaw echoes from geometric non-relevant indications (e.g., weld root geometry or thickness transitions).',
        'Contact testing requires couplant; immersion testing provides uniform coupling and automated scanning.',
        'A complete UT report records probe/angle, calibration block, reference gain (dB), flaw coordinates, length, and disposition.'
      ],
      quizQuestion: {
        questionAr: 'ما الفائدة الرئيسية من استخدام منحنى DAC في فحص اللحامات بالموجات فوق الصوتية؟',
        questionEn: 'What is the primary purpose of a DAC curve in ultrasonic weld inspection?',
        optionsAr: [
          'تغيير تردد المجس تلقائيًا',
          'تعويض انخفاض السعة الناتج عن المسافة والتوهين',
          'إلغاء الحاجة إلى مادة رابطة (Couplant)',
          'تحويل الموجة الطولية إلى أشعة سينية'
        ],
        optionsEn: [
          'Automatically changing probe frequency',
          'Compensating for amplitude drop due to sound path distance and attenuation',
          'Eliminating the need for couplant',
          'Converting longitudinal waves into X-rays'
        ],
        correctIndex: 1,
        explanationAr: 'منحنى DAC يعوّض فقدان السعة مع زيادة المسافة الصوتية نتيجة انتشار الحزمة والتوهين.',
        explanationEn: 'DAC compensates for amplitude loss over distance caused by beam spread and attenuation.'
      }
    }
  ],
  'book-rt': [
    {
      chapterTitleAr: 'الفصل الخامس: فيزياء التفاعل الإشعاعي وحسابات جودة الصورة',
      chapterTitleEn: 'Chapter 5: Radiation Interaction & Image Quality Calculations',
      pageTitleAr: 'تفاعل الإشعاع مع المادة وعدم الوضوح الهندسي (Geometric Unsharpness)',
      pageTitleEn: 'Radiation Interaction Mechanisms & Geometric Unsharpness (Ug)',
      contentAr:
        'أهداف التعلم: فهم آليات تفاعل الفوتونات مع المادة، وحساب عدم الوضوح الهندسي Ug، واختيار مؤشرات جودة الصورة (IQI).\n\n' +
        'يتفاعل الإشعاع المؤين مع المادة عبر ثلاث آليات رئيسية تعتمد على طاقة الفوتون والعدد الذري للمادة (Z):\n' +
        '1) التأثير الكهروضوئي (Photoelectric Effect): يسود عند الطاقات المنخفضة ويزداد بقوة مع Z، وهو المسؤول عن التباين الجيد.\n' +
        '2) تشتت كومبتون (Compton Scattering): يسود في الطاقات المتوسطة المستخدمة صناعيًا ويسبب ضبابية تقلل التباين.\n' +
        '3) إنتاج الأزواج (Pair Production): يحدث فقط عند طاقات تفوق 1.022 MeV.\n\n' +
        'مثال محلول (حساب Ug): مصدر إشعاعي قطره الفعال F = 2.0 mm، والمسافة من المصدر إلى الجسم d = 600 mm، وسماكة العينة t = 25 mm:\n' +
        '• Ug = (F × t) / d = (2.0 × 25) / 600 = 0.083 mm.',
      contentEn:
        'Learning Objectives: Understand photon-matter interactions, calculate geometric unsharpness Ug, and select Image Quality Indicators (IQI).\n\n' +
        'Ionizing photons interact with matter via three primary mechanisms:\n' +
        '1) Photoelectric Effect: Dominates at low energies and high atomic number Z, enhancing radiographic contrast.\n' +
        '2) Compton Scattering: Dominates at typical industrial energies and creates scatter fog that reduces contrast.\n' +
        '3) Pair Production: Occurs only above 1.022 MeV.\n\n' +
        'Worked Example (Ug): Effective focal spot F = 2.0 mm, source-to-object distance d = 600 mm, specimen thickness t = 25 mm:\n' +
        '• Ug = (F × t) / d = (2.0 × 25) / 600 = 0.083 mm.',
      keyPointsAr: [
        'مؤشرات جودة الصورة (IQI) تنقسم إلى نوع الأسلاك (Wire-type) ونوع الثقوب (Hole-type) لقياس حساسية الصورة.',
        'العيوب الحجمية (مثل المسامية والخبث) تظهر بحدود واضحة مقارنة بالعيوب المستوية (مثل الشروخ) التي تعتمد على زاوية الإشعاع.',
        'التصوير الرقمي (DR/CR) يستبدل الفيلم التقليدي بكواشف رقمية مع الحفاظ على مبادئ Ug والتباين.'
      ],
      keyPointsEn: [
        'Image Quality Indicators (Wire-type and Hole-type IQIs) verify radiographic sensitivity.',
        'Volumetric discontinuities (porosity, slag) are less orientation-dependent than planar cracks.',
        'Digital & Computed Radiography (DR/CR) replace film while preserving Ug and contrast physics.'
      ],
      formula: {
        latex: 'U_g = \\frac{F \\cdot t}{d}, \\qquad I = I_0 e^{-\\mu x}',
        descriptionAr: 'معادلة عدم الوضوح الهندسي Ug وقانون التوهين الأسي للإشعاع (حيث μ معامل التوهين الخطي وx السماكة).',
        descriptionEn: 'Geometric unsharpness Ug and exponential attenuation law (μ = linear attenuation coefficient, x = thickness).'
      },
      quizQuestion: {
        questionAr: 'كيف يمكن تقليل عدم الوضوح الهندسي (Ug) في الصورة الإشعاعية؟',
        questionEn: 'How can geometric unsharpness (Ug) be reduced in a radiograph?',
        optionsAr: [
          'زيادة المسافة بين المصدر والعينة (d) أو تصغير البقعة البؤرية (F)',
          'تقليل المسافة بين المصدر والعينة',
          'زيادة حجم البقعة البؤرية',
          'إزالة مؤشر جودة الصورة IQI'
        ],
        optionsEn: [
          'Increasing source-to-object distance (d) or using a smaller focal spot (F)',
          'Decreasing source-to-object distance',
          'Increasing focal spot size',
          'Removing the IQI'
        ],
        correctIndex: 0,
        explanationAr: 'من العلاقة Ug = (F × t) / d، يقل Ug بزيادة d أو تقليل F.',
        explanationEn: 'From Ug = (F × t) / d, increasing d or decreasing F reduces Ug.'
      }
    },
    {
      chapterTitleAr: 'الفصل السادس: السلامة الإشعاعية وإجراءات الطوارئ',
      chapterTitleEn: 'Chapter 6: Radiation Safety & Emergency Procedures',
      pageTitleAr: 'مبادئ ALARA والتحكم في الجرعة ومسؤوليات الطوارئ',
      pageTitleEn: 'ALARA Principles, Dose Control & Emergency Response',
      contentAr:
        'أهداف التعلم: تطبيق مبادئ الوقاية من الإشعاع (الزمن، المسافة، التدريع)، وحساب قانون التربيع العكسي، ومعرفة إجراءات الطوارئ.\n\n' +
        '• مبدأ ALARA (As Low As Reasonably Achievable): تقليل التعرض الإشعاعي لأدنى حد ممكن عمليًا عبر ثلاثة عناصر:\n' +
        '  1) تقليل زمن التعرض (Time).\n' +
        '  2) زيادة المسافة عن المصدر (Distance) وفق قانون التربيع العكسي.\n' +
        '  3) استخدام التدريع المناسب (Shielding) مثل الرصاص والخرسانة.\n' +
        '• أجهزة القياس: مقياس المسح الإشعاعي (Survey Meter) لقياس معدل الجرعة في الموقع، ومقياس الجرعة الشخصي (TLD / Pocket Dosimeter).\n' +
        '• إجراءات الطوارئ: عند تعذر إرجاع المصدر المشع، يجب إخلاء المنطقة فورًا، وتأمين الحواجز، وقياس الحدود الآمنة، وإبلاغ مسؤول الوقاية من الإشعاع (RSO) دون لمس المصدر.',
      contentEn:
        'Learning Objectives: Apply Time-Distance-Shielding principles, inverse-square law calculations, and emergency response protocols.\n\n' +
        '• ALARA Principle (As Low As Reasonably Achievable): Minimize dose via:\n' +
        '  1) Minimizing exposure Time.\n' +
        '  2) Maximizing Distance (Inverse Square Law).\n' +
        '  3) Using appropriate Shielding (lead, steel, concrete).\n' +
        '• Monitoring: Calibrated survey meters for area dose rates and personal dosimeters (TLD / pocket dosimeter) for cumulative dose.\n' +
        '• Emergency Response: If a source fails to retract, evacuate and barricade the area, establish safe perimeter dose rates, and notify the Radiation Safety Officer (RSO) immediately — never handle an unshielded source.',
      keyPointsAr: [
        'مضاعفة المسافة عن المصدر النقطي تقلل شدة الإشعاع إلى الربع.',
        'لا يجوز دخول منطقة الإشعاع دون جهاز مسح إشعاعي معاير ومقياس جرعة شخصي.',
        'مسؤول الوقاية الإشعاعية (RSO) هو الجهة المختصة بإدارة حوادث المصادر المشعة.'
      ],
      keyPointsEn: [
        'Doubling the distance from a point source reduces dose rate to one-fourth.',
        'Never enter a radiation area without a calibrated survey meter and personal dosimeter.',
        'The Radiation Safety Officer (RSO) directs all source-retrieval and emergency actions.'
      ],
      formula: {
        latex: 'I_1 d_1^2 = I_2 d_2^2',
        descriptionAr: 'قانون التربيع العكسي لحساب معدل الجرعة الإشعاعية I عند المسافة d من مصدر نقطي.',
        descriptionEn: 'Inverse Square Law relating radiation intensity/dose rate I and distance d from a point source.'
      }
    }
  ],
  'book-pt': [
    {
      chapterTitleAr: 'الفصل الخامس: تصنيف السوائل النافذة والمطورات وتفسير الدلالات',
      chapterTitleEn: 'Chapter 5: Penetrant Classification, Developers & Indication Evaluation',
      pageTitleAr: 'طرق الإزالة والمطورات وزمن الاختراق وتصنيف الدلالات',
      pageTitleEn: 'Removal Methods, Developers, Dwell Time & Indication Types',
      contentAr:
        'أهداف التعلم: التمييز بين طرق إزالة السائل النافذ، واختيار المطور المناسب، وتقييم الدلالات الحقيقية وغير الحقيقية.\n\n' +
        '• تصنيف السوائل النافذة حسب طريقة الإزالة:\n' +
        '  1) قابل للغسل بالماء (Water Washable - Method A): يحتوي على مستحلب ذاتي؛ سريع ومناسب للأسطح الخشنة.\n' +
        '  2) مستحلب لاحقًا (Post-Emulsifiable - Method B/D): يتطلب تطبيق مستحلب قبل الغسل؛ يوفر حساسية عالية للعيوب الدقيقة.\n' +
        '  3) قابل للإزالة بالمذيب (Solvent Removable - Method C): مناسب للفحص الموضعي الميداني.\n' +
        '• السائل الفلوري (Fluorescent) مقابل المرئي (Visible): الفلوري يُفحص تحت الأشعة فوق البنفسجية (UV-A) في غرفة مظلمة ويوفر تباينًا وحساسية أعلى.\n' +
        '• المطورات (Developers): الجاف (Dry Powder)، المائي المعلق/الذائب، وغير المائي الرطب (Non-aqueous Wet) الذي يُعد الأكثر حساسية.\n' +
        '• الدلالات: حقيقية (Relevant) ناتجة عن عيوب، غير حقيقية (Non-relevant) ناتجة عن هندسة القطعة، وزائفة (False) ناتجة عن تلوث أو سوء تنظيف.',
      contentEn:
        'Learning Objectives: Distinguish penetrant removal methods, select developers, and classify relevant, non-relevant, and false indications.\n\n' +
        '• Penetrant Removal Methods:\n' +
        '  1) Water Washable (Method A): Self-emulsifying; fast and suited for rough surfaces.\n' +
        '  2) Post-Emulsifiable (Method B/D): Requires a separate emulsifier step; high sensitivity for tight cracks.\n' +
        '  3) Solvent Removable (Method C): Ideal for localized field inspection.\n' +
        '• Fluorescent vs. Visible: Fluorescent penetrants viewed under UV-A in a darkened booth offer superior contrast and sensitivity.\n' +
        '• Developers: Dry powder, water-soluble/suspendable, and non-aqueous wet developer (highest sensitivity).\n' +
        '• Indications: Relevant (actual discontinuities), Non-relevant (geometry), and False (contamination or poor wash).',
      keyPointsAr: [
        'تجهيز السطح وتنظيفه قبل الفحص شرط أساسي؛ وجود زيوت أو طلاء يمنع دخول السائل النافذ.',
        'درجة الحرارة المنخفضة تزيد اللزوجة وتطيل زمن الاختراق، والحرارة المرتفعة تسرّع التبخر.',
        'زمن الاختراق (Dwell Time) وزمن التطوير (Development Time) يجب الالتزام بهما وفق الإجراء المعتمد.'
      ],
      keyPointsEn: [
        'Thorough pre-cleaning is mandatory; oil, scale, or paint blocks capillary entry.',
        'Low temperatures increase viscosity and require longer dwell; high temperatures accelerate evaporation.',
        'Both dwell time and development time must follow the qualified procedure.'
      ],
      quizQuestion: {
        questionAr: 'أي نوع من المطورات يوفر عادةً أعلى حساسية للكشف عن الشروخ الدقيقة في الفحص بالسوائل النافذة؟',
        questionEn: 'Which developer type typically provides the highest sensitivity for tight cracks in PT?',
        optionsAr: ['المطور الجاف', 'المطور غير المائي الرطب (Non-aqueous Wet)', 'الماء النقي', 'الهواء المضغوط'],
        optionsEn: ['Dry powder', 'Non-aqueous wet developer', 'Plain water', 'Compressed air'],
        correctIndex: 1,
        explanationAr: 'المطور غير المائي الرطب يمتص السائل بقوة ويكوّن طبقة رقيقة متجانسة تعطي أعلى حساسية.',
        explanationEn: 'Non-aqueous wet developer provides strong capillary draw and a uniform thin film for maximum sensitivity.'
      }
    }
  ],
  'book-mt': [
    {
      chapterTitleAr: 'الفصل الخامس: منحنى B-H وطرق المغنطة وإزالة المغنطة',
      chapterTitleEn: 'Chapter 5: B-H Hysteresis, Magnetization Modes & Demagnetization',
      pageTitleAr: 'منحنى التخلف المغناطيسي، التيار المتردد والمستمر، والتحقق من الحساسية',
      pageTitleEn: 'B-H Curve, AC vs DC, Longitudinal/Circular Fields & Sensitivity Verification',
      contentAr:
        'أهداف التعلم: تحليل منحنى B-H، واختيار نوع التيار واتجاه المجال المغناطيسي، وإجراء إزالة المغنطة.\n\n' +
        '• منحنى B-H والتخلف المغناطيسي (Hysteresis): يربط شدة المجال المغناطيسي H بكثافة الفيض B، ويوضح النفاذية (μ)، والتشبع (Saturation)، والمغناطيسية المتبقية (Retentivity).\n' +
        '• التيار المتردد (AC) مقابل المستمر (DC / HWDC): يتركز AC على السطح بسبب التأثير القشري (Skin Effect) مما يجعله مثاليًا للعيوب السطحية، بينما يخترق DC الأعماق لاكتشاف العيوب تحت السطحية.\n' +
        '• اتجاه المجال: المجال الطولي (Coil / Yoke) يكشف العيوب العرضية، والمجال الدائري (Head Shot / Prods) يكشف العيوب الطولية — يجب أن يتعامد الفيض مع العيب.\n' +
        '• التحقق من الحساسية: باستخدام مؤشر الشرائح (Pie Gauge) أو شرائح QQI أو حلقة Ketos.\n' +
        '• إزالة المغنطة (Demagnetization): تُجرى بتعريض القطعة لمجال متردد متناقص السعة وقياس المجال المتبقي بمقياس Gaussmeter.',
      contentEn:
        'Learning Objectives: Interpret the B-H hysteresis loop, select current type and field direction, and perform demagnetization.\n\n' +
        '• B-H Hysteresis Loop: Relates magnetizing force H to flux density B, defining permeability (μ), saturation, and retentivity.\n' +
        '• AC vs. DC / HWDC: AC concentrates at the surface (skin effect) for maximum surface-crack sensitivity; DC penetrates deeper for subsurface discontinuities.\n' +
        '• Field Orientation: Longitudinal fields (coil/yoke) detect transverse flaws; circular fields (head shot/prods) detect longitudinal flaws — flux must intersect the flaw.\n' +
        '• Sensitivity Verification: Verified with Pie Gauge, QQI shims, or Ketos ring.\n' +
        '• Demagnetization: Achieved by applying an alternating decaying field and verifying residual magnetism with a Gaussmeter.',
      keyPointsAr: [
        'الجسيمات الرطبة الفلورية توفر أعلى حساسية للعيوب الدقيقة مقارنة بالجسيمات الجافة.',
        'سمك الطلاء غير الموصل يقلل حساسية الفحص كلما زاد السمك.',
        'يجب فحص القطعة في اتجاهين متعامدين (0° و90°) لضمان كشف جميع اتجاهات العيوب.'
      ],
      keyPointsEn: [
        'Wet fluorescent particles provide higher sensitivity for fine cracks than dry powder.',
        'Thick non-conductive coatings reduce flux leakage and inspection sensitivity.',
        'Inspect in two perpendicular directions (0° and 90°) to detect flaws of any orientation.'
      ],
      quizQuestion: {
        questionAr: 'لماذا يُفضّل التيار المتردد (AC) للكشف عن الشروخ السطحية الدقيقة في الفحص بالجسيمات المغناطيسية؟',
        questionEn: 'Why is alternating current (AC) preferred for detecting fine surface cracks in MT?',
        optionsAr: [
          'لأنه يخترق أعماقًا كبيرة جدًا',
          'بسبب التأثير القشري (Skin Effect) الذي يركز الفيض على السطح',
          'لأنه لا يحتاج إلى جسيمات مغناطيسية',
          'لأنه يعمل على المواد غير المغناطيسية'
        ],
        optionsEn: [
          'Because it penetrates very deeply',
          'Due to the skin effect concentrating magnetic flux at the surface',
          'Because it eliminates magnetic particles',
          'Because it works on non-ferromagnetic alloys'
        ],
        correctIndex: 1,
        explanationAr: 'التأثير القشري للتيار المتردد يركز التيار والفيض المغناطيسي قرب السطح مما يرفع حساسية كشف الشروخ السطحية.',
        explanationEn: 'The AC skin effect concentrates current and magnetic flux near the surface, maximizing surface-crack sensitivity.'
      }
    }
  ],
  'book-et': [
    {
      chapterTitleAr: 'الفصل الخامس: عمق الاختراق ومستوى الممانعة وتطبيقات الفحص',
      chapterTitleEn: 'Chapter 5: Skin Depth, Impedance Plane & Tube Inspection',
      pageTitleAr: 'اشتقاق عمق الاختراق القياسي، تحليل الطور، وتأثير Lift-off وFill Factor',
      pageTitleEn: 'Standard Depth of Penetration, Phase Analysis, Lift-off & Fill Factor',
      contentAr:
        'أهداف التعلم: حساب عمق الاختراق القياسي، وتحليل إشارات مستوى الممانعة، وفهم العوامل المؤثرة في فحص الأنابيب.\n\n' +
        '• عمق الاختراق القياسي (δ): هو العمق الذي تنخفض عنده كثافة التيارات الدوامية إلى 1/e (حوالي 37%) من قيمتها على السطح.\n' +
        '• مثال محلول: فحص ألمنيوم توصيليته σ = 3.5 × 10⁷ S/m ونفاذيته النسبية μr = 1 عند تردد f = 10 kHz:\n' +
        '  μ = 4π × 10⁻⁷ H/m → δ = 1 / √(π × 10⁴ × 4π × 10⁻⁷ × 3.5 × 10⁷) ≈ 0.85 mm.\n' +
        '• المجسات: المجس المطلق (Absolute) يقيس الخواص الكلية، بينما المجس التفاضلي (Differential) يقارن نقطتين متجاورتين لإبراز العيوب الحادة وتقليل تأثير التغيرات التدريجية.\n' +
        '• عوامل حاسمة: Lift-off (تغير المسافة بين المجس والسطح)، Edge Effect (تأثير الحواف)، وFill Factor (نسبة امتلاء الملف في فحص الأنابيب).',
      contentEn:
        'Learning Objectives: Calculate standard depth of penetration, interpret impedance-plane phase angles, and control lift-off and fill factor.\n\n' +
        '• Standard Depth of Penetration (δ): The depth where eddy current density drops to 1/e (~37%) of its surface value.\n' +
        '• Worked Example: Aluminum with conductivity σ = 3.5 × 10⁷ S/m and μr = 1 at frequency f = 10 kHz:\n' +
        '  μ = 4π × 10⁻⁷ H/m → δ = 1 / √(π × 10⁴ × 4π × 10⁻⁷ × 3.5 × 10⁷) ≈ 0.85 mm.\n' +
        '• Probes: Absolute probes measure total impedance; Differential probes compare adjacent zones to highlight sharp flaws and suppress gradual variations.\n' +
        '• Key Effects: Lift-off (probe-to-surface spacing), Edge Effect, and Fill Factor (coil-to-tube ratio in heat exchanger tubing).',
      keyPointsAr: [
        'زاوية الطور (Phase Angle) على مستوى الممانعة تساعد في التمييز بين عمق العيب وإشارة Lift-off.',
        'زيادة التردد تقلل عمق الاختراق δ وتزيد الحساسية للعيوب السطحية الصغيرة.',
        'تُستخدم التيارات الدوامية أيضًا في فرز المعادن وقياس التوصيلية وسمك الطلاء غير الموصل.'
      ],
      keyPointsEn: [
        'Phase angle on the impedance plane helps separate flaw depth from lift-off signals.',
        'Higher frequency decreases skin depth δ and increases sensitivity to small surface flaws.',
        'Eddy current testing is also used for alloy sorting, conductivity measurement, and non-conductive coating thickness.'
      ],
      formula: {
        latex: '\\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}}',
        descriptionAr: 'معادلة عمق الاختراق القياسي δ (حيث f التردد، μ النفاذية المغناطيسية، σ التوصيلية الكهربائية).',
        descriptionEn: 'Standard depth of penetration δ (f = frequency, μ = magnetic permeability, σ = electrical conductivity).'
      }
    }
  ],
  'book-vt': [
    {
      chapterTitleAr: 'الفصل الخامس: قياس أبعاد اللحام والفحص البصري عن بُعد والتقارير',
      chapterTitleEn: 'Chapter 5: Weld Gauging, Remote Visual Inspection & Reporting',
      pageTitleAr: 'أدوات قياس اللحام، Borescope/Videoscope، وتوثيق تقارير VT',
      pageTitleEn: 'Weld Gauges, Borescope/Videoscope, In-Service VT & Reporting',
      contentAr:
        'أهداف التعلم: استخدام أدوات قياس اللحام، والتمييز بين فحص التصنيع والفحص أثناء الخدمة، وإعداد تقارير VT.\n\n' +
        '• أدوات قياس اللحام: مقياس Bridge Cam، ومقياس Hi-Lo لقياس عدم المحاذاة، ومقياس Fillet Weld Gauge لقياس ساق وحلق اللحام (Leg & Throat)، ومقياس Undercut.\n' +
        '• الفحص البصري عن بُعد (RVI): باستخدام المناظير الصلبة (Borescope) والمرنة (Fiberscope / Videoscope) لفحص داخل الأنابيب والمبادلات الحرارية وأوعية الضغط.\n' +
        '• الفرق بين فحص التصنيع وأثناء الخدمة: فحص التصنيع يركز على تجهيز الوصلة ومظهر اللحام وأبعاده، بينما يركز الفحص أثناء الخدمة على التآكل والتشققات والتشوه.\n' +
        '• إعداد التقرير: توثيق رقم الوصلة، الإضاءة، مسافة وزاوية الرؤية، القياسات الفعلية، الصور المرقمة، والقرار وفق معيار القبول المعتمد.',
      contentEn:
        'Learning Objectives: Use standard weld gauges, distinguish manufacturing vs. in-service VT, and prepare complete VT reports.\n\n' +
        '• Weld Gauging Tools: Bridge Cam gauge, Hi-Lo gauge for root misalignment, Fillet Weld gauge (leg & throat), and undercut gauges.\n' +
        '• Remote Visual Inspection (RVI): Rigid borescopes and flexible videoscopes for internal inspection of piping, heat exchangers, and pressure vessels.\n' +
        '• Manufacturing vs. In-Service VT: Manufacturing VT verifies joint prep, weld profile, and dimensions; in-service VT targets corrosion, cracking, and distortion.\n' +
        '• VT Reporting: Record weld ID, illumination level, viewing distance/angle, measured dimensions, annotated photos, and code disposition.',
      keyPointsAr: [
        'الفحص البصري هو خط الدفاع الأول قبل تطبيق أي طريقة NDT أخرى.',
        'التحقق من حدة الإبصار (Near Vision) ومستوى الإضاءة شرط إلزامي قبل بدء الفحص.',
        'الصور الموثقة يجب أن تحتوي على مقياس مرجعي (Scale) لتوضيح حجم العيب.'
      ],
      keyPointsEn: [
        'Visual testing is the primary first line of inspection before any other NDT method.',
        'Verified near-vision acuity and adequate illumination are mandatory prerequisites.',
        'Defect photographs should include a reference scale for accurate sizing.'
      ]
    }
  ],
  'book-paut-tofd': [
    {
      chapterTitleAr: 'الفصل الخامس: المصفوفات المتقدمة، الفصوص الجانبية، وقياس العيوب في TOFD',
      chapterTitleEn: 'Chapter 5: Advanced Arrays, Grating Lobes & TOFD Flaw Sizing',
      pageTitleAr: 'توجيه الحزمة، الفصوص الشبكية، المناطق الميتة في TOFD، وقياس الارتفاع والطول',
      pageTitleEn: 'Beam Steering, Grating Lobes, TOFD Dead Zones & Height/Length Sizing',
      contentAr:
        'أهداف التعلم: فهم تصميم المصفوفات (Linear / Matrix / Annular)، وتجنب الفصوص الشبكية، وقياس ارتفاع وطول العيوب.\n\n' +
        '• أنواع المصفوفات: المصفوفة الخطية (Linear) للمسح القطاعي والخطي، والمصفوفة ثنائية الأبعاد (Matrix) للتوجيه ثلاثي الأبعاد، والحلَقية (Annular) للتركيز المتغير بالعمق.\n' +
        '• الفصوص الشبكية والجانبية (Grating & Side Lobes): تنشأ عند زيادة المسافة بين العناصر (Pitch) مقارنة بالطول الموجي، وتسبب إشارات زائفة؛ لتقليلها يُفضّل أن يكون Pitch ≤ λ/2.\n' +
        '• المناطق الميتة في TOFD: المنطقة الميتة السطحية (Lateral Wave Dead Zone) والمنطقة الميتة الخلفية (Back-Wall Dead Zone)، لذا يُدمج PAUT مع TOFD لتغطية الجذر والسطح.\n' +
        '• قياس الارتفاع (Height Sizing): في TOFD يُحسب من فرق زمن الوصول بين إشارة الحيود العلوية والسفلية، وفي PAUT عبر تقنية −6 dB drop أو حواف الحيود.',
      contentEn:
        'Learning Objectives: Understand Linear/Matrix/Annular arrays, suppress grating lobes, and perform height/length sizing.\n\n' +
        '• Array Types: Linear arrays for S-scan/E-scan, 2D Matrix arrays for 3D steering, and Annular arrays for depth focusing.\n' +
        '• Grating & Side Lobes: Caused when element pitch exceeds half-wavelength (Pitch > λ/2), producing false echoes.\n' +
        '• TOFD Dead Zones: Lateral-wave dead zone near the top surface and back-wall dead zone; combining PAUT + TOFD ensures full-volume weld coverage.\n' +
        '• Sizing: TOFD measures flaw height from tip-diffraction time-of-flight difference; PAUT uses −6 dB drop or tip-diffraction.',
      keyPointsAr: [
        'دمج PAUT مع TOFD يوفر تغطية كاملة للحام مع دقة عالية في قياس الارتفاع.',
        'معايرة نظام PAUT تشمل تأخير الإسفين (Wedge Delay) والحساسية عبر جميع الزوايا (TCG).'
      ],
      keyPointsEn: [
        'Combining PAUT + TOFD delivers full weld coverage and accurate through-wall height sizing.',
        'PAUT calibration requires wedge delay, velocity, and angle-corrected sensitivity (TCG).'
      ]
    }
  ],
  'book-materials': [
    {
      chapterTitleAr: 'الفصل الخامس: المعالجة الحرارية وميتالورجيا اللحام وربط العيوب بـ NDT',
      chapterTitleEn: 'Chapter 5: Heat Treatment, Welding Metallurgy & NDT Method Selection',
      pageTitleAr: 'عيوب الشبكة البلورية، المعالجات الحرارية، المنطقة المتأثرة بالحرارة HAZ، والتشقق الهيدروجيني',
      pageTitleEn: 'Crystal Defects, Heat Treatment, HAZ & Hydrogen-Induced Cracking',
      contentAr:
        'أهداف التعلم: ربط البنية المجهرية والمعالجة الحرارية بآليات التشقق واختيار طريقة الفحص المناسبة.\n\n' +
        '• عيوب الشبكة البلورية: الفراغات (Vacancies)، والانخلاعات (Dislocations) المسؤولة عن التشوه اللدن، وحدود الحبيبات (Grain Boundaries) التي تزيد المقاومة عند صغر حجم الحبيبة.\n' +
        '• المعالجة الحرارية: التخمير (Annealing) لتليين المعدن، والتطبيع (Normalizing) لتجانس الحبيبات، والتبريد السريع (Quenching) لرفع الصلادة، والمراجعة (Tempering) لتقليل الهشاشة.\n' +
        '• ميتالورجيا اللحام وHAZ: المنطقة المتأثرة بالحرارة تتعرض لدورات حرارية قد تنتج مارتنسيت هشًا؛ ومع وجود الهيدروجين وإجهاد الشد يحدث التشقق الهيدروجيني (HIC / Cold Cracking).\n' +
        '• ربط العيوب بطرق NDT: الشروخ السطحية → PT/MT/ET؛ الشروخ الداخلية وعدم الانصهار → UT/PAUT/TOFD؛ المسامية والخبث → RT/UT.',
      contentEn:
        'Learning Objectives: Relate microstructure and heat treatment to cracking mechanisms and select the right NDT method.\n\n' +
        '• Crystal Defects: Vacancies, dislocations (governing plastic deformation), and grain boundaries (finer grains increase strength).\n' +
        '• Heat Treatment: Annealing (softening), Normalizing (grain refinement), Quenching (hardening), and Tempering (toughening).\n' +
        '• Welding Metallurgy & HAZ: Rapid thermal cycles in the Heat-Affected Zone can form brittle martensite; combined with diffusible hydrogen and tensile stress, this causes Hydrogen-Induced Cracking (HIC).\n' +
        '• Flaw-to-NDT Mapping: Surface cracks → PT/MT/ET; planar internal flaws → UT/PAUT/TOFD; volumetric flaws → RT/UT.',
      keyPointsAr: [
        'التحكم في حرارة التسخين المسبق (Preheat) يقلل معدل التبريد ويمنع التشقق الهيدروجيني في HAZ.',
        'اختبارات الشد والصلادة والصدم (Charpy) تكمل الفحوص غير الإتلافية في تأهيل المواد.'
      ],
      keyPointsEn: [
        'Controlling preheat temperature slows cooling in the HAZ and prevents hydrogen-induced cracking.',
        'Tensile, hardness, and Charpy impact tests complement NDT in material qualification.'
      ]
    }
  ],
  'book-welding': [
    {
      chapterTitleAr: 'الفصل الخامس: حساب المدخل الحراري وتأهيل WPS وPQR واللحامين',
      chapterTitleEn: 'Chapter 5: Heat Input Calculations & WPS/PQR/WPQ Qualification',
      pageTitleAr: 'معادلة المدخل الحراري، رموز اللحام، وإجراءات الإصلاح والتتبع',
      pageTitleEn: 'Heat Input Formula, Welding Symbols, Repair Procedures & Traceability',
      contentAr:
        'أهداف التعلم: حساب المدخل الحراري للحام، والتمييز بين WPS وPQR وWPQ، وإدارة تتبع اللحامات.\n\n' +
        '• المدخل الحراري (Heat Input): يحدد معدل التبريد وخواص المنطقة المتأثرة بالحرارة (HAZ).\n' +
        '  مثال محلول: لحام بتيار I = 180 A، وجهد V = 24 V، وسرعة تقدم S = 150 mm/min:\n' +
        '  HI = (V × I × 60) / (1000 × S) = (24 × 180 × 60) / (1000 × 150) = 1.728 kJ/mm.\n' +
        '• منظومة التأهيل: مواصفة إجراء اللحام (WPS) تُوجّه اللحام، وسجل تأهيل الإجراء (PQR) يثبت صلاحيته بالاختبارات، وتأهيل اللحام (WPQ) يثبت مهارة اللحام.\n' +
        '• تتبع اللحامات (Weld Maps): ربط كل وصلة برقم اللحام، وWPS، وتقارير NDT، وإجراءات الإصلاح المعتمدة.',
      contentEn:
        'Learning Objectives: Calculate welding heat input, distinguish WPS/PQR/WPQ, and manage weld traceability.\n\n' +
        '• Heat Input: Governs cooling rate and HAZ mechanical properties.\n' +
        '  Worked Example: I = 180 A, V = 24 V, travel speed S = 150 mm/min:\n' +
        '  HI = (V × I × 60) / (1000 × S) = (24 × 180 × 60) / (1000 × 150) = 1.728 kJ/mm.\n' +
        '• Qualification System: WPS directs production welding; PQR records qualification test results; WPQ certifies welder skill.\n' +
        '• Traceability: Weld maps link every joint ID to welder stamp, WPS, NDT reports, and repair records.',
      formula: {
        latex: 'HI = \\frac{V \\cdot I \\cdot 60}{1000 \\cdot S} \\; (\\text{kJ/mm})',
        descriptionAr: 'معادلة المدخل الحراري (V الجهد بالفولت، I التيار بالأمبير، S سرعة اللحام مم/دقيقة).',
        descriptionEn: 'Welding heat input (V = volts, I = amperes, S = travel speed in mm/min).'
      }
    }
  ],
  'book-api': [
    {
      chapterTitleAr: 'الفصل الخامس: حسابات معدل التآكل والعمر المتبقي ومستويات API 579',
      chapterTitleEn: 'Chapter 5: Corrosion Rate, Remaining Life & API 579 FFS Levels',
      pageTitleAr: 'مثال محلول لحساب العمر المتبقي، وآليات CUI وSCC وHTHA',
      pageTitleEn: 'Remaining Life Worked Example, CUI/SCC/HTHA & FFS Levels',
      contentAr:
        'أهداف التعلم: حساب معدل التآكل طويل وقصير المدى، وتقدير العمر المتبقي، وفهم مستويات تقييم الصلاحية للخدمة (FFS).\n\n' +
        '• مثال محلول: وعاء ضغط سُمكه الابتدائي t_initial = 14.0 mm، وسُمكه المقاس بعد 6 سنوات t_actual = 12.2 mm، والحد الأدنى المطلوب t_min = 10.0 mm:\n' +
        '  1) معدل التآكل: CR = (14.0 − 12.2) / 6 = 0.30 mm/year.\n' +
        '  2) العمر المتبقي: RL = (t_actual − t_min) / CR = (12.2 − 10.0) / 0.30 = 7.33 years.\n' +
        '• آليات التلف الحرجة: التآكل تحت العزل (CUI)، والتشقق الإجهادي التآكلي (SCC)، والهجوم الهيدروجيني عالي الحرارة (HTHA).\n' +
        '• مستويات API 579: المستوى 1 (فحص محافظ سريع)، المستوى 2 (تحليل هندسي تفصيلي)، المستوى 3 (تحليل عددي متقدم مثل FEA).',
      contentEn:
        'Learning Objectives: Calculate corrosion rate and remaining life, and understand API 579 Fitness-For-Service levels.\n\n' +
        '• Worked Example: Pressure vessel with t_initial = 14.0 mm, t_actual = 12.2 mm after 6 years, and t_min = 10.0 mm:\n' +
        '  1) Corrosion Rate: CR = (14.0 − 12.2) / 6 = 0.30 mm/year.\n' +
        '  2) Remaining Life: RL = (t_actual − t_min) / CR = (12.2 − 10.0) / 0.30 = 7.33 years.\n' +
        '• Critical Damage Mechanisms: Corrosion Under Insulation (CUI), Stress Corrosion Cracking (SCC), and High-Temperature Hydrogen Attack (HTHA).\n' +
        '• API 579 FFS Levels: Level 1 (conservative screening), Level 2 (detailed engineering), Level 3 (advanced numerical/FEA).',
      formula: {
        latex: 'CR = \\frac{t_{\\text{initial}} - t_{\\text{actual}}}{\\Delta T}, \\qquad RL = \\frac{t_{\\text{actual}} - t_{\\text{min}}}{CR}',
        descriptionAr: 'معادلة معدل التآكل (CR) والعمر المتبقي للمعدة (RL).',
        descriptionEn: 'Corrosion rate (CR) and remaining life (RL) equations.'
      }
    }
  ],
  'book-coating': [
    {
      chapterTitleAr: 'الفصل الخامس: تجهيز السطح واختبار الأملاح وتحليل فشل الطلاء',
      chapterTitleEn: 'Chapter 5: Surface Preparation, Soluble Salts & Coating Failure Analysis',
      pageTitleAr: 'خشونة السطح، الأملاح الذائبة، التحليل الإحصائي لـ DFT، وأسباب فشل الطلاء',
      pageTitleEn: 'Surface Profile, Soluble Salt Testing, DFT Statistics & Paint Failure Analysis',
      contentAr:
        'أهداف التعلم: التحقق من جودة تجهيز السطح، وقياس الأملاح الذائبة، وتحليل عيوب الطلاء.\n\n' +
        '• تجهيز السطح (Abrasive Blasting): إزالة الصدأ والقشور وتحقيق درجة النظافة المطلوبة (مثل Sa 2.5) وقياس خشونة السطح (Surface Profile) بشريط Replica Tape.\n' +
        '• اختبار الأملاح الذائبة (Soluble Salt Testing): مثل طريقة Bresle؛ لأن بقاء الكلوريدات تحت الطلاء يسبب التناضح (Osmotic Blistering) وفشل الطلاء مبكرًا.\n' +
        '• التحليل الإحصائي لـ DFT: تقييم متوسط السماكة الجافة والحد الأدنى المقبول لكل منطقة وفق خطة الفحص (ITP).\n' +
        '• تحليل فشل الطلاء: التمييز بين التقشر (Delamination)، والتفقّع (Blistering)، والتشقق (Mud Cracking) الناتج عن زيادة سماكة الطلاء.',
      contentEn:
        'Learning Objectives: Verify surface preparation and profile, measure soluble salts, and diagnose coating failures.\n\n' +
        '• Surface Preparation: Abrasive blasting to specified cleanliness (e.g., Sa 2.5) and measuring anchor profile with replica tape.\n' +
        '• Soluble Salt Testing: Bresle patch testing detects residual chlorides that cause osmotic blistering beneath coatings.\n' +
        '• DFT Statistical Analysis: Evaluating spot and area dry-film thickness readings against ITP acceptance limits.\n' +
        '• Failure Analysis: Distinguishing delamination, osmotic blistering, and mud-cracking from excessive film build.',
      keyPointsAr: [
        'التحكم في نقطة الندى (Dew Point) والرطوبة النسبية يمنع تكثف الرطوبة على السطح قبل الطلاء.',
        'توثيق تقارير الطلاء يشمل الظروف البيئية، أرقام الدفعات (Batch Numbers)، وقياسات WFT/DFT.'
      ],
      keyPointsEn: [
        'Maintaining steel temperature above dew point prevents flash rusting and adhesion loss.',
        'Coating reports record ambient conditions, material batch numbers, and WFT/DFT measurements.'
      ]
    }
  ],
  'book-intro': [
    {
      chapterTitleAr: 'الفصل الخامس: موثوقية الفحص (POD) وإدارة الجودة وأخلاقيات المهنة',
      chapterTitleEn: 'Chapter 5: Inspection Reliability (POD), QA/QC & Engineering Ethics',
      pageTitleAr: 'احتمالية الكشف POD، المعايرة مقابل التحقق، NCR، والتأهيل مقابل الاعتماد',
      pageTitleEn: 'Probability of Detection (POD), Calibration vs Verification, NCR & Ethics',
      contentAr:
        'أهداف التعلم: فهم مقاييس موثوقية الفحص (POD)، والتمييز بين التأهيل والاعتماد والتفويض، وإدارة عدم المطابقة.\n\n' +
        '• موثوقية الفحص: احتمالية الكشف (POD) تقيس قدرة الطريقة على رصد عيب بحجم معين، بينما تقيس نسبة الإنذار الكاذب (False Call Probability) الإشارات الخاطئة؛ وتحكمهما قابلية التكرار (Repeatability) وإعادة الإنتاج (Reproducibility).\n' +
        '• المعايرة مقابل التحقق (Calibration vs. Verification): المعايرة تضبط الجهاز أمام مرجع قياسي معلوم، بينما التحقق يؤكد استمرار مطابقة الأداء أثناء العمل.\n' +
        '• التأهيل والاعتماد والتفويض: التأهيل (Qualification) إثبات المعرفة والمهارة بالاختبار؛ الاعتماد (Certification) إصدار الشهادة الرسمية؛ التفويض (Authorization) تصريح صاحب العمل بممارسة الفحص.\n' +
        '• إدارة عدم المطابقة (NCR) وأخلاقيات المهنة: توثيق الانحرافات بموضوعية وعدم التوقيع على أي تقرير فحص غير مطابق أو غير مكتمل.',
      contentEn:
        'Learning Objectives: Understand Probability of Detection (POD), distinguish Qualification/Certification/Authorization, and manage NCRs.\n\n' +
        '• Inspection Reliability: POD quantifies the probability of detecting a flaw of a given size, while False Call Probability tracks false positives; both depend on repeatability and reproducibility.\n' +
        '• Calibration vs. Verification: Calibration adjusts instrument response against a known standard; verification confirms continued accuracy in service.\n' +
        '• Qualification, Certification & Authorization: Qualification demonstrates competence by exam; Certification attests qualification; Authorization is the employer’s written permission to inspect.\n' +
        '• NCR & Ethics: Objectively document non-conformances and never sign off on unverified or incomplete inspection reports.',
      keyPointsAr: [
        'إجراء الفحص (Inspection Procedure) يحدد النطاق والأجهزة والمعايرة ومعايير القبول.',
        'التفتيش المبني على المخاطر (RBI) يوجّه الموارد نحو المعدات الأعلى خطورة.'
      ],
      keyPointsEn: [
        'An Inspection Procedure defines scope, equipment, calibration, and acceptance criteria.',
        'Risk-Based Inspection (RBI) prioritizes resources toward high-risk equipment.'
      ]
    }
  ],
  'book-ae-lt': [
    {
      chapterTitleAr: 'الفصل الخامس: تحديد مواقع الانبعاث الصوتي وطرق اختبار التسريب',
      chapterTitleEn: 'Chapter 5: AE Source Location & Leak Testing Methods',
      pageTitleAr: 'خوارزميات تحديد الموقع، تقليل الضوضاء، وطرق اختبار التسريب وحساسيتها',
      pageTitleEn: 'Source Location Algorithms, Noise Discrimination & Leak Testing Sensitivity',
      contentAr:
        'أهداف التعلم: فهم خوارزميات تحديد مواقع مصادر الانبعاث الصوتي، ومقارنة طرق اختبار التسريب.\n\n' +
        '• معالجة إشارات الانبعاث الصوتي (AE): تثبيت الحساسات بمادة رابطة (Couplant)، وتحديد عتبة القياس (Threshold)، وعزل الضوضاء الميكانيكية (Noise Discrimination).\n' +
        '• تحديد الموقع (Source Location): يعتمد على فرق زمن الوصول (Δt) بين عدة حساسات لحساب موقع المصدر خطيًا أو مستويًا (Planar) أو ثلاثي الأبعاد (3D).\n' +
        '• طرق اختبار التسريب (LT): اختبار تغير الضغط (Pressure Change)، وصندوق التفريغ (Vacuum Box) للحامات الخزانات، واختبار غاز التتبع (Tracer Gas مثل الهيليوم) الذي يوفر أعلى حساسية.\n' +
        '• التوثيق: تسجيل حساسية النظام، ومعدل التسريب المقاس، والظروف البيئية.',
      contentEn:
        'Learning Objectives: Understand AE source-location algorithms and compare industrial leak testing methods.\n\n' +
        '• AE Signal Processing: Proper sensor coupling, threshold setting, hit definition, and mechanical noise discrimination.\n' +
        '• Source Location: Uses time-of-arrival differences (Δt) across multiple sensors for linear, planar, or 3D localization.\n' +
        '• Leak Testing Methods: Pressure-change testing, Vacuum Box testing for tank welds, and Tracer Gas (Helium) testing for maximum sensitivity.\n' +
        '• Reporting: Document system sensitivity, measured leak rate, and test conditions.',
      keyPointsAr: [
        'اختبار الهيليوم بمطياف الكتلة يُعد من أدق طرق كشف التسريب الصناعية.',
        'تحديد الموقع في AE يتطلب معرفة سرعة انتشار الموجة في المادة بدقة.'
      ],
      keyPointsEn: [
        'Helium mass-spectrometer leak testing offers the highest industrial leak-detection sensitivity.',
        'Accurate AE source location depends on knowing the acoustic wave velocity in the structure.'
      ]
    }
  ]
};
