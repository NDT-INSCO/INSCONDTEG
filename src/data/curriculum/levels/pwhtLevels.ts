import { CurriculumLevel } from '../../../types';
import {
  applyModuleTeachingPatches,
  ModuleTeachingPatch,
} from '../enrichment/conventionalTeaching';

const PWHT_L1_PATCHES: Record<string, ModuleTeachingPatch> = {
  mod_pwht_1: {
    technicalSummaryAr:
      'الأسس الهندسية لدورات المعالجة الحرارية بعد اللحام وفق ASME B31.3 و ASME VIII UCS-56: معدلات التسخين والتبريد الآمنة، نطاقات نقع السبائك P-No. 1 إلى P-No. 15E، وتجنب الصدمة الحرارية.',
    technicalSummaryEn:
      'Core thermal stress relief principles per ASME B31.3 & VIII UCS-56: safe ramp rates, soak bands from P-No. 1 carbon steel to P-No. 15E (Grade 91), and thermal shock control.',
    reviewNoteAr: 'مراجعة المستوى الأول: حساب زمن النقع ومعدلات التسخين والتبريد في ASME B31.3 Table 331.1.1.',
    reviewNoteEn: 'PWHT Level 1 review: Soak hold time and controlled ramp rates under ASME B31.3 Table 331.1.1.',
    explanationSections: [
      {
        titleAr: '١. آليات PWHT الميتالورجية وتأثير التسخين غير المنتظم',
        titleEn: '1. Metallurgical Purpose of PWHT & Gradient Stress Control',
        bodyAr:
          'تُخفّض المعالجة الحرارية إجهادات الشد المتبقية المحبوسة حول اللحام وتُطَبّع المارتنسيت الهش في منطقة HAZ عبر إعادة ترتيب البنية البلورية تحت حرارة النقع الحرجة الدنيا (Ac1)، مما يمنع التشقق الهيدروجيني ويزيد استقرار الأبعاد.',
        bodyEn:
          'PWHT relaxes yield-level tensile residual stresses locked by weld solidification shrinkage and tempers hard untempered HAZ martensite below the lower critical transformation temperature (Ac1), preserving toughness and preventing H₂S/caustic cracking.',
        pitfallAr:
          'الخلط بين حرارة السخان السيراميكي وحرارة جدار المعدن أو بدء احتساب زمن النقع قبل وصول أبرد مزدوجة حرارية (Thermocouple) لحد النقع الأدنى يفسد الدورة تماماً.',
        pitfallEn:
          'Counting soak hold time before the coldest pipe thermocouple reaches minimum soak temperature—or letting the ceramic heater temperature overshoot Ac1—invalidates the cycle.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_pwht1_cycle',
        titleAr: 'مثال حسابي: تصميم دورة PWHT لأنبوب P-No. 1 سماكته 45 mm وفق ASME VIII UCS-56',
        titleEn: 'Worked Example: Calculating PWHT Ramp & Soak Cycle for 45 mm P-No. 1 Carbon Steel',
        scenarioAr:
          'مطلوب معالجة وصلة ضغط من فولاذ SA-516 Gr. 70 (P-No. 1) سماكتها الاسمية t = 45 mm. أحسب أقصى معدل تسخين فوق 425°C، أقل زمن نقع، وأقصى معدل تبريد.',
        scenarioEn:
          'A 45 mm wall SA-516 Gr. 70 (P-No. 1) weldment requires code PWHT per ASME VIII UCS-56. Calculate max heating/cooling rates above 425°C and minimum soak time at 610°C.',
        formula: 'Max Rate = 222 °C/hr / (t_in) ≤ 222 °C/hr   |   Soak ≥ 1 hr/25 mm (≤ 50 mm)',
        stepsAr: [
          'السماكة بالبوصة: t = 45 / 25.4 = 1.77 in.',
          'معدل التسخين الأقصى فوق 425°C: 222 / 1.77 = 125.4 °C/hr (يُضبط عملياً عند 115 °C/hr للتحفظ).',
          'زمن النقع عند 595–650°C: (45 / 25) × 60 = 108 دقائق (ساعة و 48 دقيقة كحد أدنى).',
          'معدل التبريد الأقصى حتى 425°C: 278 / 1.77 = 157 °C/hr (يُضبط عند 140 °C/hr) ثم تبريد هواء ساكن.',
        ],
        stepsEn: [
          'Nominal thickness in inches: t = 45 / 25.4 = 1.77 in.',
          'Max heating rate above 425°C (800°F): 222 / 1.77 = 125.4 °C/hr (set conservative 115 °C/hr).',
          'Min soak hold at ~610°C: 1 hr per 25 mm = 1 hr 48 min minimum.',
          'Max cooling rate above 425°C: 278 / 1.77 = 157 °C/hr (set 140 °C/hr), then still-air cool below 425°C.',
        ],
        conclusionAr: 'لا يجوز فتح العزل أو السماح بتيار هواء قبل هبوط القراءة أسفل 425°C (أو 315°C لمشاريع B31.3).',
        conclusionEn: 'Maintain full insulation down below 425°C (or 315°C per B31.3) before removing blankets.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME VIII Div. 1 UCS-56 & ASME B31.3 Para. 331 / Table 331.1.1',
      codeRoleAr: 'تطبيق جداول حرارة النقع ومعدلات التسخين والتبريد التدرجية، ومعرفة استثناءات خفض حرارة النقع مقابل إطالة الزمن (UCS-56.1).',
      codeRoleEn: 'Reading UCS-56 / B31.3 Table 331.1.1 temperature bands, thickness-based ramp caps, and Table UCS-56.1 extended-time lower-temp options.',
      editionNoteAr: 'في ASME B31.3 ينخفض حد التحكم في معدل التسخين والتبريد إلى 315°C (600°F) بينما في ASME VIII يبدأ من 425°C (800°F).',
      editionNoteEn: 'ASME B31.3 governs controlled ramp rates above 315°C (600°F), whereas ASME VIII UCS-56 starts controlled ramps above 425°C (800°F).',
      clauseGuide: [
        {
          clause: 'ASME VIII UCS-56(d) / B31.3 331.1',
          codeName: 'Ramp & Gradient Limits',
          titleAr: 'ضوابط التسخين والتبريد ومنع الصدمة الحرارية',
          titleEn: 'Heating/Cooling Ramp & Temperature Uniformity',
          ruleAr: 'لا يُسمح باختلاف حرارة يزيد عن 140°C على مسافة 4.6 m أو صعود أسرع من حد السماكة فوق حرارة التحول المنصوص عليها.',
          ruleEn: 'Heating/cooling rates above control temperature must not exceed thickness-scaled caps, nor gradient swings violate furnace/local uniformity tolerances.',
        },
      ],
      drills: [
        {
          id: 'drill_pwht_1',
          titleAr: 'تدريب ASME B31.3: تدقيق مخطط المسجل الحراري PWHT لخط P-No. 5A (5Cr-0.5Mo)',
          titleEn: 'Code Handling Drill: Auditing Chart Recorder for P-No. 5A Piping',
          scenarioAr:
            'سجل جهاز الرسم الحراري لوصلة خط 5Cr-0.5Mo (P-No. 5A) وصول القناة 1 إلى 720°C بينما توقفت القناة 3 (بالقرب من فوهة سميكة) عند 685°C طوال فترة النقع البالغة ساعتين (النطاق المطلوب: 705–760°C).',
          scenarioEn:
            'A 5Cr-0.5Mo (P-No. 5A) PWHT chart shows Channel 1 held 720°C for 2 hours, while Channel 3 near a heavy nozzle held only 685°C throughout soak (spec window: 705–760°C).',
          dataReadout: 'P-No. 5A Required Soak: 705–760°C | Ch1: 720°C | Ch3: 685°C',
          questionAr: 'ما الإجراء الفني والنظامي الصحيح لمفتش PWHT؟',
          questionEn: 'What ruling must the PWHT inspector issue upon reviewing the recorder chart?',
          optionsAr: [
            'رفض الدورة وإعادة المعالجة الحرارية (Re-PWHT) مع ضبط موازنة السخان والعزل حول الفوهة السميكة حتى تتجاوز كافة القنوات 705°C طوال زمن النقع',
            'اعتماد الدورة بحساب متوسط القناتين (702.5°C)',
            'خفض حد القبول الكودي في التقرير إلى 680°C',
            'حذف القناة 3 من المخطط المرفق',
          ],
          optionsEn: [
            'REJECT cycle & mandate Re-PWHT with zone-compensated heating around the thick nozzle until ALL channels stay inside 705–760°C for full soak duration',
            'Approve using the average of Channels 1 and 3',
            'Lower the code temperature threshold on the report',
            'Delete Channel 3 from the submitted chart',
          ],
          correctIndex: 0,
          governingClause: 'ASME B31.3 Table 331.1.1 / P-No. 5A',
          explanationAr: 'في سبائك Cr-Mo يترك النقع دون الحد الأدنى مارتنسيت صلب غير مطبّع عرضة للتشقق؛ يُقاس النقع اعتباراً من آخر قناة تدخل النطاق وتستمر فوق الحد الأدنى.',
          explanationEn: 'All thermocouples in the soak band must meet minimum soak temperature simultaneously; averaging cold pockets violates ASME B31.3 and leaves brittle martensite.',
        },
      ],
    },
  },
  mod_pwht_2: {
    technicalSummaryAr:
      'اختبارات التحقق بعد المعالجة الحرارية: تثبيت المزدوجات الحرارية باللحام التفريغي السعوي، فحص الصلادة الميداني (UCI / Leeb / Brinell) لحدود NACE MR0175، ومطابقة السبائك PMI.',
    technicalSummaryEn:
      'Post-PWHT field verification: capacitive-discharge Type K attachment, calibrated hardness testing (UCI/Leeb/Brinell) per NACE MR0175, and XRF/OES PMI.',
    reviewNoteAr: 'مراجعة المستوى الأول: حدود صلابة الخدمة الحامضية H2S (≤ 22 HRC / 248 HV / 200 HBW) وإزالة آثار لحام المزدوجات.',
    reviewNoteEn: 'PWHT Level 1 review: Sour service hardness caps and post-PWHT CD thermocouple scar NDE.',
    explanationSections: [
      {
        titleAr: '١. دقة أجهزة الصلادة الميدانية والتحقق بعد إزالة المزدوجات الحرارية',
        titleEn: '1. Portable Hardness Accuracy & Thermocouple Scar Removal',
        bodyAr:
          'يتطلب قياس Leeb Rebound جسماً ثقيلاً/صلباً حتى لا يرتد الأنبوب الرقيق ويُعطي صلابة كاذبة منخفضة، بينما يعمل مسبار UCI بالأحمال الصغيرة بدقة في منطقة HAZ الضيقة بشرط صقل السطح إلى لمعة معدنية.',
        bodyEn:
          'Rebound (Leeb) testers under-read on thin-walled pipes due to flexural wall energy loss, whereas Ultrasonic Contact Impedance (UCI) probes resolve narrow HAZ zones accurately provided the surface is mirror-prepared.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_pwht2_hard',
        titleAr: 'مثال تطبيقي: تقييم قراءات الصلادة للخدمة الحامضية (Sour Service H2S)',
        titleEn: 'Worked Example: Evaluating Multi-Zone Hardness Readings in Wet H2S Service',
        scenarioAr:
          'في أنبوب كربوني P-No. 1 لخدمة غاز حامضي (حد NACE SP0472 لمعدن اللحام ≤ 200 HBW و للمناطق 248 HV10)، سُجل في الموضع: Base = 158 HB، Weld = 192 HB، HAZ = 262 HV10.',
        scenarioEn:
          'A P-No. 1 sour-service weldment measures: Base = 158 HB, Weld = 192 HB, HAZ = 262 HV10 (NACE SP0472 / ISO 15156 cap: ≤ 248 HV10 / 22 HRC).',
        stepsAr: [
          'المعدن الأساسي (158 HB) ومعدن اللحام (192 HB ≤ 200 HB) يطابقان المواصفة.',
          'قراءة منطقة HAZ (262 HV10) تتجاوز الحد الأقصى الآمن 248 HV10 (تزيد خطر SSC).',
        ],
        stepsEn: [
          'Parent metal (158 HB) and weld metal (192 HB ≤ 200 HBW) comply.',
          'HAZ reading (262 HV10) exceeds the 248 HV10 (22 HRC) sour-service threshold.',
        ],
        conclusionAr: 'الرفض وإعادة فحص النقطة، وإن تأكد الارتفاع تُعاد المعالجة الحرارية (Re-PWHT) أو تُقطع الوصلة.',
        conclusionEn: 'Non-compliant HAZ: perform verification indents; if confirmed >248 HV, apply controlled Re-PWHT or cut out.',
      },
    ],
    codeTraining: {
      primaryCode: 'NACE MR0175 / ISO 15156, NACE SP0472 & API RP 578 (PMI)',
      codeRoleAr: 'إلزامية فحص الصلادة على اللحام و HAZ بعد PWHT وفحص 100% بالـ PMI في سبائك الكروم-موليبدينوم.',
      codeRoleEn: 'Applying NACE SP0472 weldment hardness controls and API RP 578 PMI verification rules.',
      editionNoteAr: 'وفق API RP 578، يمكن لشوائب صدأ أو طلاء على السطح تضليل جهاز XRF بإعطاء قراءة حديد زائفة.',
      editionNoteEn: 'Per API RP 578, rust, scale, or zinc primer must be ground to bare bright metal before shooting XRF PMI.',
      clauseGuide: [
        {
          clause: 'NACE SP0472 / ISO 15156-2',
          codeName: 'Sour Service Hardness',
          titleAr: 'ضوابط صلابة الحامضية واللحام التفريغي',
          titleEn: 'Sour Service Weld & HAZ Hardness Caps',
          ruleAr: 'أي منطقة لحام أو HAZ في خدمة H2S يتجاوز فيها القياس المعاير 248 HV10 (22 HRC) تكون عرضة للتشقق الإجهادي الكبريتي SSC.',
          ruleEn: 'Carbon steel weldments in sour service exceeding 248 HV10 (or 200 HBW on weld deposit per SP0472) face Sulfide Stress Cracking risk.',
        },
      ],
      drills: [
        {
          id: 'drill_pwht_2',
          titleAr: 'تدريب API RP 578: اختبار PMI بعد الطحن vs وجود قشرة أكسيد على مِرْفَق أنبوبي (Elbow) من سبيكة P11',
          titleEn: 'Code Handling Drill: Unclean Surface During XRF PMI Alloy Check',
          scenarioAr: 'قرأ فني جهاز XRF PMI على سطح مِرْفَق أنبوبي قديم عليه قشرة طلاء أوكسيد الزنك خفيفة: Mo = 0.01% و Cr = 0.08% (المطلوب لسبيكة P11: 1.0–1.5% Cr و 0.44–0.65% Mo).',
          scenarioEn: 'An XRF PMI reading taken through thin zinc-silicate primer/oxide scale on a supposed P11 elbow reports 0.08% Cr, 0.01% Mo, and 18% Zn.',
          dataReadout: 'Expected Alloy: P11 (1.25Cr-0.5Mo) | Measured: 0.08% Cr, 18% Zn (Coated)',
          questionAr: 'ما الخطوة الصحيحة قبل إعلان المِرْفَق الأنبوبي مخلوطاً (Mixed Alloy NCR)؟',
          questionEn: 'What action must the inspector take before rejecting the fitting as mixed carbon steel?',
          optionsAr: [
            'تنظيف بقعة صغيرة لمعدن لامع نظيف تماماً بالمبرد/الجلخ وإعادة القياس (لأن أشعة XRF تخترق ميكرونات فقط فطلاء الزنك يحجب إشارة Cr/Mo الحقيقية)، فإن بقي Cr < 1% يُرفض فوراً',
            'قبول المِرْفَق دون إعادة فحص بناءً على شهادة المورد الورقية',
            'تحويل المواصفة إلى فولاذ كربوني',
            'إلغاء الحاجة لفحص PMI لجميع المَرافِق الأنبوبية',
          ],
          optionsEn: [
            'Grind a localized spot to bright bare metal and re-shoot XRF (soft X-rays only probe microns, so Zn primer attenuates Cr/Mo); if still <1% Cr, quarantine as rogue alloy NCR',
            'Accept fitting solely on paper MTR without re-testing',
            'Downgrade line class to carbon steel',
            'Waive PMI for all remaining elbows',
          ],
          correctIndex: 0,
          governingClause: 'API RP 578 Section 5 / Surface Preparation',
          explanationAr: 'يستقبل كاشف XRF أشعة فلورية من سطح بعمق ميكرونات قليلة؛ وجود طلاء غني بالزنك أو قشرة سميكة يمتص إشارة الكروم والموليبدينوم.',
          explanationEn: 'Portable XRF fluorescence originates in the top ~10–50 µm; oxide scale or coatings must be buffed to bare bright metal for true alloy verification.',
        },
      ],
    },
  },
};

export const pwhtLevels: CurriculumLevel[] = [
  {
    levelId: 'level1',
    tierCategory: 'professional',
    nameAr: 'تقني معالجة حرارية (Level 1)',
    nameEn: 'PWHT Technician Level 1',
    academicStageAr: 'أساسيات المعالجة الحرارية وضبط المزدوجات والصلادة',
    academicStageEn: 'PWHT fundamentals, thermocouples & hardness verification',
    targetRoleAr: 'تنفيذ ومراقبة دورات PWHT وتثبيت المزدوجات الحرارية',
    targetRoleEn: 'Execute and monitor PWHT cycles and verify post-heat hardness',
    prerequisitesAr: 'معرفة بأساسيات اللحام وعلم المعادن',
    prerequisitesEn: 'Basic welding and metallurgy familiarity',
    trainingHours: 40,
    experienceMonths: 3,
    internationalCerts: ['ASNT / Industry PWHT Level I'],
    applicableCodes: ['ASME VIII', 'ASME B31.3', 'NACE SP0472'],
    responsibilitiesAr: [
      'مراقبة المزدوجات الحرارية والمنحنيات الحرارية أثناء الدورة',
      'توثيق مخططات التسخين والنقع والتبريد واجتياز فحص الصلادة والـ PMI',
    ],
    responsibilitiesEn: [
      'Monitor thermocouples and thermal strip charts throughout heating/soak/cooling',
      'Document temperature profiles and verify post-PWHT hardness & PMI',
    ],
    modules: applyModuleTeachingPatches(
      [
        {
          id: 'mod_pwht_1',
          titleAr: 'الوحدة PWHT-1: دورات إزالة الإجهادات المتبقية وفق ASME B31.3 & VIII',
          titleEn: 'Module PWHT-1: Thermal Stress Relief Cycles per ASME B31.3 & VIII',
          duration: '20 ساعة (10 نظري + 10 عملي)',
          topicsAr: [
            'الأهداف الميتالورجية لـ PWHT: إزالة الإجهادات المتبقية وتطبيع المارتنسيت الهش في HAZ',
            'تصنيف المواد حسب P-Numbers (P-No. 1، P-No. 4/5A، وسبائك الزحف P91 / P-No. 15E)',
            'حساب معدلات التسخين والتبريد القصوى فوق 315°C/425°C وزمن النقع حسب السماكة',
            'تثبيت المزدوجات الحرارية (Thermocouples Type K) باللحام التفريغي السعوي وعرض نطاق التسخين',
          ],
          topicsEn: [
            'Metallurgical objectives of PWHT: residual stress relief and tempering brittle HAZ martensite',
            'ASME P-Number groupings (P-No. 1 carbon steel, P-No. 4/5A Cr-Mo, P-No. 15E Grade 91)',
            'Computing maximum heating/cooling rates and soak holding times per wall thickness',
            'Capacitive-discharge thermocouple attachment and heated band / gradient width rules',
          ],
          learningOutcomesAr: [
            'يبرمج دورة PWHT كاملة شاملة معدل التسخين وحرارة وزمن النقع ومعدل التبريد',
            'يراجع مخطط المسجل الحراري ويتحقق من عدم حدوث صدمة حرارية',
          ],
          learningOutcomesEn: [
            'Program a complete code-compliant PWHT cycle for carbon and Cr-Mo alloy steels',
            'Audit multi-channel temperature recorder charts for soak uniformity and ramp compliance',
          ],
          quizId: 'pwht-cycle-q1',
        },
        {
          id: 'mod_pwht_2',
          titleAr: 'الوحدة PWHT-2: فحص الصلادة الميداني (Brinell/UCI) ومطابقة السبائك PMI',
          titleEn: 'Module PWHT-2: Field Hardness Testing & Positive Material Identification (PMI)',
          duration: '20 ساعة (8 نظري + 12 عملي)',
          topicsAr: [
            'حدود الصلادة القصوى بعد PWHT للوقاية من التشقق الهيدروجيني وخدمة الغاز الحامضي NACE MR0175 (≤ 22 HRC / 248 HV)',
            'اختبارات الصلادة المحمولة (UCI & Leeb Rebound) وتحضير سطح القياس في المعدن الأساسي والـ HAZ واللحام',
            'التحقق الإيجابي من هوية السبائك (PMI) بتقنية XRF و OES لمنع خلط أنابيب الفولاذ الكربوني بأنابيب الكروم-موليبدينوم',
          ],
          topicsEn: [
            'Post-PWHT hardness limits for sour service H2S SSC prevention per NACE MR0175 / ISO 15156 (≤ 22 HRC / 248 HV)',
            'Portable UCI and rebound hardness testing across base metal, HAZ, and weld metal',
            'Positive Material Identification (XRF & OES PMI) preventing alloy mix-ups in refinery piping',
          ],
          learningOutcomesAr: [
            'يجري فحص صلادة بعد PWHT ويقيم النتائج مقابل حدود ASME B31.3 و NACE',
            'يميز عناصر السبائك الحرجة (Cr, Mo, V, Ni) باستخدام جهاز PMI الميداني',
          ],
          learningOutcomesEn: [
            'Execute post-PWHT hardness surveys and evaluate readings against ASME B31.3 and NACE limits',
            'Verify critical alloying elements (Cr, Mo, V, Ni) using portable XRF/OES analyzers',
          ],
          quizId: 'pwht-hardness-q2',
        },
      ],
      PWHT_L1_PATCHES
    ),
    keyFormulas: [
      { nameAr: 'أقصى معدل تسخين في ASME VIII', nameEn: 'ASME VIII Max Heating Rate', formula: 'Rate_heat ≤ 222 °C/hr ÷ t(in)', noteAr: 'فوق 425°C وبحد أقصى 222 °C/hr', noteEn: 'Above 425°C, capped at 222 °C/hr (400 °F/hr)' },
      { nameAr: 'أقصى معدل تبريد في ASME VIII', nameEn: 'ASME VIII Max Cooling Rate', formula: 'Rate_cool ≤ 278 °C/hr ÷ t(in)', noteAr: 'فوق 425°C وبحد أقصى 278 °C/hr', noteEn: 'Above 425°C, capped at 278 °C/hr (500 °F/hr)' },
    ],
    practicalSkillsChecklist: [
      { id: 'p1-cd', skillAr: 'تثبيت مزدوجة Type K منفصلة الأطراف باللحام التفريغي CD على معدن نظيف', skillEn: 'Attach separated Type K thermocouple wires via capacitive discharge onto bright metal', codeStandard: 'AWS D10.10', importance: 'mandatory' },
      { id: 'p1-uci', skillAr: 'قياس صلادة UCI على المعدن الأساسي والـ HAZ ومركز اللحام بعد صقل السطح', skillEn: 'Perform UCI hardness survey across base, HAZ, and weld cap on polished metal', codeStandard: 'NACE SP0472', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'AWS D10.10/D10.10M — Recommended Practices for Local Heating of Welds in Piping', author: 'AWS', standardOrPublisher: 'AWS' },
      { title: 'ASME B31.3 Process Piping — Chapter V Fabrication & Heat Treatment', author: 'ASME', standardOrPublisher: 'ASME' },
    ],
  },
  // LEVEL 2 PWHT
  {
    levelId: 'level2',
    tierCategory: 'level2',
    nameAr: 'المستوى الثاني (أخصائي معالجة حرارية وميتالورجيا — PWHT/Metallurgy L2)',
    nameEn: 'PWHT & Metallurgy Specialist Level 2',
    academicStageAr: 'تصميم النطاقات الحرارية WRC-452، سبائك الكروم-موليبدينوم و P91، وتقييم الإجهاد والحبيبات',
    academicStageEn: 'WRC-452 Local PWHT Band Design, Cr-Mo / Grade 91 Metallurgy & Replication Verification',
    targetRoleAr: 'تحديد عرض نطاقات التسخين والعزل على الفوهات وشِفاه التوصيل (Flanges)، حساب بارامتر Hollomon-Jaffe، وإدارة معالجات الصيانة الموقعية',
    targetRoleEn: 'Calculate local soak/heated/gradient bands per AWS D10.10 & WRC-452, verify Grade 91 Ni+Mn Ac1 windows, and direct metallurgical replication',
    prerequisitesAr: 'اعتماد PWHT Level 1 وخبرة ميدانية ≥ 18 شهراً',
    prerequisitesEn: 'PWHT Level 1 with ≥ 18 months refinery/power plant heat treatment experience',
    trainingHours: 64,
    experienceMonths: 18,
    internationalCerts: ['Certified PWHT Specialist L2', 'Metallographic Field Replication Analyst'],
    applicableCodes: ['AWS D10.10', 'WRC Bulletin 452', 'ASME Sec VIII Div. 1/2', 'ASME Sec II-D'],
    responsibilitiesAr: [
      'حساب عرض نطاق النقع (SB) ونطاق التسخين (HB) ونطاق التدرج العازل (GB) للأنابيب السميكة والفوهات',
      'التحقق من بارامتر Hollomon-Jaffe للتطبيع (Larson-Miller / Temper Parameter) في دورات المصنع والورشة',
      'ضبط معالجة سبائك P91 وفق تركيب النيكل والمنجنيز لتفادي تجاوز Ac1 وتدمير مقاومة الزحف',
    ],
    responsibilitiesEn: [
      'Design Soak Band (SB), Heated Band (HB), and Gradient Control Band (GB) widths per AWS D10.10 & WRC-452',
      'Verify Hollomon-Jaffe Tempering Parameter against simulated PQR PWHT coupons (ASME VIII UCS-85)',
      'Enforce alloy-specific Ni+Mn Ac1 ceilings during Grade 91 (P-No. 15E) local PWHT',
    ],
    modules: [
      {
        id: 'mod_pwht_2_alloys',
        titleAr: 'الوحدة PWHT-2.1: فيزياء النطاق الحراري AWS D10.10 / WRC-452 وهندسة سبائك الزحف P91',
        titleEn: 'Module PWHT-2.1: AWS D10.10 Band Design & Creep-Strength Steel (P91/Cr-Mo) Control',
        duration: '32 ساعة (16 نظري + 16 تصميم حراري)',
        topicsAr: [
          'حساب نطاق النقع SB ونطاق التسخين HB = SB + 4√(Rt) والحد من الانبعاج الموضعي للأنبوب (Thermal Radial Bending)',
          'تأثير عناصر النيكل والمنجنيز (Ni + Mn) في خفض درجة Ac1 لسبائك Grade 91 (حد ASME ≤ 1.50%)',
          'إدارة خطأ التسخين الموضعي عند تلاقي صمام سميك مع أنبوب رقيق الجدار (Heat-Sink Control Zones)',
        ],
        topicsEn: [
          'Sizing Soak Band, Heated Band HB = SB + 4√(Rt), and Gradient Insulation Band per AWS D10.10 / WRC-452',
          'Ac1 depression in Grade 91 (P-No. 15E) due to Ni + Mn content and multi-zone power balancing',
          'Mitigating thermal-sink losses near heavy valve bodies, flanges, and vessel nozzle pads',
        ],
        learningOutcomesAr: [
          'يصمم مخطط توزيع السخانات السيراميكية (Heater Pads) وأماكن المزدوجات لمركبات غير متماثلة السماكة',
          'يحسب أقصى درجة حرارة نقع آمنة لـ P91 دون الاقتراب من خط Ac1 الحرج',
        ],
        learningOutcomesEn: [
          'Architect multi-zone heater pad layouts and thermocouple maps across unequal-thickness valve/pipe transitions',
          'Establish safe Grade 91 soak limits below alloy-specific Ac1 transformation temperatures',
        ],
        technicalSummaryAr:
          'الانتقال من مجرد مراقب مسجلات حرارة إلى مهندس يصمم التوزيع الحراري ويمنع تشقق الإجهاد الحراري أو تدمير بنية الزحف.',
        technicalSummaryEn:
          'Advancing to thermal-band designer who prevents axial bending distortion and protects creep-rupture microstructures in high-temp alloys.',
        reviewNoteAr: 'مراجعة المستوى الثاني: معادلات AWS D10.10 لعرض نطاق التسخين HB وضوابط Grade 91.',
        reviewNoteEn: 'PWHT Level 2 review: AWS D10.10 Heated Band sizing and P-No. 15E Ac1 protection.',
        explanationSections: [
          {
            titleAr: '١. لماذا يفشل نطاق تسخين ضيق جداً بالرغم من وصول مركز اللحام إلى 620°C؟',
            titleEn: '1. Why Too-Narrow a Heated Band Generates New Bending Stress Even at Target Temperature',
            bodyAr:
              'الجزء الساخن يتمدد قطرياً نحو الخارج، بينما يحاصره المعدن البارد القريب ويمنعه من التمدد، فيتولد عزم انحناء محوري يترك إجهاد شد متبقٍ عند الحافة؛ لذا تفرض WRC-452 عرض التسخين المحسوب بمعادلة √(Rt).',
            bodyEn:
              'Radial thermal expansion inside a narrow heated band is restrained by adjacent cold steel walls, creating severe axial bending and yield distortion—making AWS D10.10’s √(Rt) heated-band sizing essential.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_pwht2_band',
            titleAr: 'مثال حسابي: تصميم نطاق النقع ونطاق التسخين HB لأنبوب قطر خارجي 600 mm وسماكة 25 mm',
            titleEn: 'Worked Example: AWS D10.10 Heated Band Width for 600 mm OD, 25 mm Wall Pipe',
            scenarioAr:
              'لحام أنبوب بقطر خارجي 600 mm (نصف القطر R = 300 mm، السماكة t = 25 mm، وعرض تاج اللحام W = 30 mm). احسب أقل عرض لنطاق النقع SB وعرض التسخين HB وفق WRC-452 (معامل Hi = 5).',
            scenarioEn:
              'A 600 mm OD pipe (R = 300 mm, wall t = 25 mm, weld cap width = 30 mm) needs local PWHT under WRC-452 (Hi = 5). Compute SB and minimum HB.',
            formula: 'SB = W + 2t   |   HB = SB + Hi × √(R × t)',
            stepsAr: [
              'نطاق النقع SB = 30 + 2(25) = 80 mm (40 mm على كل جانب).',
              'طول التحليل الحراري √(R×t) = √(300 × 25) = √7500 = 86.6 mm.',
              'عرض نطاق التسخين HB = 80 + 5 × 86.6 = 80 + 433 = 513 mm (≥ 256 mm لكل جانب من اللحام).',
            ],
            stepsEn: [
              'Soak Band width SB = 30 + 2(25) = 80 mm.',
              'Characteristic shell length √(R×t) = √(300 × 25) = 86.6 mm.',
              'Minimum Heated Band HB = 80 + 5 × 86.6 = 513 mm centered on the weld.',
            ],
            conclusionAr: 'يُلزم المقاول بتغطية 513 mm بالسخانات (مثلاً سخانات عرض 13 in + سخانين جانبيين) وعزل إضافي إلى ~900 mm.',
            conclusionEn: 'Heater pads must span ≥ 513 mm with gradient insulation extending further out to ~900 mm.',
          },
        ],
        codeTraining: {
          primaryCode: 'AWS D10.10 Table 1 / WRC Bulletin 452 & ASME B31.3 Table 331.1.1',
          codeRoleAr: 'تطبيق صيغ أبعاد النطاقات الحرارية وعدد المزدوجات المحيطية (أعلى/أسفل/جوانب) لمنع ظاهرة المدخنة الحرارية (Chimney Effect).',
          codeRoleEn: 'Specifying circumferential thermocouple locations (12, 3, 6, 9 o’clock) to detect natural convection stratification.',
          editionNoteAr: 'في الأنابيب الأفقية ترتفع الحرارة لأعلى الأنبوب (الساعة 12) ويبرد القاع (الساعة 6)؛ لذلك تفرض AWS D10.10 تحكم منطقتين مستقلتين Top/Bottom للقطر > NPS 12.',
          editionNoteEn: 'Horizontal pipes exhibit strong top-to-bottom convection stratification; AWS D10.10 mandates multi-zone independent top/bottom control on larger diameters.',
          clauseGuide: [
            {
              clause: 'AWS D10.10 Sec 4.4 & 5.2',
              codeName: 'Multi-Zone Thermocouples',
              titleAr: 'التوزيع المحيطي للتحكم في ظاهرة ارتفاع الهواء الساخن',
              titleEn: 'Circumferential Zone Splitting Against Convection Bias',
              ruleAr: 'في الأنابيب الأفقية الكبيرة تُقسم السخانات إلى مناطق تحكم مستقلة أعلى/أسفل ومزدوجات في مواضع الساعة 12 و 6 للسيطرة على فرق الحرارة.',
              ruleEn: 'Large horizontal pipes require split top/bottom heater control zones with monitored 12 and 6 o’clock thermocouples.',
            },
          ],
          drills: [
            {
              id: 'drill_pwht_2_band',
              titleAr: 'تدريب WRC-452 / AWS D10.10: توصيل دائرة تحكم واحدة لأنبوب أفقي قطره 24 بوصة',
              titleEn: 'Code Handling Drill: Single-Zone Control Risk on Horizontal NPS 24 Pipe',
              scenarioAr:
                'قام فني في الموقع بتركيب سخانين حول محيط أنبوب أفقي قطره 24 بوصة مربوطين بقناة تحكم واحدة ومزدوجة تحكم حراري وحيدة عند الساعة 12 (الأعلى).',
              scenarioEn:
                'A crew wires all circumferential pads on a horizontal NPS 24 pipe into a SINGLE control channel driven solely by one thermocouple at 12 o’clock (top).',
              dataReadout: 'Pipe: NPS 24 Horizontal | Control Zones: 1 | Control TC: 12 o’clock Only',
              questionAr: 'ما المشكلة الحتمية التي ستحدث أثناء النقع وما التعديل الواجب؟',
              questionEn: 'What thermal defect will occur at 6 o’clock, and what setup fix is mandatory?',
              optionsAr: [
                'الحمل الحراري الداخلي يرفع حرارة أعلى الأنبوب عند الساعة 12 فيفصل المتحكم السخانات قبل أن يصل القاع عند الساعة 6 لحرارة النقع ← يلزم تقسيم التحكم لمنطقتين مستقلتين (أعلى/أسفل) وسد فتحات التيار الهوائي بالداخل',
                'سيكون قاع الأنبوب أسخن بمقدار 100°C من الأعلى',
                'الإعداد صحيح ولا يحتاج أي تعديل',
                'يكفي مضاعفة زمن التبريد بالهواء فقط',
              ],
              optionsEn: [
                'Internal thermal convection heats 12 o’clock first, shutting off power while 6 o’clock stays critically under-soaked — mandate split top/bottom control zones plus internal pipe ends baffling',
                '6 o’clock will overheat by 100°C relative to 12 o’clock',
                'Setup is optimal as wired',
                'Double cooling time compensates for uneven soak',
              ],
              correctIndex: 0,
              governingClause: 'AWS D10.10 Section 5.2 (Convection & Zone Control)',
              explanationAr: 'الهواء الساخن يرتفع لأعلى فيترك أسفل الأنبوب بارداً دون معالجة حرارية كافية وقد يتصلد المارتنسيت؛ إضافة سدادات طرفية (Internal Baffles) وتقسيم مناطق التحكم ضروري.',
              explanationEn: 'Buoyant hot gas rises to 12 o’clock, starving 6 o’clock unless split-zone controllers and internal air-draft seals are installed.',
            },
          ],
        },
        quizId: 'q_pwht2_alloys_pack',
      },
      {
        id: 'mod_pwht_2_verification',
        titleAr: 'الوحدة PWHT-2.2: معامل التطبيع Hollomon-Jaffe والفحص الميتالوجرافي الموقعي (Replica)',
        titleEn: 'Module PWHT-2.2: Tempering Parameter (Hollomon-Jaffe) & Field Metallographic Replication',
        duration: '32 ساعة (14 نظري + 18 تطبيق وميتالورجيا)',
        topicsAr: [
          'استخدام معامل التطبيع Larson-Miller / Hollomon-Jaffe TP = T(K) × (C + log₁₀ t) لمطابقة دورات PWHT المصنعية والإصلاحية دون تليين المعدن الأساسي (ASME UCS-85)',
          'تنفيذ تقنية النسخ الميتالوجرافي الموقعي غير الإتلافي (Field Metallographic Replication - FMR) لتقييم البنية المجهرية',
          'التمييز المجهري بين الفيريت/البرليت، البينيت المطبّع، وتكروي الكربيدات (Spheroidization) وتجويفات الزحف (Creep Cavitation)',
        ],
        topicsEn: [
          'Hollomon-Jaffe / Larson-Miller Tempering Parameter TP = T(K)·(C + log₁₀ t) verifying cumulative thermal budgets per ASME VIII UCS-85',
          'Non-destructive Field Metallographic Replication (FMR): grinding, polishing, Nital/Vilella etching, and acetate film pickup',
          'Microstructural identification: pearlite vs tempered martensite/bainite, carbide spheroidization, and Neubauer creep damage ratings',
        ],
        learningOutcomesAr: [
          'يحسب بارامتر التطبيع التراكمي للوعاء عند إضافة دورة إصلاح حرارية ويتأكد من عدم خروجه عن نطاق محاكاة PQR',
          'ينفذ نسخة ميكروسكوبية ميدانية Replica ويقرأ تطور تلف الزحف فيها',
        ],
        learningOutcomesEn: [
          'Evaluate cumulative thermal history with Tempering Parameters against simulated PQR limits per ASME UCS-85',
          'Prepare artifact-free field replicas and classify microstructural aging or overheating damage',
        ],
        technicalSummaryAr:
          'الجمع بين الحساب الدقيق للميزانية الحرارية التراكمية والتشخيص المجهري غير الإتلافي للحفاظ على مقاومة الشد والزحف.',
        technicalSummaryEn:
          'Uniting cumulative thermal-budget math with field replication metallography to verify strength and creep life.',
        reviewNoteAr: 'مراجعة المستوى الثاني: حساب Larson-Miller التراكمي وتطبيق ASME VIII UCS-85.',
        reviewNoteEn: 'PWHT Level 2 review: Simulated coupon thermal equivalence (UCS-85) and FMR interpretation.',
        explanationSections: [
          {
            titleAr: '١. خطر تكرار دورات PWHT دون مراعاة الحد التراكمي (Over-Tempering)',
            titleEn: '1. Yield-Strength Degradation from Excessive Cumulative PWHT Cycles',
            bodyAr:
              'كل ساعة نقع إضافية عند ~620°C تسبب خشونة للكربيدات وتنخفض معها مقاومة الخضوع والشد لصلب P-No. 1/Cr-Mo؛ لذلك يفرض ASME VIII UCS-85 ألّا يتعدى مجموع ساعات تسخين المعدة 80% من زمن النقع المحاكى في اختبار الشد المخبري PQR.',
            bodyEn:
              'Cumulative PWHT holding hours coarsen precipitates and steadily drop yield/tensile strength. ASME VIII Div. 1 UCS-85 ensures shop/repair cycles stay bounded by PQR simulated coupon test hours (80% rule).',
          },
        ],
        workedExamples: [
          {
            id: 'ex_pwht2_hj',
            titleAr: 'مثال تطبيقي: حساب بارامتر Hollomon-Jaffe لحفظ متانة الوعاء خلال دورة إصلاح',
            titleEn: 'Worked Example: Hollomon-Jaffe Tempering Equivalence Check (620°C vs 605°C)',
            scenarioAr:
              'نُفّذت محاكاة PQR عند 620°C (893 K) لمدة 4 ساعات (ثابت المادة C = 20). ما الزمن المكافئ في الإصلاح إذا أُجري عند 605°C (878 K) فقط؟',
            scenarioEn:
              'A PQR coupon simulated 620°C (893 K) for 4.0 hrs (C = 20). Find the equivalent repair soak time at 605°C (878 K) matching the same Tempering Parameter.',
            formula: 'TP = T(K) × (20 + log₁₀(t_hrs))',
            stepsAr: [
              'حساب بارامتر المحاكاة: TP = 893 × (20 + log₁₀ 4) = 893 × 20.602 = 18,398.',
              'حساب زمن 605°C المكافئ: log₁₀ t = (18,398 / 878) − 20 = 20.954 − 20 = 0.954.',
              'الزمن المكافئ: t = 10^0.954 ≈ 9.0 ساعات (أي أن 15°C أقل تحتاج تقريباً ضعف الزمن!).',
            ],
            stepsEn: [
              'Baseline TP = 893 × (20 + log₁₀ 4) = 893 × 20.602 = 18,398.',
              'At 878 K: log₁₀ t = (18,398 / 878) − 20 = 0.954.',
              'Equivalent hold time t = 10^0.954 ≈ 9.0 hrs.',
            ],
            conclusionAr: 'يمكنك تثبيت كفاءة إزالة الإجهاد دون تجاوز السقف المعدني المعتمد.',
            conclusionEn: 'Provides exact thermal equivalence between alternative soak temperatures and PQR limits.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME VIII Div. 1 UCS-85 & ASTM E1351 (Field Replication)',
          codeRoleAr: 'تطبيق اشتراطات محاكاة الدورات الحرارية المتعددة لعينات الصدم والشد (UCS-85) وقواعد تحضير وتصنيف النسخ الميتالوجرافية.',
          codeRoleEn: 'Applying ASME UCS-85 simulated coupon thermal rules and ASTM E1351 microstructural replica standards.',
          editionNoteAr: 'تُشترط محاكاة PWHT على عينات المادة الأساسية واللحام في حال كانت المادة ستتجاوز درجات حرارة التصنيع الأساسية.',
          editionNoteEn: 'ASME UCS-85 exempts P-1 steels from simulated coupon retesting only under tightly defined subcritical boundary conditions.',
          clauseGuide: [
            {
              clause: 'ASME VIII UCS-85(c)',
              codeName: 'Simulated Coupon Rule',
              titleAr: 'قاعدة الـ 80% للزمن التراكمي على الوعاء',
              titleEn: 'The 80% Cumulative Soak Rule',
              ruleAr: 'يجب أن تخضع عينة الاختبار المعيارية المعملية (Test Coupon) على الأقل لـ 80% من إجمالي زمن النقع الفعلي الذي سيتعرض له الوعاء أثناء التصنيع والإصلاح.',
              ruleEn: 'Test coupons shall receive at least 80% of the total aggregate PWHT time at temperature experienced by the production vessel.',
            },
          ],
          drills: [
            {
              id: 'drill_pwht_2_ucs85',
              titleAr: 'تدريب ASME VIII UCS-85: إضافة دورة إصلاح حرارية ثالثة تتجاوز زمن المحاكاة',
              titleEn: 'Code Handling Drill: Exceeding Simulated PQR Soak Hours During Field Repair',
              scenarioAr:
                'مجموعة PQR لمفاعل سميك محاكاة لمدة 5 ساعات عند 690°C. استهلك التصنيع 4 ساعات، وتستلزم عملية إصلاح حالية ساعة إضافية ثالثة (إجمالي 5 ساعات > 80% من المحاكاة وهي 4 ساعات، بل مساوٍ لكل ساعات المحاكاة).',
              scenarioEn:
                'A heavy vessel’s material/PQR test coupons were heat-treated for 5.0 hrs at 690°C. Fabrication used 4.0 hrs; a new repair demands 1.5 hrs more (total = 5.5 hrs vs 4.0 hrs at 80% of 5.0 hrs).',
              dataReadout: 'PQR Sim Hours: 5.0h (80% threshold = 4.0h) | Actual Projected: 5.5h',
              questionAr: 'ما الإجراء الإلزامي طبقاً لـ ASME Sec VIII UCS-85 قبل تنفيذ دورة PWHT الإصلاحية؟',
              questionEn: 'What action is mandatory under ASME VIII UCS-85 prior to the repair PWHT?',
              optionsAr: [
                'تأهيل عينة اختبار ميكانيكي معيارية جديدة (شد + صدم) تتعرض للمدة التراكمية الجديدة (5.5 ساعات وأكثر) لإثبات بقاء الخواص الميكانيكية أعلى من الحد الأدنى قبل تسخين الوعاء',
                'تنفيذ المعالجة فوراً طالما فرق الزمن ساعة ونصف فقط',
                'خفض درجة النقع 100°C وإبقاء نفس المدة بدون إعادة حساب',
                'إجراء اختبار صلادة فقط بديلاً عن اختبار الصدم Charpy',
              ],
              optionsEn: [
                'Heat-treat and destructively test sacrificial/archival coupons (tensile & Charpy) to ≥ 5.5 hrs (or ≥125% of planned total per 80% rule) confirming properties remain compliant before vessel heating',
                'Proceed immediately since 1.5 hrs is minor',
                'Lower soak by 100°C and disregard UCS-85',
                'Substitute surface hardness for tensile/impact verification',
              ],
              correctIndex: 0,
              governingClause: 'ASME Sec VIII Div. 1 UCS-85',
              explanationAr: 'كسر سقف ساعات التطبيع الموثقة في UCS-85 يهدد انخفاض مقاومة الخضوع؛ لذا يلزم تأكيد سلامة الخواص على عينات شاهدة أصلية من نفس الصبة الحرارية.',
              explanationEn: 'Exceeding simulated thermal-budget limits mandates coupon verification proving tensile and notch-toughness properties did not drop below code minimums.',
            },
          ],
        },
        quizId: 'q_pwht2_verify_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'عرض نطاق التسخين AWS D10.10', nameEn: 'Heated Band Width (HB)', formula: 'HB = SB + Hi × √(R × t)', noteAr: 'SB عرض النقع، R نصف القطر، t السماكة', noteEn: 'Hi typically 4–5 to curb radial bending' },
      { nameAr: 'معامل التطبيع Hollomon-Jaffe', nameEn: 'Hollomon-Jaffe Tempering Parameter', formula: 'TP = T(K) × (20 + log₁₀ t_hr)', noteAr: 'يقارن أثر دورات حرارية مختلفة الحرارة والزمن', noteEn: 'Tracks cumulative over-tempering effects' },
    ],
    practicalSkillsChecklist: [
      { id: 'p2-band', skillAr: 'تصميم خرائط التسخين والعزل ومناطق التحكم لأوعية وصمامات متعددة السماكات', skillEn: 'Design multi-zone heater/thermocouple layouts for nozzle-to-shell/valve transitions', codeStandard: 'AWS D10.10', importance: 'mandatory' },
      { id: 'p2-rep', skillAr: 'استخلاص نسخة ميتالوجرافية Replica خالية من الخدوش وقراءة البنية المجهرية', skillEn: 'Prepare field metallographic replicas and identify tempered vs untempered phases', codeStandard: 'ASTM E1351', importance: 'recommended' },
    ],
    referenceTextbooks: [
      { title: 'WRC Bulletin 452 — Recommended Practices for Local Heating of Welds in Pressure Vessels', author: 'J. W. McEnerney / PVRC', standardOrPublisher: 'Welding Research Council' },
      { title: 'Metallography and Microstructures of Welds & Heat-Treated Steels', author: 'ASM Handbook Vol. 9', standardOrPublisher: 'ASM International' },
    ],
  },
  // LEVEL 3 PWHT
  {
    levelId: 'level3',
    tierCategory: 'level3',
    nameAr: 'المستوى الثالث (كبير مهندسي المعالجة الحرارية والميتالورجيا — PWHT L3)',
    nameEn: 'Principal PWHT & Metallurgy Engineer Level 3',
    academicStageAr: 'بدائل PWHT (اللحام بالطبقة المطبّعة Temper Bead)، التحقيق في أخطاء المعالجة، وتشققات إعادة التسخين',
    academicStageEn: 'Controlled Temper-Bead Exemptions, Reheat/Temper-Embrittlement Forensics & Thermal Remediation',
    targetRoleAr: 'اعتماد بدائل PWHT الهندسية عند تعذر التسخين (Temper Bead)، تشخيص فشل المعالجات الكارثي، والتحكيم في تدهور الزحف',
    targetRoleEn: 'Qualify Controlled Deposition / Temper-Bead PWHT exemptions, engineer thermal recovery after Ac1 overshoots, and prevent reheat cracking',
    prerequisitesAr: 'حمل PWHT Level 2 مع خبرة ≥ 48 شهراً في التصنيع والبتروكيماويات',
    prerequisitesEn: 'PWHT Level 2 with 48 months refinery/vessel metallurgical engineering experience',
    trainingHours: 80,
    experienceMonths: 48,
    internationalCerts: ['Principal Metallurgical & PWHT Authority', 'ASME IX / NBIC Temper-Bead Designer'],
    applicableCodes: ['NBIC Part 3 (Supplement 2)', 'ASME Sec IX QW-290', 'API RP 571', 'API RP 934-A'],
    responsibilitiesAr: [
      'تصميم وإقرار إجراءات اللحام البديلة بالطبقة المطبّعة (Half-Bead / Temper Bead Welding) طبقاً لـ NBIC & ASME IX QW-290',
      'إدارة تحقيقات التشقق أثناء المعالجة (Reheat / Stress-Relief Cracking) وتقصف التطبيع (Temper Embrittlement) في مفاعلات Cr-Mo',
      'تحليل ومعالجة حوادث تجاوز الحرارة الحرجة (Ac1 Overshoot) وإصدار قرارات القبول الميتالورجي أو الاستبدال',
    ],
    responsibilitiesEn: [
      'Architect and qualify Controlled-Deposition / Temper-Bead welding exemptions per NBIC & ASME IX QW-290',
      'Diagnose Stress-Relief (Reheat) Cracking and Step-Cooling Temper Embrittlement in Cr-Mo reactors',
      'Direct metallurgical remediation and testing protocols following furnace thermal-excursion incidents',
    ],
    modules: [
      {
        id: 'mod_pwht_3_exemptions',
        titleAr: 'الوحدة PWHT-3.1: بدائل المعالجة الحرارية باللحام المطبّع (Temper Bead QW-290 & NBIC)',
        titleEn: 'Module PWHT-3.1: Controlled Deposition & Temper-Bead PWHT Exemptions (QW-290 / NBIC)',
        duration: '40 ساعة (20 نظري + 20 تصميم إجراءات)',
        topicsAr: [
          'ميكانيكا تنقية الحبيبات وتطبيع منطقة HAZ بتراكب 50% لتمريرات مضبوطة الدخل الحراري (Controlled Ratio 1.5x–2.5x)',
          'تطبيق اشتراطات ASME IX QW-290 و NBIC Part 3 Welding Method 1..5 كبديل عن PWHT في الصيانة المستحيلة تسخينها',
          'ضوابط فحص الصدم Charpy وصلادة السطح في تمريرات التقوية النهائية (Toeing & Grinding Verification)',
        ],
        topicsEn: [
          'Mechanics of grain refinement and self-tempering via controlled overlapping heat-input bead ratios',
          'Qualifying ASME Sec IX QW-290 and NBIC Part 3 Method 1–6 Temper-Bead procedures where PWHT risks distortion or fire',
          'Surface toe-bead stripping/grinding controls and mandatory post-weld NDT hold delays (48–72 hr)',
        ],
        learningOutcomesAr: [
          'يصمم إجراء Temper Bead متكاملاً يشمل أقطار الأسلاك المتدرجة 2.4 -> 3.2 -> 4.0 mm ونسب الدخل الحراري',
          'يحدد متى يرفض استخدام Temper Bead ويُجبر الصيانة على PWHT تقليدي (مثل الخدمة الكاوية أو الحامضية الشديدة)',
        ],
        learningOutcomesEn: [
          'Author ASME QW-290 / NBIC Temper-Bead WPS envelopes defining progressive bead heat-input ratios',
          'Enforce environmental exclusions disallowing Temper-Bead substitution in aggressive caustic/amine/severe H2S streams',
        ],
        technicalSummaryAr:
          'إتقان أعلى مستوى في بدائل المعالجة الحرارية الهندسية عندما يكون التسخين الموضعي غير ممكن فنياً أو يهدد باستواء صمامات وتروس حرجة.',
        technicalSummaryEn:
          'Mastering controlled-deposition temper-bead engineering when conventional PWHT is unfeasible or threatens dimensional integrity.',
        reviewNoteAr: 'مراجعة المستوى الثالث: مقارنة متطلبات ASME IX QW-290 و NBIC Part 3.',
        reviewNoteEn: 'PWHT Level 3 review: ASME Sec IX QW-290 Temper-Bead essential variables and NBIC scope limits.',
        explanationSections: [
          {
            titleAr: '١. كيف تطبع الطبقة الثانية مارتنسيت الطبقة الأولى دون أفران؟',
            titleEn: '1. Thermal Mechanism of Multi-Layer Self-Tempering Without a Furnace',
            bodyAr:
              'الطبقة الأولى منخفضة الدخل الحراري تُنتج منطقة HAZ رقيقة مارتنسيتية؛ وعند وضع الطبقة الثانية بدخل حراري أعلى (~1.5×) تتغلغل موجة الحرارة بضبط دقيق فترفع حرارة HAZ الأولى إلى نطاق 600–680°C فتُطَبّعها وتُنَعّم حبيباتها قبل أن تصل الطبقة الثالثة فتُنهي تنعيم ما سبقها دون توليد HAZ صلب جديد في السطح الأساسي.',
            bodyEn:
              'Layer 1 creates a shallow initial HAZ; Layer 2 deposited at a calibrated higher heat-input ratio drives the 600–680°C isotherm directly across Layer 1’s HAZ—tempering and refining its microstructure without reaching Ac3 on the underlying base plate.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_pwht3_tb',
            titleAr: 'مثال حسابي: ضبط نسب الدخل الحراري في إجراء Temper Bead من 3 طبقات (QW-290)',
            titleEn: 'Worked Example: Checking QW-290 Heat-Input Window Across 3 Temper-Bead Layers',
            scenarioAr:
              'صُممت عينة الاختبار المعيارية PQR وفق ASME QW-290 بدخل حراري للطبقة الأولى 0.70 kJ/mm، والثانية 1.15 kJ/mm، والثالثة 1.25 kJ/mm. أي خطأ ميداني يكسر قاعدة التطبيع؟',
            scenarioEn:
              'A qualified QW-290 PQR specifies Layer 1 = 0.70 kJ/mm, Layer 2 = 1.15 kJ/mm, Layer 3 = 1.25 kJ/mm. Evaluate if field crew welds Layer 1 at 1.20 kJ/mm and Layer 2 at 0.80 kJ/mm.',
            stepsAr: [
              'أنتجت الطبقة الأولى عند 1.20 kJ/mm منطقة HAZ عميقة جداً.',
              'الطبقة الثانية عند 0.80 kJ/mm أضعف حرارياً من الأولى ولن تصل أيزوثيرمات التطبيع لقاع HAZ الطبقة الأولى، ما يترك طبقة مارتنسيت صلبة غير مطبّعة!',
            ],
            stepsEn: [
              'High Layer 1 heat input (1.20 kJ/mm) created an overly deep hardened HAZ.',
              'Lower Layer 2 heat input (0.80 kJ/mm) fails to penetrate and temper Layer 1’s deep HAZ boundary—leaving hard untempered martensite!',
            ],
            conclusionAr: 'ارفض الوصلة فوراً؛ فالإخلال باتجاه تصاعد الدخل الحراري يُسقط الحماية من التشقق.',
            conclusionEn: 'Reject immediately: inverting the controlled layer-to-layer heat-input ratio destroys self-tempering.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME Sec IX QW-290 & NBIC Part 3 Section 2.5.3',
          codeRoleAr: 'إدارة المتغيرات الإضافية في QW-290 مثل تداخل الخرزات، ترتيب الإيداع، وتنظيف أو طحن حافة الطبقة النهائية.',
          codeRoleEn: 'Auditing QW-290 supplementary essentials: bead overlap, progression, and final sacrificial temper layer grinding.',
          editionNoteAr: 'تطبيق QW-290 يتطلب إزالة الخرزة السطحية المُضحّاة (Sacrificial Layer) إن لم تمر فوق حافة التلاقي (Weld Toe) مع المعدن الأساسي.',
          editionNoteEn: 'QW-290 requires strict control of weld-toe buttering so the final cap pass never contacts un-tempered parent steel directly.',
          clauseGuide: [
            {
              clause: 'ASME Sec IX QW-290.4 / QW-409.29',
              codeName: 'Heat Input Ratio Control',
              titleAr: 'متغير نسبة الدخل الحراري بين الطبقات في التطبيع',
              titleEn: 'Per-Layer Heat-Input Ratio Limits',
              ruleAr: 'أي هبوط في دخل الطبقة الثانية بالنسبة للأولى أو خروج عن نسبة الـ % الموثقة في PQR يبطل إجراء Temper Bead.',
              ruleEn: 'Deviations outside PQR-qualified per-layer heat-input bounds invalidate the QW-290 temper-bead exemption.',
            },
          ],
          drills: [
            {
              id: 'drill_pwht_3_tb',
              titleAr: 'تدريب المستوى الثالث: طلب إلغاء PWHT لخزان خدمة أمين (Amine Service) باستخدام Temper Bead',
              titleEn: 'Code Handling Drill: Request to Substitute Temper-Bead PWHT on an Amine Absorber',
              scenarioAr:
                'طلب فريق الصيانة استبدال PWHT لرقعة إصلاح في برج Amine (معرض للتشقق الإجهادي الكربوناتي/الأميني ASCC) بإجراء NBIC Temper Bead بحجة سرعة التسليم.',
              scenarioEn:
                'Maintenance requests substituting NBIC Temper-Bead welding in place of PWHT on an Amine Absorber shell repair (subject to Alkaline/Amine Stress Corrosion Cracking) to accelerate turnaround.',
              dataReadout: 'Service: Rich Amine Absorber | Proposal: NBIC Temper-Bead without PWHT',
              questionAr: 'ما القرار الميتالورجي الملزم لخبير المستوى الثالث؟',
              questionEn: 'What ruling must the Level 3 Welding/Metallurgy Authority issue?',
              optionsAr: [
                'رفض التبديل وإلزام إجراء PWHT: تقنية Temper Bead تُحسّن البنية الميكانيكية وصلابة HAZ ولكنها لا تزيل الإجهادات الشدية المتبقية الكاملة التي تُفعل التشقق التآكلي الإجهادي القلوي ASCC!',
                'الموافقة لأن Temper Bead تزيل 100% من الإجهادات المتبقية كالأفران',
                'الموافقة بشرط زيادة التبريد بالماء',
                'استخدام سلك أوستنيتي 309L بدون PWHT',
              ],
              optionsEn: [
                'REJECT Temper-Bead exemption & mandate thermal PWHT: Temper-bead tempers hardness/toughness ONLY, it does NOT relax bulk residual tensile stress that drives Amine/Caustic SCC!',
                'Approve because Temper-Bead eliminates 100% of residual stresses',
                'Approve if water quenched',
                'Weld with 309L austenitic rod to bypass PWHT',
              ],
              correctIndex: 0,
              governingClause: 'NBIC Part 3 Supplement / API RP 945 / API 571',
              explanationAr: 'الفارق الهندسي الجوهري: الـ Temper Bead تُطَبّع البنية ولا تُخفّض الإجهادات المتبقية (Residual Stress) في الوعاء؛ وبالتالي تمنع HIC الهش ولكنها لا تحمي أبداً في خدمات SCC القلوية أو الكاوية والأمينية.',
              explanationEn: 'Temper-bead refines HAZ hardness/toughness without bulk stress relief; environmental cracking services (Amine, Caustic, H2SO4) strictly mandate thermal PWHT.',
            },
          ],
        },
        quizId: 'q_pwht3_exempt_pack',
      },
      {
        id: 'mod_pwht_3_damage',
        titleAr: 'الوحدة PWHT-3.2: تشققات إعادة التسخين (Reheat Cracking)، تقصف التطبيع، والتعافي من أخطاء التسخين',
        titleEn: 'Module PWHT-3.2: Stress-Relief Cracking, Temper Embrittlement (API 934) & Overshoot Recovery',
        duration: '40 ساعة (20 نظري + 20 تحقيقات فشل)',
        topicsAr: [
          'تشخيص ومعالجة تشققات إعادة التسخين (Reheat / Stress-Relief Cracking) في سبائك 1.25Cr-0.5Mo و Cr-Mo-V وعلاقتها بمعامل ΔG والترسيب الكربيدي',
          'تقصف التطبيع (Temper Embrittlement) في مفاعلات المعالجة الهيدروجينية 2.25Cr-1Mo وفق API RP 934-A ومعادلات J-Factor و X-Bar',
          'خطة التعافي المعملي والهندسي بعد حوادث تجاوز الحرارة الحرجة Ac1 أو انهيار العزل أثناء PWHT',
        ],
        topicsEn: [
          'Mechanics & prevention of Stress-Relief (Reheat) Cracking in coarse HAZs of Cr-Mo-V and austenitic alloys',
          'Controlling Step-Cooling Temper Embrittlement via Bruscato X-bar and Watanabe J-Factor limits per API RP 934-A',
          'Engineering failure investigation and thermal remediation protocol after accidental Ac1 overshoot or power-fail thermal shock',
        ],
        learningOutcomesAr: [
          'يقيّم شهادات مواد 2.25Cr-1Mo باستخدام J-Factor ≤ 100 و X-bar ≤ 15 ppm قبل الموافقة على التصنيع',
          'يضع خطة التحقيق والإنقاذ لوعاء ضغط تعرض لحادث تجاوز Ac1 أو انقطاع كهرباء مفاجئ أثناء النقع',
        ],
        learningOutcomesEn: [
          'Audit Cr-Mo reactor MTRs using Watanabe J-Factor & Bruscato X-bar limits per API RP 934-A',
          'Design forensic recovery & re-normalizing/tempering protocols when PWHT accidents exceed Ac1',
        ],
        technicalSummaryAr:
          'قيادة التحقيقات الهندسية المتقدّمة في أسباب الفشل الميتالورجي وحماية المفاعلات عالية الضغط من التشقق البين-حبيبي وتقصف التشغيل طويل الأمد.',
        technicalSummaryEn:
          'Leading metallurgical failure forensics and protecting heavy-wall hydroprocessing reactors against intergranular cracking.',
        reviewNoteAr: 'مراجعة المستوى الثالث: معادلات API RP 934-A للفسفور/الانتيمون والـ Step Cooling.',
        reviewNoteEn: 'PWHT Level 3 review: API RP 934-A X-bar / J-Factor temper-embrittlement screening.',
        explanationSections: [
          {
            titleAr: '١. آلية تقصف التطبيع واختبار التبريد المتدرج (Step-Cooling)',
            titleEn: '1. Why Tramp Elements Cause Temper Embrittlement in Cr-Mo Hydrocrackers',
            bodyAr:
              'أثناء تشغيل مفاعلات 2.25Cr-1Mo في نطاق 370–570°C تهاجر شوائب مثل P و Sn و Sb و As نحو حدود الحبيبات فترفع درجة تحول اللدونة-الهشاشة (FATT₅₄) بدرجة خطيرة تجعل الوعاء قابلاً للكسر الهش أثناء إيقاف التشغيل البارد والاختبار الهيدروستاتيكي؛ ولذلك يحكمها API 934 بـ J-Factor واختبار Step-Cooling.',
            bodyEn:
              'Long-term service at 370–570°C causes trace tramp impurities (P, Sn, Sb, As) to segregate at grain boundaries, drastically shifting the 54-J fracture transition temperature (vTr54) upward and risking cold brittle failure during startups.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_pwht3_xbar',
            titleAr: 'مثال حسابي: تدقيق معامل بروسكاتو (X-bar) لمستهلك لحام مفاعل 2.25Cr-1Mo حسب API RP 934-A',
            titleEn: 'Worked Example: Evaluating Bruscato X-bar Weld-Metal Purity per API RP 934-A',
            scenarioAr:
              'أظهر تحليل معدن اللحام لمفاعل معالجة هيدروجينية: P = 0.008% (80 ppm)، Sb = 0.0015% (15 ppm)، Sn = 0.005% (50 ppm)، As = 0.006% (60 ppm). هل يفي بحد API 934-A (X-bar ≤ 15 ppm)؟',
            scenarioEn:
              'Weld deposit analysis reports: P = 80 ppm, Sb = 15 ppm, Sn = 50 ppm, As = 60 ppm. Verify API RP 934-A X-bar limit (≤ 15 ppm).',
            formula: 'X-bar = (10·P + 5·Sb + 4·Sn + As) / 100   [in ppm]',
            stepsAr: [
              'البسط = (10 × 80) + (5 × 15) + (4 × 50) + 60 = 800 + 75 + 200 + 60 = 1,135.',
              'X-bar = 1,135 / 100 = 11.35 ppm (≤ 15.0 ppm الحد الأقصى).',
            ],
            stepsEn: [
              'Weighted sum = (10 × 80) + (5 × 15) + (4 × 50) + 60 = 1,135.',
              'X-bar = 1,135 / 100 = 11.35 ppm (≤ 15.0 ppm cap).',
            ],
            conclusionAr: 'السلك مطابق لنقاء API RP 934-A ومقاوم لتقصف التطبيع.',
            conclusionEn: 'Consumable meets API RP 934-A purity limits against temper embrittlement.',
          },
        ],
        codeTraining: {
          primaryCode: 'API RP 934-A & API RP 571 (Temper Embrittlement / Reheat Cracking)',
          codeRoleAr: 'تطبيق صيغ التحقق الكيميائي (J-Factor و X-bar) وضوابط اختبارات Step-Cooling وتوقيت إعادة التطبيع الكامل بعد الأخطاء الحرارية.',
          codeRoleEn: 'Applying API 934-A chemical purity checks, step-cooling shift limits, and Ac1 thermal overshoot remediation.',
          editionNoteAr: 'وفق API RP 934-A، يُفرض Minimum Pressurization Temperature (MPT) على المفاعلات القديمة قبل رفع الضغط لمنع الكسر الهش.',
          editionNoteEn: 'Older high-X-bar Cr-Mo vessels operate under Minimum Pressurization Temperature (MPT) warming envelopes per API RP 934-A.',
          clauseGuide: [
            {
              clause: 'API RP 934-A Sec 5',
              codeName: 'Tramp Element Control',
              titleAr: 'ضوابط J-Factor في الصفائح و X-bar في معدن اللحام',
              titleEn: 'Plate J-Factor and Weld X-bar Purity Caps',
              ruleAr: 'يجب ألا يتجاوز J-Factor للصفائح = (Si+Mn)×(P+Sn)×10⁴ قيمة 100، ولا يتعدى X-bar لمعدن اللحام 15 ppm في الخدمة الهيدروجينية عالية الحرارة.',
              ruleEn: 'Plates require J = (Si+Mn)×(P+Sn)×10⁴ ≤ 100 and weld metal X-bar ≤ 15 ppm in heavy-wall Cr-Mo hydroprocessing reactors.',
            },
          ],
          drills: [
            {
              id: 'drill_pwht_3_ac1',
              titleAr: 'تدريب المستوى الثالث: حادث تجاوز حرارة PWHT في وصلة P91 إلى 840°C (أعلى من Ac1)',
              titleEn: 'Code Handling Drill: Accidental 840°C Overshoot During Grade 91 (P91) PWHT',
              scenarioAr:
                'أثناء معالجة وصلة بخار رئيسي من سبيكة Grade 91 (Ac1 ≈ 800°C)، تعطل منظم الحرارة وارتفع جزء من اللحام إلى 840°C لمدة 25 دقيقة قبل إيقاف السخان وتبريده للهواء.',
              scenarioEn:
                'Due to a controller relay failure during local PWHT of a P91 main steam header (Ac1 ≈ 800°C), one weld zone reached 840°C for 25 minutes before cooling to ambient.',
              dataReadout: 'Alloy: P91 (Ac1 ≈ 800°C) | Peak Excursion: 840°C for 25 min',
              questionAr: 'ما المشكلة الخطيرة في المعدن وما الخيار الهندسي الآمن الوحيد وفق ASME B31.1 & EPRI؟',
              questionEn: 'What metallurgical transformation occurred, and what is the required remediation?',
              optionsAr: [
                'تحولت أجزاء من المعدن إلى أوستنيت جزئي ثم كوّنت مارتنسيت صلب جديد غير مطبّع وفقدت بنية الكربيدات/النيتريدات المقاومة للزحف؛ لا تكفي إعادة التطبيع عند 760°C لأن العمر الزحفي تدمر جزئياً، والقرار الأكثر أماناً هو قطع واستبدال المنطقة المتجاوزة أو إعادة معالجة حرارية كاملة (Normalize 1050°C + Temper) خارجياً',
                'الوصلة سليمة تماماً إذا أعدنا تشغيل ساعة واحدة عند 750°C فقط',
                'رفع الحرارة مرة أخرى إلى 950°C ثم التبريد بالماء',
                'الاكتفاء بقياس الصلادة السطحية وإغلاق التصريح',
              ],
              optionsEn: [
                'Partial re-austenitization dissolved creep-strengthening MX precipitates and produced fresh untempered martensite; simple 760°C re-temper leaves permanently degraded creep life — cut out affected section or execute full re-normalize (1040–1080°C) + temper',
                'Running one more hour at 750°C restores 100% original creep rupture strength',
                'Reheat to 950°C and water quench in place',
                'Accept based solely on Leeb rebound hardness',
              ],
              correctIndex: 0,
              governingClause: 'ASME B31.1 Para. 132 / EPRI Grade 91 Guidelines',
              explanationAr: 'بمجرد كسر Ac1 في Grade 91 تتكون أوستنيت جديد غير متجانس لا يعيده التطبيع عند 760°C لبنيته المارتنسيتية الدقيقة المقاومة للزحف، فتتسارع حفر الزحف Type IV لاحقاً.',
              explanationEn: 'Exceeding Ac1 in Grade 91 alters precipitate dissolution/austenite grain size permanently unless re-normalized at ~1050°C and re-tempered—or replaced.',
            },
          ],
        },
        quizId: 'q_pwht3_damage_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'معامل التلوث بروسكاتو (API 934-A)', nameEn: 'Bruscato X-bar (Weld Metal)', formula: 'X-bar = (10·P + 5·Sb + 4·Sn + As) / 100', noteAr: 'وحدة العناصر ppm والحد القياسي ≤ 15', noteEn: 'Inputs in ppm; target ≤ 15 ppm' },
      { nameAr: 'معامل واتانابي (API 934-A)', nameEn: 'Watanabe J-Factor (Base Plate)', formula: 'J = (Si + Mn) × (P + Sn) × 10⁴', noteAr: 'النسب بالوزن % والحد القياسي ≤ 100', noteEn: 'Wt% elements; refinery limit typically ≤ 100' },
    ],
    practicalSkillsChecklist: [
      { id: 'p3-tb', skillAr: 'تأهيل وإقرار إجراءات Temper Bead بديلة عند تعذر المعالجة الحرارية', skillEn: 'Qualify and audit ASME QW-290 / NBIC Temper-Bead repair procedures', codeStandard: 'ASME IX QW-290', importance: 'mandatory' },
      { id: 'p3-rcfa', skillAr: 'قيادة التحقيق الميتالورجي في تشققات Reheat وحوادث تجاوز Ac1', skillEn: 'Conduct forensic metallurgy evaluation of reheat cracking and Ac1 overshoot failures', codeStandard: 'API RP 934 / EPRI', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'API RP 934-A — Materials and Fabrication of 2.25Cr-1Mo, 2.25Cr-1Mo-0.25V, 3Cr-1Mo, and 3Cr-1Mo-0.25V Heavy Wall Pressure Vessels', author: 'API', standardOrPublisher: 'American Petroleum Institute' },
      { title: 'NBIC Part 3 — Repairs and Alterations (Supplement: Welding Methods as Alternatives to PWHT)', author: 'National Board', standardOrPublisher: 'NBIC' },
    ],
  },
];
