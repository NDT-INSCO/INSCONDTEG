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
  ]
};
