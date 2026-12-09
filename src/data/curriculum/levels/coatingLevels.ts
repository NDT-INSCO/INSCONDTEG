import { CurriculumLevel } from '../../../types';
import {
  applyModuleTeachingPatches,
  ModuleTeachingPatch,
} from '../enrichment/conventionalTeaching';

const COATING_L1_PATCHES: Record<string, ModuleTeachingPatch> = {
  mod_coat_1: {
    technicalSummaryAr:
      'منهجية التحكم السطحي والمناخي لحماية المعادن: قياس السيكرومتر لنقطة الندى (قاعدة +3°C)، درجات السفع الكاشط ISO 8501-1، شريط البروفايل ASTM D4417، واختبار بريسلي للأملاح الذائبة.',
    technicalSummaryEn:
      'Surface preparation & climate control foundations: dew-point psychrometrics (+3°C rule), ISO 8501-1 blast grades, ASTM D4417 Testex anchor profile, and Bresle soluble salt testing.',
    reviewNoteAr: 'مراجعة المستوى الأول: فحوصات ما قبل التطبيق (المناخ، الأملاح، الدرجة السطحية، والخشونة Rz).',
    reviewNoteEn: 'Coating Level 1 review: Pre-primer Hold Point checks (Dew Point, Bresle Salts, Blast Grade, Profile).',
    explanationSections: [
      {
        titleAr: '١. لماذا يفشل أغلى طلاء إيبوكسي بسبب الأملاح أو نقطة الندى؟',
        titleEn: '1. Why Premium Coatings Fail Early Over Invisible Chlorides or Moisture',
        bodyAr:
          'لا يحمل الطلاء مقاومة حقيقية ما لم تتحقق 3 شروط: سطح مسفوع منضبط الخشونة للالتصاق الميكانيكي، وغياب الأملاح الذائبة (التي تجذب الماء بالاسموزية فتنفخ الطلاء)، وحرارة سطح أعلى ≥ 3°C من نقطة الندى لتفادي طبقة ماء مجهرية غير مرئية.',
        bodyEn:
          'Coating longevity relies on three pre-primer gates: sharp angular blast profile for mechanical keying, ultra-low soluble chloride/sulfate salts (preventing osmotic blistering), and steel temp ≥ 3°C above dew point to prevent invisible condensation.',
        pitfallAr:
          'أخذ قراءات شريط Testex باستخدام ورق متوسط (Coarse) عند وجود خشونة تتجاوز 70 µm يسبب تسطيح القمم ويعطي قراءة خاطئة!',
        pitfallEn:
          'Using Coarse Testex tape instead of X-Coarse tape above ~65–75 µm flattens peak impressions and under-reports true anchor profile!',
      },
    ],
    workedExamples: [
      {
        id: 'ex_coat1_dew',
        titleAr: 'مثال تطبيقي: حسم قرار السماح بالسفع والطلاء وفق السيكرومتر ومقياس البروفايل',
        titleEn: 'Worked Example: Go/No-Go Ambient Coating Decision Using Dew Point Delta & Profile',
        scenarioAr:
          'الساعة 6 صباحاً في خزان ساحلي: حرارة الهواء 22°C، الرطوبة النسبية RH = 85% (نقطة الندى المقابلة = 19.4°C). قاس المفتش حرارة جدار الخزان = 21.5°C، وموصلية بريسلي = 35 mg/m² (الحد التعاقدي ≤ 20 mg/m²).',
        scenarioEn:
          'At 06:00 on a coastal tank: Ambient air = 22°C, RH = 85% (Dew point = 19.4°C). Steel substrate temp = 21.5°C. Bresle salt reading = 35 mg/m² (spec cap ≤ 20 mg/m²).',
        formula: 'ΔT = T_steel − T_dew ≥ 3.0 °C',
        stepsAr: [
          'فرق حرارة السطح عن نقطة الندى: ΔT = 21.5 − 19.4 = +2.1 °C (< +3.0 °C المطلوبة).',
          'تركيز الأملاح 35 mg/m² يتجاوز حد 20 mg/m² لمشاريع الغمر.',
        ],
        stepsEn: [
          'Dew-point spread ΔT = 21.5 − 19.4 = +2.1°C (fails ≥ 3.0°C gate).',
          'Soluble salts (35 mg/m²) exceed the ≤ 20 mg/m² immersion specification.',
        ],
        conclusionAr: 'أوقف الطلاء فوراً (No-Go): يغسل السطح بماء عذب ويُجفف وتُنتظر شمس الصباح حتى تتجاوز حرارة المعدن 22.4°C.',
        conclusionEn: 'HOLD / NO-GO: Mandate fresh-water/detergent wash for salt removal and wait until steel ≥ 22.4°C.',
      },
    ],
    codeTraining: {
      primaryCode: 'ISO 8501-1, ISO 8502-4/6, ASTM D4417 & SSPC-SP 10 / NACE No. 2',
      codeRoleAr: 'ضوابط نظافة السطح قبل السفع SSPC-SP 1 (إزالة الشحوم)، التفرقة بين الدرجات Sa 2 و Sa 2½ و Sa 3، وضوابط إزالة الأملاح.',
      codeRoleEn: 'Enforcing SSPC-SP 1 solvent degreasing prior to abrasive blasting and verifying ISO 8501-1 Sa 2½/Sa 3 acceptance.',
      editionNoteAr: 'إلزامية فحص الزيت والشحم بموجب SSPC-SP 1 قبل بدء السفع؛ وإلا فإن حبيبات السفع ستطمر الشحم داخل مسام الفولاذ!',
      editionNoteEn: 'SSPC-SP 1 solvent cleaning MUST precede abrasive blasting—otherwise blast grit hammers grease deep into steel anchor troughs.',
      clauseGuide: [
        {
          clause: 'ISO 8502-4 / SSPC-PA 2 Prep',
          codeName: 'Dew Point Gate',
          titleAr: 'قاعدة +3°C فوق نقطة الندى وسماح الرطوبة ≤ 85%',
          titleEn: '3°C Dew-Point Margin & RH Cap',
          ruleAr: 'يُمنع السفع النهائي أو الطلاء عندما تقل حرارة السطح عن نقطة الندى + 3°C أو عندما تتجاوز الرطوبة النسبية 85% (أو حسب ورقة البيانات الفنية).',
          ruleEn: 'Do not blast or coat if substrate temperature is < 3°C above dew point or ambient RH exceeds 85% (unless manufacturer spec states tighter limits).',
        },
      ],
      drills: [
        {
          id: 'drill_coat_1',
          titleAr: 'تدريب SSPC-SP 1 / ISO 8501-1: بدء السفع الكاشط فوق بقع زيت هيدروليكي',
          titleEn: 'Code Handling Drill: Blasting Directly Over Hydraulic Oil Spills Without SSPC-SP 1',
          scenarioAr:
            'لاحظ المفتش وجود بقع زيت هيدروليكي على صفيحة سطح خزان خام. بدأ مقاول السفع بتشغيل خراطيم الجارنت مباشرة على البقع متوقعاً أن السفع سيزيل الزيت والصدأ معاً.',
          scenarioEn:
            'Hydraulic oil stains sit on an unblasted tank roof plate. The blast crew starts blasting directly with garnet abrasive, claiming blasting strips oil and rust together.',
          dataReadout: 'Condition: Visible Oil on Steel | Action: Direct Abrasive Blasting without SP-1',
          questionAr: 'لماذا يوقف مفتش الطلاءات الوقائية العمل فوراً وفق SSPC-SP 1 و ISO 8501؟',
          questionEn: 'Why must the Coating Inspector issue a Stop-Work Hold per SSPC-SP 1?',
          optionsAr: [
            'طاقة صدم الجارنت تنثر الزيت وتغرقه داخل التضاريس المجهرية للسفع فتفشل طبقة البرايمر في الالتصاق لاحقاً؛ يجب التنظيف المسبق بالمذيب/المنظف (SSPC-SP 1) قبل السفع',
            'العمل صحيح لأن الجارنت يمتص الزيت كلياً',
            'يكفي مسح الغبار بالهواء المضغوط فقط بعد السفع',
            'يؤثر الزيت على سماكة WFT فقط ولا يضر الالتصاق',
          ],
          optionsEn: [
            'High-velocity grit drives and smears oil deep into the anchor troughs and contaminates recycled abrasive — halt blasting and enforce SSPC-SP 1 solvent/detergent cleaning first',
            'Garnet blasting completely vaporizes oil cleanly',
            'Blowing dry compressed air afterward removes oil film',
            'Oil improves primer flow and wetting',
          ],
          correctIndex: 0,
          governingClause: 'SSPC-SP 1 & ISO 8504-2',
          explanationAr: 'الخطوة الأولى الإلزامية قبل أي تنظيف ميكانيكي أو كاشط هي SSPC-SP 1 (إزالة الزيوت والشحوم) لأن الكاشط لا يذيب الهيدروكربونات بل يعيد توزيعها.',
          explanationEn: 'SSPC-SP 1 degreasing is always Step 1 before blast cleaning; abrasives cannot dissolve hydrocarbons and embed contamination across the plate.',
        },
      ],
    },
  },
  mod_coat_2: {
    technicalSummaryAr:
      'ضبط تطبيق ومطابقة الطلاء النهائي: حساب السماكة المتوقعة من نسبة المواد الصلبة %VS، بروتوكول SSPC-PA 2 الإحصائي، وكشف المسام بالإسفنجة الرطبة وباختبار التفريغ الكهربائي عالي الجهد (High-Voltage Holiday Test) وفق NACE SP0188.',
    technicalSummaryEn:
      'Application & final film metrology: WFT/DFT conversion via Volume Solids (%VS), SSPC-PA 2 gauge verification & spot/area acceptance, and NACE SP0188 holiday testing.',
    reviewNoteAr: 'مراجعة المستوى الأول: تصحيح قراءة المعدن الأساسي BMR / الشرائح في SSPC-PA 2 وحساب جهد اختبار كشف المسام عالي الجهد.',
    reviewNoteEn: 'Coating Level 1 review: SSPC-PA 2 shim adjustment / BMR and NACE SP0188 voltage rules.',
    explanationSections: [
      {
        titleAr: '١. آلية تطبيق بروتوكول SSPC-PA 2 للمساحات الكبيرة',
        titleEn: '1. Understanding Spot vs Area Readings Under SSPC-PA 2 Restriction Tiers',
        bodyAr:
          'يتكون "الموضع Spot" من متوسط 3 قراءات مقياس متقاربة داخل دائرة قطرها 4 cm، وتتألف "المنطقة Area (10 m²)" من 5 مواضع متفرقة. يسمح الكود لموضع واحد بالهبوط عن 80% في مستويات التقييد القياسية بينما يجب أن يقع متوسط المنطقة فوق الحد الأدنى المحدد.',
        bodyEn:
          'In SSPC-PA 2, each "Spot" averages ≥ 3 gauge readings within a 4 cm circle, and each 10 m² "Area" averages 5 distributed spots. Average area DFT must meet the specified minimum while individual spots satisfy the selected Restriction Level (e.g., ≥ 80% min DFT at Level 1–3).',
      },
    ],
    workedExamples: [
      {
        id: 'ex_coat2_wft',
        titleAr: 'مثال حسابي: حساب سماكة الطلاء الرطب المطلوبة WFT ومعامل التخفيف',
        titleEn: 'Worked Example: Computing Required Wet Film Thickness (WFT) With 10% Thinner Added',
        scenarioAr:
          'طلاء إيبوكسي نسبة مواده الصلبة بالحجم %VS = 75% (غير مخفف)، مطلوب تحقيق سماكة جافة مستهدفة DFT = 300 µm. خفف الدهّان العبوة بإضافة 10% مذيباً (Thinner) بالحجم. كم WFT المطلوب تطبيقه؟',
        scenarioEn:
          'An epoxy coating has 75% Volume Solids unthinned and targets DFT = 300 µm. The painter adds 10% thinner by volume. Calculate required WFT.',
        formula: 'Effective %VS = %VS_base / (1 + %Thinner)   |   WFT = DFT / Effective %VS',
        stepsAr: [
          'نسبة المواد الصلبة بعد التخفيف بـ 10%: VS_eff = 0.75 / (1 + 0.10) = 0.75 / 1.10 = 68.18%.',
          'السماكة الرطبة المطلوبة: WFT = 300 / 0.6818 = 440 µm (بدلاً من 400 µm دون تخفيف!).',
        ],
        stepsEn: [
          'Thinned Volume Solids = 75% / (1 + 0.10) = 68.18%.',
          'Required Wet Film Thickness = 300 / 0.6818 = 440 µm (up from 400 µm unthinned).',
        ],
        conclusionAr: 'إذا طبق الدهّان 400 µm بعد التخفيف فسينكمش إلى 273 µm جافاً دون المواصفة! يلزمه التوجيه فوراً لتطبيق 440 µm.',
        conclusionEn: 'Spraying 400 µm after thinning yields only 273 µm DFT; adjust wet-gauge target to 440 µm.',
      },
    ],
    codeTraining: {
      primaryCode: 'SSPC-PA 2 (2022) & NACE SP0188 / ASTM D5162',
      codeRoleAr: 'إجراءات التصفير والتحقق بشرائح السمك (Shims) فوق لوحة مسفوعة، وحساب جهد جهاز كشف المسام عالي الجهد للبطانات السميكة.',
      codeRoleEn: 'Executing SSPC-PA 2 two-point shim verification and calculating NACE SP0188 spark test voltages.',
      editionNoteAr: 'جهاز الإسفنجة الرطبة منخفض الجهد (Wet Sponge) مخصص للأغشية ≤ 500 µm (20 mils)، أما البطانات الأسمك من 500 µm فتستخدم اختبار كشف المسام بالتفريغ الكهربائي عالي الجهد (~100–125 V/mil).',
      editionNoteEn: 'NACE SP0188 restricts low-voltage wet-sponge detectors to coatings ≤ 500 µm (20 mils), switching to high-voltage spark testing above 500 µm.',
      clauseGuide: [
        {
          clause: 'NACE SP0188 Table 1',
          codeName: 'Spark Voltage Schedule',
          titleAr: 'ضوابط جهد اختبار كشف المسام بالتفريغ الكهربائي عالي الجهد للبطانات',
          titleEn: 'High-Voltage Spark Setting vs Film Thickness',
          ruleAr: 'لا تتجاوز الجهد المقنن في جدول NACE SP0188 (عادة ~4–5 V/µm أو جدول mils المحدد) حتى لا تحترق سلامة البطانة.',
          ruleEn: 'Match DC/pulsed DC spark voltage strictly to actual DFT per NACE SP0188 Table 1 to prevent dielectric burn-through.',
        },
      ],
      drills: [
        {
          id: 'drill_coat_2',
          titleAr: 'تدريب SSPC-PA 2: استخدام جهاز DFT غير مصحح لخشونة السفع (BMR)',
          titleEn: 'Code Handling Drill: Uncompensated Smooth-Steel Calibration Applied to Blasted Steel',
          scenarioAr:
            'عاير المفتش مقياس DFT على لوح ناعم أملس جداً ثم قاس بطانة إيبوكسي فوق فولاذ مسفوع خشن (Rz = 75 µm) دون استخدام BMR أو التحقق بالرقائق فوق لوح مسفوع. القراءة المطلوبة 250 µm وقرأ الجهاز 262 µm.',
          scenarioEn:
            'A gauge was zeroed on a smooth polished steel test plate and used directly on blasted steel (75 µm anchor profile) without BMR/shim adjustment. Spec min DFT = 250 µm; gauge reads 262 µm.',
          dataReadout: 'Anchor Profile Rz: 75 µm (BMR error ~25–30 µm) | Raw Gauge Read: 262 µm',
          questionAr: 'ما المشكلة الحقيقية في القراءة وفق SSPC-PA 2؟',
          questionEn: 'What does SSPC-PA 2 say about the true coating thickness above the blast peaks?',
          optionsAr: [
            'يضيف البروفايل الخشن نحو ~25–30 µm زائفة فوق قراءة اللوح الناعم (BMR)؛ لذا فإن السمك الفعلي فوق قمم المعدن لا يتعدى ~232–237 µm وهو أقل من الحد المطلوب 250 µm!',
            'الطلاء أسمك من القراءة بـ 30 µm ويستوفي المواصفة بامتياز',
            'الخشونة السطحية لا تؤثر إطلاقاً على المجس المغناطيسي',
            'يكفي قبول القراءة طالما الرقم أكبر من 250',
          ],
          optionsEn: [
            'Uncompensated blast profile adds ~25–30 µm false BMR inflation — true DFT above peaks is only ~232–237 µm, FAILING the 250 µm minimum under SSPC-PA 2!',
            'True coating is actually thicker than 262 µm',
            'Blast profile has zero impact on magnetic DFT gauges',
            'Accept because gauge shows 262 > 250',
          ],
          correctIndex: 0,
          governingClause: 'SSPC-PA 2 Section 5 & Appendix A1 (BMR Correction)',
          explanationAr: 'يقرأ المسبار المغناطيسي المسافة من السطح حتى متوسط قمم السفع (وليس أعلى قمة)؛ إهمال قراءة المعدن الأساسي BMR فوق سطح مسفوع يعطي سماكة أعلى من الواقع بثلث قيمة الخشونة Rz.',
          explanationEn: 'Magnetic Type 2 gauges calibrated on smooth plates read an apparent thickness from the magnetic plane roughly half-way into the profile valleys, inflating real peak-to-top DFT.',
        },
      ],
    },
  },
};

export const coatingLevels: CurriculumLevel[] = [
  {
    levelId: 'level1',
    tierCategory: 'professional',
    nameAr: 'مفتش طلاءات وقائية معتمد (Level 1)',
    nameEn: 'Coating Inspector Level 1',
    academicStageAr: 'أساسيات فحص الطلاءات وتحضير الأسطح ومراقبة السماكة الجافة DFT',
    academicStageEn: 'Coating inspection, ambient checks, blast prep & DFT',
    targetRoleAr: 'فحص الظروف المناخية وتحضير السطح وجودة تطبيق الطلاءات',
    targetRoleEn: 'Inspect ambient psychrometrics, surface profile, WFT/DFT, and pinhole checks',
    prerequisitesAr: 'خلفية أساسية عن حماية المعادن',
    prerequisitesEn: 'Basic metal protection familiarity',
    trainingHours: 40,
    experienceMonths: 3,
    internationalCerts: ['AMPP CIP Level 1', 'BGas-CSWIP Grade 3/2'],
    applicableCodes: ['SSPC-PA 2', 'ISO 8501-1', 'ASTM D4417', 'NACE SP0188'],
    responsibilitiesAr: [
      'فحص نقطة الندى ونظافة السطح وخشونة السفع وسماكة الغشاء الجاف DFT',
      'كشف المسام والثقوب بالإسفنجة الرطبة وباختبار التفريغ الكهربائي عالي الجهد وفق NACE SP0188',
    ],
    responsibilitiesEn: [
      'Verify dew-point margin, blast cleanliness, anchor profile, and Dry Film Thickness',
      'Conduct low-voltage wet-sponge and high-voltage holiday inspection per NACE SP0188',
    ],
    modules: applyModuleTeachingPatches(
      [
        {
          id: 'mod_coat_1',
          titleAr: 'الوحدة COAT-1: الظروف المناخية، نقطة الندى، وتقييم السفع الرملي ISO 8501-1',
          titleEn: 'Module COAT-1: Dew Point Psychrometrics & ISO 8501-1 Surface Preparation',
          duration: '20 ساعة (10 نظري + 10 عملي)',
          topicsAr: [
            'قياس الرطوبة النسبية وحرارة السطح المعدني ونقطة الندى (شرط ارتفاع حرارة المعدن ≥ 3°C فوق نقطة الندى)',
            'درجات السفع الكاشط القياسية ISO 8501-1 (Sa 1، Sa 2، Sa 2½، Sa 3) ومقارنتها بمواصفات SSPC/NACE',
            'قياس خشونة السطح (Surface Anchor Profile) بشريط Testex Replica Tape وفق ASTM D4417 وفحص الأملاح الذائبة Bresle',
          ],
          topicsEn: [
            'Psychrometric checks: relative humidity, substrate temperature, and the ≥ 3°C (5°F) above dew point rule',
            'ISO 8501-1 abrasive blast cleanliness grades (Sa 1, Sa 2, Sa 2½, Sa 3) and SSPC equivalents',
            'Anchor profile measurement via Testex replica tape (ASTM D4417) and Bresle soluble salt testing',
          ],
          learningOutcomesAr: [
            'يحسم قرار السماح بالسفع أو الطلاء بناءً على قراءات نقطة الندى والرطوبة والأملاح',
            'يقيم درجة نظافة السطح وخشونته بدقة قبل تطبيق البرايمر',
          ],
          learningOutcomesEn: [
            'Authorize or halt blasting/coating operations based on dew point delta and salt contamination',
            'Verify blast cleanliness grade and surface profile height prior to primer application',
          ],
          quizId: 'coat-prep-q1',
        },
        {
          id: 'mod_coat_2',
          titleAr: 'الوحدة COAT-2: قياس السماكة الجافة SSPC-PA 2 وفحص الثقوب الكهربائية (Holiday Test)',
          titleEn: 'Module COAT-2: Dry Film Thickness (SSPC-PA 2) & Holiday Pinhole Testing',
          duration: '20 ساعة (8 نظري + 12 عملي)',
          topicsAr: [
            'قياس السماكة الرطبة (WFT) وحساب السماكة الجافة المتوقعة من نسبة المواد الصلبة بالحجم (DFT = WFT × %VS)',
            'معايرة وتطبيق قاعدة القياس SSPC-PA 2 لتقييم قراءات السماكة الجافة (Spot & Area Measurements)',
            'كشف المسام الدقيقة والعيوب العازلة (Holiday Detection) بالإسفنجة الرطبة وبالتفريغ الكهربائي عالي الجهد وفق NACE SP0188',
          ],
          topicsEn: [
            'Wet Film Thickness (WFT) gauging and predicting DFT from Volume Solids (DFT = WFT × %VS)',
            'Calibration on smooth/shim standards and SSPC-PA 2 spot and area acceptance rules',
            'Low-voltage wet sponge vs high-voltage spark holiday testing per NACE SP0188',
          ],
          learningOutcomesAr: [
            'يطبق بروتوكول SSPC-PA 2 لقبول أو رفض سماكة نظام الطلاء الواقي',
            'يختار جهد اختبار كشف المسام الآمن دون إتلاف طبقة الإيبوكسي أو التبطين الداخلي',
          ],
          learningOutcomesEn: [
            'Apply SSPC-PA 2 statistical spot/area rules to accept or reject protective coating systems',
            'Select correct NACE SP0188 test voltages to detect pinholes without dielectric burn-through',
          ],
          quizId: 'coat-dft-q2',
        },
      ],
      COATING_L1_PATCHES
    ),
    keyFormulas: [
      { nameAr: 'السماكة الرطبة مع التخفيف', nameEn: 'Thinned Wet Film Target', formula: 'WFT = Target DFT ÷ (%VS / [1 + %Thinner])', noteAr: 'يجب قياسها فور الرش بالمشط', noteEn: 'Measured immediately with wet-film comb' },
      { nameAr: 'هامش نقطة الندى', nameEn: 'Dew Point Margin', formula: 'ΔT = T_steel − T_dew ≥ 3.0 °C (5 °F)', noteAr: 'شرط أساسي لبدء الطلاء', noteEn: 'Minimum thermal separation before priming' },
    ],
    practicalSkillsChecklist: [
      { id: 'co1-bresle', skillAr: 'استخلاص وقياس ملوحة الكلوريدات بشريط Bresle وفق ISO 8502-6', skillEn: 'Conduct ISO 8502-6 Bresle patch salt extractions on blasted steel', codeStandard: 'ISO 8502-6', importance: 'mandatory' },
      { id: 'co1-pa2', skillAr: 'إجراء تصفير ومعايرة مقياس DFT بمراعاة BMR وحساب Spot/Area وفق SSPC-PA 2', skillEn: 'Verify DFT gauge with shims/BMR and log SSPC-PA 2 spot and area averages', codeStandard: 'SSPC-PA 2', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'SSPC-PA 2 — Procedure for Determining Conformance to Dry Coating Thickness Requirements', author: 'AMPP / SSPC', standardOrPublisher: 'AMPP' },
      { title: 'Good Painting Practice (SSPC Painting Manual Vol. 1)', author: 'SSPC / AMPP', standardOrPublisher: 'AMPP' },
    ],
  },
  // LEVEL 2 COATING
  {
    levelId: 'level2',
    tierCategory: 'level2',
    nameAr: 'المستوى الثاني (مفتش طلاءات وحماية كاثودية — AMPP CIP L2 / CP2)',
    nameEn: 'Senior Coating & Corrosion Inspector Level 2 (AMPP CIP L2)',
    academicStageAr: 'أنظمة التبطين والطلاء الواقي السميك والزنك غير العضوي، اختبارات الالتصاق التدميرية، وتكامل الحماية الكاثودية CP',
    academicStageEn: 'Specialized Linings, Adhesion Testing (ASTM D4541), Cure Audits & Cathodic Protection Integration',
    targetRoleAr: 'التحكم في أنظمة الغمر الإيبوكسية والـ FBE ومثبطات الزنك غير العضوية، وتنفيذ اختبارات السحب والصلابة والحماية الكاثودية',
    targetRoleEn: 'Inspect specialized tank linings, FBE pipe wraps & IOZ primers, execute pull-off adhesion/MEK cure tests, and audit CP compatibility',
    prerequisitesAr: 'حمل AMPP CIP Level 1 وخبرة ميدانية ≥ 24 شهراً',
    prerequisitesEn: 'AMPP CIP Level 1 with ≥ 24 months coating & lining inspection experience',
    trainingHours: 60,
    experienceMonths: 24,
    internationalCerts: ['AMPP CIP Level 2', 'AMPP CP Technician (CP2)'],
    applicableCodes: ['ASTM D4541', 'ASTM D4752 (MEK)', 'ISO 12944', 'NACE SP0169', 'NACE TM0174'],
    responsibilitiesAr: [
      'إجراء اختبارات السحب للالتصاق (Dolly Pull-Off ASTM D4541) وتقييم نمط الكسر (Cohesive vs Adhesive)',
      'التحقق من نضج وتصلب إيثيل سيليكات الزنك (IOZ) باختبار المذيب MEK (ASTM D4752) وخصائص بطانات الخزانات تحت حرارة عالية',
      'تدقيق توافق الطلاءات المدفونة والمغمورة مع أنظمة الحماية الكاثودية (Cathodic Disbondment ASTM G8)',
    ],
    responsibilitiesEn: [
      'Conduct portable pull-off adhesion (ASTM D4541) and cross-hatch checks classifying cohesive vs adhesive failures',
      'Audit Inorganic Zinc cure via MEK rub resistance (ASTM D4752) and shore hardness on thick elastomer linings',
      'Coordinate pipeline FBE/epoxy coatings with Cathodic Protection (-850 mV to -1200 mV CSE over-protection ceilings)',
    ],
    modules: [
      {
        id: 'mod_coat_2_linings',
        titleAr: 'الوحدة COAT-2.1: بطانات الغمر الفولاذية، اختبارات الالتصاق التدميرية ASTM D4541، ونضج الزنك MEK',
        titleEn: 'Module COAT-2.1: Immersion Linings, Pull-Off Adhesion (D4541) & IOZ Cure Verification',
        duration: '30 ساعة (14 نظري + 16 مختبر وتطبيق)',
        topicsAr: [
          'تمييز أنماط الكسر في اختبار السحب ASTM D4541 (فشل التماسك Cohesive مقابل فشل الالتصاق بالمعدن A/B وفشل اللاصق Glue Failure)',
          'تقييم تصلب طلاء الزنك غير العضوي (Inorganic Zinc) باختبار الفرك بـ MEK (درجة 0 إلى 5 في ASTM D4752) وتجنب ظاهرة التشقق الطيني Mudcracking',
          'إدارة نافذة إعادة الطلاء (Recoat Window)، العزل الحراري والتقشير التحتي (Stripe Coating) على حواف اللحام والمسامير',
        ],
        topicsEn: [
          'Classifying ASTM D4541 pull-off dollies: substrate adhesive separation (A/B) vs intra-coat cohesive splits (B, C) vs invalid glue failures',
          'Diagnosing Inorganic Zinc (IOZ) cure via ASTM D4752 MEK solvent rub (Rating 4–5) and preventing excessive-DFT mudcracking',
          'Managing overcoating intervals, amine blush washing on epoxies, and mandatory stripe-coating of welds/edges',
        ],
        learningOutcomesAr: [
          'يفسر نتيجة اختبار شد Dolly ويكتب توصيف الكسر % بدقة دون قبول نتائج فشل الغراء الكاذبة',
          'يوقف تطبيق الطبقة المتوسطة فوق IOZ قبل وصوله لدرجة نضج MEK المطلوبة (≥ 4) في الرطوبة المنخفضة',
        ],
        learningOutcomesEn: [
          'Interpret pull-off dolly fracture planes accurately and reject non-valid glue-line failures per ASTM D4541',
          'Verify IOZ moisture-hydrolysis cure readiness before topcoating to prevent premature topcoat blistering',
        ],
        technicalSummaryAr:
          'الارتقاء بمفتش الطلاءات لتشخيص تفاعلات البلمرة الكيميائية، وقياس قوة الالتصاق الميكانيكية/الكيميائية للبطانات المعقدة.',
        technicalSummaryEn:
          'Advancing inspectors to verify polymer cross-linking cure, adhesion mechanics, and heavy-duty immersion lining durability.',
        reviewNoteAr: 'مراجعة المستوى الثاني: قراءات ASTM D4541 ودرجات MEK في ASTM D4752 ومشكلة Amine Blush.',
        reviewNoteEn: 'Coating Level 2 review: ASTM D4541 fracture modes, MEK cure scale, and epoxy amine blush.',
        explanationSections: [
          {
            titleAr: '١. سر فشل الالتصاق بين طبقات الإيبوكسي في الأجواء الباردة الرطبة (Amine Blush)',
            titleEn: '1. Amine Blush Film Contamination Causing Intercoat Delamination',
            bodyAr:
              'عندما يتصلب إيبوكسي مقسّى بالأمين في جو بارد رطب (<15°C و RH>75%) يتفاعل المصلب مع بخار الماء وثاني أكسيد الكربون مكوناً طبقة شمعية باهتة على السطح تُدعى Amine Blush؛ لو طُليت الطبقة النهائية فوقها دون غسل بالماء والمنظف وصنفرة خفيفة انفصلت الطبقة العليا كالقشرة.',
            bodyEn:
              'When amine-cured epoxies cure in cool damp air, free amine migrates to the surface forming a greasy water-soluble carbamate haze (amine blush). Topcoating without thorough freshwater detergent scrubbing and light sweep blasting guarantees intercoat peeling.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_coat2_pull',
            titleAr: 'مثال تطبيقي: تحليل 3 أقراص سحب اختبارية (Pull-Off Dollies) على بطانة خزان تكرير إيبوكسي',
            titleEn: 'Worked Example: Interpreting ASTM D4541 Pull-Off Test Results on a 3-Coat System',
            scenarioAr:
              'تشترط المواصفة قوة التصاق ≥ 7.0 MPa على بطانة 3 طبقات (A=Substrate، B=Primer، C=Topcoat، Y=Adhesive Glue). ظهرت 3 قراءات: Dolly 1 = 8.5 MPa (100% B/C)، Dolly 2 = 4.2 MPa (90% Y/Z Glue Fail)، Dolly 3 = 5.1 MPa (100% A/B Steel-to-Primer).',
            scenarioEn:
              'Spec requires ≥ 7.0 MPa on a 3-coat system (A=steel, B=primer, C=topcoat, Y=epoxy dolly glue). Results: Dolly 1 = 8.5 MPa (100% B/C); Dolly 2 = 4.2 MPa (90% Y glue failure); Dolly 3 = 5.1 MPa (100% A/B adhesion split).',
            stepsAr: [
              'Dolly 1 (8.5 MPa) ناجحة ومقبولة (> 7.0 MPa).',
              'Dolly 2 (4.2 MPa عند لاصق قرص السحب Y/Z) اختبار باطل إجرائياً ويجب إعادته بلاصق سليم، ولا يدل على فشل الطلاء.',
              'Dolly 3 (5.1 MPa بين الفولاذ والبرايمر A/B) فشل صريح وحرج في التصاق الطلاء بالمعدن (< 7.0 MPa) يدل على تلوث السطح أو ضعف الخشونة!',
            ],
            stepsEn: [
              'Dolly 1 (8.5 MPa): PASS.',
              'Dolly 2 (4.2 MPa in glue Y): INVALID glue failure — repeat test with fresh adhesive, do not count against system.',
              'Dolly 3 (5.1 MPa at A/B Steel-Primer interface): GENUINE ADHESION FAILURE (< 7.0 MPa) pointing to contaminated steel or inadequate blast profile.',
            ],
            conclusionAr: 'ارفض قطاع الخزان الممثل بـ Dolly 3 واعزل سبب التلوث السطحي قبل أي إصلاح.',
            conclusionEn: 'Fail the tank zone represented by Dolly 3 due to verified A/B primer-to-steel failure.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASTM D4541, ASTM D4752 (IOZ Cure) & ISO 12944-5 / SSPC-QP',
          codeRoleAr: 'تطبيق معايير فحص التشقق والالتصاق التدميرية وفحص تجفف الزنك غير العضوي قبل وضع الطبقة الثانية.',
          codeRoleEn: 'Applying ASTM D4541 failure-mode evaluation and ASTM D4752 IOZ cure pass thresholds.',
          editionNoteAr: 'في ASTM D4752، يتطلب طلاء الزنك غير العضوي بالعادة الدرجة 4 أو 5 (لا انتقال زنك أو انتقال خفيف جداً لقطعة القطن المشبعة بـ MEK) قبل الرش فوقه.',
          editionNoteEn: 'Most IOZ specifications require an ASTM D4752 rating of 4 or 5 (50 double-rubs with MEK) prior to mist-coating/topcoating.',
          clauseGuide: [
            {
              clause: 'ASTM D4752 / SSPC-Paint 20',
              codeName: 'IOZ MEK Cure Test',
              titleAr: 'حدود صلاحية طلاء الزنك غير العضوي لقبول الطبقة التالية',
              titleEn: 'Inorganic Zinc Solvent-Rub Cure Gates',
              ruleAr: 'عدم إتمام تفاعل السيليكات مع رطوبة الجو يترك البرايمر طرياً (MEK < 4)؛ تغطيته بإيبوكسي غير مسامي مبكراً يسبب تقشر الطبقة العلوية.',
              ruleEn: 'Low-humidity slows IOZ hydrolysis; topcoating before MEK resistance reaches 4+ risks moisture trapping and topcoat delamination.',
            },
          ],
          drills: [
            {
              id: 'drill_coat_2_ioz',
              titleAr: 'تدريب ASTM D4752: طلاء إيبوكسي فوق برايمر IOZ سمكه 180 µm في جو جاف 20% RH',
              titleEn: 'Code Handling Drill: Over-Thick Mudcracked IOZ Tested at 20% RH',
              scenarioAr:
                'رُش برايمر زنك غير عضوي (المطلوب 75 µm ±15) بسماكة 195 µm على جسر فولاذي في صحراء رطوبتها 20% RH؛ وبتمرير قطنة MEK 50 مرة انحل الزنك تماماً للمعدن (درجة 1) مع تشققات شبكية Mudcracking.',
              scenarioEn:
                'An Inorganic Zinc primer (spec 75 ± 15 µm) was sprayed to 195 µm in a dry 20% RH desert yard. An ASTM D4752 MEK 50-rub test strips bare to steel (Rating 1) alongside visible mudcracking.',
              dataReadout: 'IOZ DFT: 195 µm (vs 75 µm spec) | RH: 20% | MEK Rating: 1 + Mudcracks',
              questionAr: 'ما الإجراء التصحيحي الصحيح لمنع فشل الطلاء الكارثي؟',
              questionEn: 'What corrective disposition must the Coating Level 2 Inspector issue?',
              optionsAr: [
                'رفض التغطية بالكامل؛ السماكة المفرطة أحدثت تشققاً طينياً (Mudcracking) وضعف تماسك، وضعف الرطوبة أخر التصلب (MEK=1) ← يجب إعادة السفع الكاشط للمناطق المتشققة وتخفيف السماكة لـ 75 µm وترطيب الجو/السطح للوصول لـ MEK ≥ 4',
                'تغطيتها مباشرة بطبقة إيبوكسي سميكة لردم التشققات الطينية',
                'غسل التشققات بالماء وإصلاحها بالفرشاة فقط فوق الـ 195 µm',
                'اعتماد النتيجة لأن ارتفاع DFT مفيد دائماً ضد الصدأ',
              ],
              optionsEn: [
                'REJECT and prohibit topcoating: 195 µm caused severe mudcracking & Rating 1 under-cured zinc — sweep/re-blast mudcracked areas down to bare steel, re-apply to 75 µm, and mist/cure to MEK ≥ 4',
                'Seal mudcracks directly with heavy-build epoxy topcoat',
                'Brush-paint over mudcracking without blasting',
                'Accept 195 µm because thicker zinc lasts longer',
              ],
              correctIndex: 0,
              governingClause: 'ASTM D4752 & SSPC-PA 2 Max DFT Cap',
              explanationAr: 'الزنك غير العضوي يتحمل سماكة قصوى ضيقة؛ تجاوز ضعف السماكة يُجفف السطح قبل العمق فينكمش ويتشقق شبكياً (Mudcracking) ولا ينفع تغطيته لأنه يسقط من الجذور لاحقاً.',
              explanationEn: 'IOZ shrinks tightly during cure; heavy build cracks into fragile mudcrack platelets that peel away under topcoat stress—mandating full removal of mudcracked zones.',
            },
          ],
        },
        quizId: 'q_coat2_linings_pack',
      },
      {
        id: 'mod_coat_2_cp',
        titleAr: 'الوحدة COAT-2.2: تآزر الطلاء مع الحماية الكاثودية (CP) وطلاء الأنابيب المدفونة FBE',
        titleEn: 'Module COAT-2.2: Pipeline FBE Coatings & Cathodic Disbondment Interaction (NACE SP0169)',
        duration: '30 ساعة (15 نظري + 15 دراسات CP)',
        topicsAr: [
          'كيمياء الحماية الكاثودية (الأنودات المضحية Mg/Zn مقابل التيار القسري ICCP) وحدود الجهد (-850 mV إلى -1200 mV CSE)',
          'فشل التقشر الكاثودي (Cathodic Disbondment ASTM G8) عند زيادة جهد الحماية أو ارتفاع الرقم الهيدروجيني OH⁻ عند الثقوب',
          'متطلبات طلاء الأنابيب بالإيبوكسي المنصهر حرارياً FBE (التسخين الحثي 230–240°C، اختبار الانحناء والتصاق الماء الساخن)',
        ],
        topicsEn: [
          'Sacrificial vs Impressed Current CP fundamentals and polarized IR-free potential windows (-850 mV to -1200 mV vs CSE)',
          'Mechanisms of Cathodic Disbondment (ASTM G8 / ISO 21809) caused by alkaline OH⁻ & H₂ gas generation at over-protected holidays',
          'Plant-applied Fusion Bonded Epoxy (FBE) & 3LPE pipeline QC: thermal cure DSC Tg delta, hot-water soak, and impact/bend tests',
        ],
        learningOutcomesAr: [
          'يدقق تقرير المسح الإشعاعي والجهدي CIPS/DCVG ويميز بين نقص الحماية الكاثودية وتجاوزها المسبب لتقشر الطلاء',
          'يتحقق من اختبارات المصنع لطلاء أنابيب FBE (معامل DSC ΔTg واختبار الغمر في الماء الساخن وخشونة السفع بالحبيبات الحديدية)',
        ],
        learningOutcomesEn: [
          'Interpret pipeline IR-free polarized potentials and locate coating holidays via DCVG/Pearson surveys',
          'Verify FBE pipe-coating plant DSC cure completeness and hot-water adhesion results per ISO 21809-2',
        ],
        technicalSummaryAr:
          'ربط جودة الطلاء بالبيئة الكهربائية تحت الأرض وتحت سطح البحر لمنع انفصال الأغشية بالهيدروجين والقلوية الزائدة.',
        technicalSummaryEn:
          'Integrating barrier coating integrity with underground/subsea cathodic protection electrochemistry.',
        reviewNoteAr: 'مراجعة المستوى الثاني: معايير NACE SP0169 وتأثير الـ Over-Protection على الطلاء.',
        reviewNoteEn: 'Coating Level 2 review: NACE SP0169 IR-drop correction and cathodic disbondment prevention.',
        explanationSections: [
          {
            titleAr: '١. متى تصبح الحماية الكاثودية عدواً للطلاء (Over-Protection)?',
            titleEn: '1. When Excess Cathodic Protection Destroys Sound Coatings',
            bodyAr:
              'الحماية الكاثودية المعتدلة (-850 mV إلى -1100 mV CSE) تحمي الفولاذ المكشوف في الثغرات؛ أما دفع الجهد تحت -1200 mV (خالي من IR Drop) فيحرر غاز الهيدروجين والهيدروكسيد القلوي OH⁻ بقوة عند حواف الثقوب فيكسر الروابط ويفصل الطلاء بفقاعات واسعة.',
            bodyEn:
              'Optimal CP (-850 to -1100 mV polarized vs CSE) stops bare steel corrosion at pinholes. Driving polarized potential more negative than -1200 mV generates high pH (>12 OH⁻) and H₂ gas bubbles beneath coating edges, triggering rapid Cathodic Disbondment.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_coat2_cp',
            titleAr: 'مثال تطبيقي: حساب الجهد المستقطب الصافي (Instant-Off) بتصحيح سقوط الجهد IR Drop',
            titleEn: 'Worked Example: Evaluating True Instant-Off Polarized CP Potential vs CSE',
            scenarioAr:
              'قاس فني في بئر مراقبة خط أنابيب مطلي بـ FBE قراءة مستمرة (On-Potential) = -980 mV CSE. عند قطع تيار المحول لحظياً (Instant-Off) ارتد الجهد إلى -790 mV CSE.',
            scenarioEn:
              'A test station on an FBE-coated buried pipeline reads -980 mV CSE (Rectifier ON). Instant-Off measurement drops immediately to -790 mV CSE.',
            stepsAr: [
              'سقوط الجهد الأومي في التربة IR Drop = |-980 − (-790)| = 190 mV خطأ ظاهر!',
              'الجهد المستقطب الفعلي على سطح المعدن هو -790 mV (أقل سالبية من الحد المطلوب -850 mV CSE).',
            ],
            stepsEn: [
              'Soil IR-drop artifact = 190 mV.',
              'True polarized steel potential = -790 mV CSE, failing the -850 mV NACE SP0169 criterion.',
            ],
            conclusionAr: 'الأنبوب يعاني نقص حماية كاثودية حقيقي رغم ظاهر القراءة (-980 mV)؛ يلزم رفع تيار المقوم أو إصلاح الثغرات.',
            conclusionEn: 'Pipeline is under-protected despite the deceptive -980 mV ON reading; raise rectifier output or repair large coating holidays.',
          },
        ],
        codeTraining: {
          primaryCode: 'NACE SP0169 / ISO 15589-1 & ISO 21809-2 (FBE)',
          codeRoleAr: 'قواعد استبعاد سقوط الجهد IR Drop عند تقييم جهد الحماية الكاثودية، ومراقبة نافذة الحماية المأمونة للطلاءات.',
          codeRoleEn: 'Applying NACE SP0169 Instant-Off / IR-free measurements and avoiding over-protection disbondment ceilings.',
          editionNoteAr: 'وفق ISO 15589-1 يُقاس جهد القطع الفوري (Instant-Off) خلال 0.1–1.0 ثانية من الفصل لتجنب احتساب جهد التربة الأومي.',
          editionNoteEn: 'ISO 15589-1 requires Instant-Off polarized potential capture to strip soil IR voltage error from true steel polarization.',
          clauseGuide: [
            {
              clause: 'NACE SP0169 Section 6.2 & 6.3',
              codeName: 'CP Polarization & IR Drop',
              titleAr: 'ضوابط تصحيح هبوط الجهد IR وحماية الطلاء من التبليل القلوي',
              titleEn: 'IR-Free Potential Verification & Coating Integrity Limits',
              ruleAr: 'لا يُعتد بقراءة ON وحدها دون تصحيح IR؛ ويجب حصر الجهد المستقطب على خطوط الفولاذ عالية المتانة أو المطلية دون حد التقصف الهيدروجيني/التقشر (-1200 mV CSE).',
              ruleEn: 'IR-drop error must be eliminated when verifying the -850 mV criterion, while keeping polarized potentials above -1200 mV CSE to protect coatings.',
            },
          ],
          drills: [
            {
              id: 'drill_coat_2_cp',
              titleAr: 'تدريب NACE SP0169 / ASTM G8: زيادة جهد مقوم الحماية الكاثودية إلى -1650 mV لحل ضعف منطقة بعيدة',
              titleEn: 'Code Handling Drill: Cranking CP Drain Point to -1650 mV Instant-Off Near FBE/Epoxy Line',
              scenarioAr:
                'لرفع الجهد في نهاية خط طوله 20 كم، رفع الفني تيار مقوم ICCP بحيث بلغ الجهد المستقطب الصافي (Instant-Off) عند نقطة الحقن بالقرب من المصفاة -1650 mV vs CSE.',
              scenarioEn:
                'To boost protection 20 km downstream, an operator raises rectifier current so the Instant-Off polarized potential at the drain point drops to -1650 mV vs CSE on an FBE/epoxy-coated steel trunkline.',
              dataReadout: 'Drain Point Instant-Off Potential: -1650 mV CSE (Cap: -1200 mV CSE)',
              questionAr: 'ما الخطرين الهندسيين الفوريين لهذه العملية عند نقطة الحقن؟',
              questionEn: 'What two severe integrity failures does -1650 mV polarized over-protection trigger?',
              optionsAr: [
                'تقشر كاثودي عنيف لطلاء الفحم/الإيبوكسي (Cathodic Disbondment) بسبب توليد الهيدروكسيد القلوي وغاز الهيدروجين، إضافة إلى خطر التقصف الهيدروجيني (HIC/SSC) في وصلات الفولاذ عالي المقاومة',
                'تزايد سماكة طلاء الإيبوكسي أوتوماتيكياً',
                'زيادة عمر الأنودات الخاملة إلى الأبد',
                'انخفاض درجة حرارة الأنبوب لتحت الصفر',
              ],
              optionsEn: [
                'Severe Cathodic Disbondment peeling the protective coating via OH⁻ / H₂ evolution, plus Hydrogen Embrittlement / Cracking risk on high-strength pipeline steels',
                'Spontaneous coating thickening and self-healing',
                'Infinite ICCP anode bed longevity',
                'Zero impact as long as potential is below -850 mV',
              ],
              correctIndex: 0,
              governingClause: 'NACE SP0169 Cl. 6.2.2 & ISO 15589-1',
              explanationAr: 'كسر سقف الجهد المستقطب الأسفل (~ -1200 mV CSE) يولّد تطور هيدروجين سطحي يفصل الطلاء ويحمل الأنبوب أخطار شقوق إجهادية هيدروجينية؛ الحل إضافة محطة CP متوسطة لا تضخيم نقطة واحدة.',
              explanationEn: 'Excessively negative polarized potentials evolve H₂ gas and elevate local pH, blistering coatings and risking hydrogen stress cracking; distribute intermediate anode beds instead.',
            },
          ],
        },
        quizId: 'q_coat2_cp_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'سقوط الجهد الأومي في الحماية الكاثودية', nameEn: 'CP Polarized Potential Check', formula: 'E_polarized (Instant-Off) = E_on − I × R_soil', noteAr: 'الهدف: −850 إلى −1200 mV مقابل قطب CSE', noteEn: 'Target window: -850 to -1200 mV vs CSE' },
      { nameAr: 'سماكة السحب الآمن ASTM D4541', nameEn: 'Adhesion Margin Ratio', formula: 'Pass when Avg ≥ Min Spec & Failure Mode ≠ Contamination A/B', noteAr: 'فشل الغراء Y غير محتسب ويعاد اختباره', noteEn: 'Glue-only cohesive/adhesive splits invalidate the pull' },
    ],
    practicalSkillsChecklist: [
      { id: 'co2-pull', skillAr: 'تنفيذ وتحليل أنماط الكسر في شد أقراص السحب الاختبارية (Pull-Off Dollies) وفق ASTM D4541 وحساب النسب المئوية', skillEn: 'Execute ASTM D4541 pull-off tests and log exact % fracture plane failure modes', codeStandard: 'ASTM D4541', importance: 'mandatory' },
      { id: 'co2-cp', skillAr: 'قياس الجهد المستقطب Instant-Off وتشخيص مناطق Cathodic Disbondment', skillEn: 'Read Instant-Off CP potentials and identify over-protection disbondment boundaries', codeStandard: 'NACE SP0169', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'NACE Corrosion Engineer’s Reference Book & Coating Failure Analysis Guide', author: 'AMPP / NACE', standardOrPublisher: 'AMPP Press' },
      { title: 'ISO 12944 — Paints and Varnishes: Corrosion Protection of Steel Structures', author: 'ISO', standardOrPublisher: 'ISO' },
    ],
  },
  // LEVEL 3 COATING
  {
    levelId: 'level3',
    tierCategory: 'level3',
    nameAr: 'المستوى الثالث (كبير مهندسي الطلاءات وتحقيقات الفشل — AMPP CIP L3)',
    nameEn: 'Principal Coating & Corrosion Specifier Level 3 (AMPP CIP L3)',
    academicStageAr: 'تأليف مواصفات ISO 12944 C5/CX، طلاءات الحماية من الحريق PFP/TSAs، والتشخيص الهندسي المتقدّم لفشل الطلاء',
    academicStageEn: 'Coatings Spec Writing (ISO 12944 C5/CX, TSA, PFP Intumescents) & Forensic Coating Failure Analysis',
    targetRoleAr: 'تأليف المواصفات الفنية وتأهيل المختبرات والتصاميم طويلة العمر (H > 25 yrs)، والبت في الدعاوى الهندسية وفشل البطانات الكبرى',
    targetRoleEn: 'Author project coating specifications, qualify thermal-spray aluminum (TSA) & PFP fireproofing systems, and lead forensic failure root-cause audits',
    prerequisitesAr: 'حمل AMPP CIP Level 2 مع خبرة ≥ 48 شهراً في مواصفات الطلاءات وتحقيقات الفشل',
    prerequisitesEn: 'AMPP CIP Level 2 with 48 months coating specification or failure-investigation leadership',
    trainingHours: 64,
    experienceMonths: 48,
    internationalCerts: ['AMPP CIP Level 3 / Senior Coating Specialist', 'ISO 12944 Master Specifier'],
    applicableCodes: ['ISO 12944-1..9', 'ISO 2063 (TSA)', 'UL 1709 (PFP)', 'NORSOK M-501', 'ASTM D4541 / SEM-EDS'],
    responsibilitiesAr: [
      'اختيار وتوصيف أنظمة الطلاء لبيئات التآكل القاسية C5 و CX والغمر البحري Im1–Im4 وفق ISO 12944 و NORSOK M-501',
      'تأهيل أنظمة الألمنيوم المرشوش حرارياً (Thermal Spray Aluminum - TSA) للوقاية الجذرية من CUI والطلاءات المنتفخة ضد حرائق الهيدروكربون (PFP Epoxy)',
      'إعداد تقارير التحليل الهندسي الاستقصائي لفشل الطلاء (RCFA) باستخدام SEM-EDS و FTIR وتحديد المسؤولية بين المقاول والمصنّع والمشغل',
    ],
    responsibilitiesEn: [
      'Architect 15–25+ year coating specifications aligned with ISO 12944 C5/CX/Im4 and NORSOK M-501 pre-qualification tests',
      'Qualify Thermal Spray Aluminum (TSA) CUI barriers and UL 1709 hydrocarbon Passive Fire Protection (PFP) intumescent systems',
      'Lead forensic failure investigations (FTIR binder check, SEM-EDS chloride mapping, cross-section DFT microscopy) resolving contractual liability',
    ],
    modules: [
      {
        id: 'mod_coat_3_spec',
        titleAr: 'الوحدة COAT-3.1: هندسة مواصفات ISO 12944 / NORSOK M-501 والرش الحراري TSA والطلاء المقاوم للحريق PFP',
        titleEn: 'Module COAT-3.1: NORSOK M-501 Specs, Thermal Spray Aluminum (TSA) & Hydrocarbon PFP Systems',
        duration: '32 ساعة (16 نظري + 16 تصميم مواصفات)',
        topicsAr: [
          'تصنيف البيئات التآكلية ISO 12944-2 (C1..C5، CX البحري القاسي، Im1–Im4) وفئات المتانة حتى فائقة الطول (VH > 25 سنة)',
          'تصميم وإقرار أنظمة الألمنيوم المرشوش حرارياً TSA (ISO 2063 / NORSOK System 2): متطلبات الخشونة Sa 3، البروفايل 75–100 µm، والسيلر السيليكوني لمقاومة CUI حتى 450°C',
          'ضوابط الطلاء المنتفخ المقاوم للحريق الهيدروكربوني PFP (UL 1709 / ISO 22899): سماكة الحماية، شبك التسليح، وتأهيل الصدم/الحرارة',
        ],
        topicsEn: [
          'Specifying ISO 12944-2 / -5 corrosivity categories (C5, CX offshore, Im4 with CP) and Very High (> 25 yr) durability qualification',
          'Thermal Spray Aluminum (TSA per NORSOK M-501 Sys 2 & ISO 2063): Sa 3 white metal, 75–100 µm profile, 200–350 µm metal deposit, plus sealer',
          'Hydrocarbon Passive Fire Protection (PFP) epoxy intumescents (UL 1709): mesh pin pinning, exact Hp/A steel thickness DFT, and primer compatibility',
        ],
        learningOutcomesAr: [
          'يؤلف مواصفة طلاء شاملة تحدد متطلبات الاختبار المسبق (Cyclic Salt/UV/SO2 ISO 12944-9) ومعايير السفع والسماكات لكل نظام',
          'يشرف على تأهيل أنظمة TSA و PFP دون خلطها ببطانات عادية لا تتحمل إجهادات الحرارة أو الحريق',
        ],
        learningOutcomesEn: [
          'Draft auditable NORSOK M-501 / ISO 12944 specs tying pre-qualified lab tests directly to steel fabrication/field QCPs',
          'Audit TSA sacrificial thermal-barrier execution and hydrocarbon PFP intumescent reinforcement/DFT tolerances',
        ],
        technicalSummaryAr:
          'تحويل المواصفات من عبارات تسويقية عامة إلى عقود هندسية مغلقة الثغرات تضمن عمر تشغيل 25 عاماً في أقسى البحار والمصافي.',
        technicalSummaryEn:
          'Closing specification loopholes to achieve 25+ year maintenance-free protection in severe offshore and refinery assets.',
        reviewNoteAr: 'مراجعة المستوى الثالث: تصنيفات NORSOK M-501 ومقارنة TSA ضد فينوليك إيبوكسي للوقاية من CUI.',
        reviewNoteEn: 'Coating Level 3 review: NORSOK M-501 System matrix and TSA vs Phenolic Epoxy for high-temp CUI.',
        explanationSections: [
          {
            titleAr: '١. لماذا تُعد طبقة الألمنيوم المرشوش حرارياً TSA الحل الذهبي لمشكلة CUI؟',
            titleEn: '1. Why Thermal Spray Aluminum (TSA) Outperforms Organic Paints Against CUI',
            bodyAr:
              'الطلاءات العضوية (حتى فينوليك إيبوكسي) تتحلل فوق ~180–230°C أو تتلف عند الصدم الميكانيكي وتترك الفولاذ يتآكل بسرعة تحت العزل؛ بينما يوفر TSA حاجزاً معدنياً يمتد حرارياً حتى >450°C وبفضل فرق الجهد يعمل كأنود مُضحٍّ يحمي الفولاذ تلقائياً في أي خدش بوجود رطوبة العزل.',
            bodyEn:
              'Organic epoxies degrade thermally above ~180–230°C and allow rapid undercutting at pinholes. Arc-sprayed TSA survives >450°C continuous operation and provides true galvanic sacrificial protection across scratches under wet insulation.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_coat3_pfp',
            titleAr: 'مثال تطبيقي: ضبط سماكة الطلاء المنتفخ المقاوم للحريق PFP بناءً على معامل Hp/A للعمود',
            titleEn: 'Worked Example: Selecting Hydrocarbon PFP Epoxy DFT from Section Factor Hp/A',
            scenarioAr:
              'عمود فولاذي H-Beam محيطه المعرض للحريق Hp = 1.44 m ومقطع مساحته A = 0.0080 m². جدول الشركة المصنعة UL 1709 لحماية ساعتين يشترط: Hp/A = 120 ⇒ 6.0 mm، Hp/A = 180 ⇒ 8.5 mm، Hp/A = 220 ⇒ 10.5 mm. ما سماكة PFP المطلوبة؟',
            scenarioEn:
              'A refinery pipe-rack H-beam has heated perimeter Hp = 1.44 m and cross-sectional area A = 0.0080 m². UL 1709 2-hr schedule specifies: Hp/A 120 -> 6.0 mm; Hp/A 180 -> 8.5 mm; Hp/A 220 -> 10.5 mm. Determine PFP DFT.',
            formula: 'Section Factor = Hp / A  [m⁻¹]',
            stepsAr: [
              'احسب معامل المقطع: Hp / A = 1.44 / 0.0080 = 180 m⁻¹.',
              'اقرأ السماكة المقابلة لحماية ساعتين عند Hp/A = 180: سماكة 8.5 mm.',
            ],
            stepsEn: [
              'Section Factor Hp/A = 1.44 / 0.0080 = 180 m⁻¹.',
              'Lookup 180 m⁻¹ for 2-hr UL 1709 rating: requires 8.5 mm cured PFP epoxy DFT.',
            ],
            conclusionAr: 'لو طُبقت 6.0 mm فقط لسخن الفولاذ فوق 538°C وانهار الهيكل قبل مرور الساعتين؛ يلزم الالتزام بـ 8.5 mm مع شبكة التسليح.',
            conclusionEn: 'Mandate 8.5 mm PFP + carbon/galvanized mesh per Hp/A = 180 m⁻¹ to delay critical 538°C steel collapse for 2 hours.',
          },
        ],
        codeTraining: {
          primaryCode: 'NORSOK M-501 (Ed. 7), ISO 12944-9 (CX Offshore) & ISO 2063 (TSA)',
          codeRoleAr: 'تطبيق شروط السفع القصوى (Sa 3 في الغمر والـ TSA) وربط جداول التأهيل المخبري للموافقة على المورد.',
          codeRoleEn: 'Enforcing NORSOK M-501 pre-qualification testing gates and ISO 2063 TSA adhesion/bend criteria.',
          editionNoteAr: 'في NORSOK M-501، لا يكفي مجرد فحص المورد في المشروع؛ يجب أن يجتاز نظام الطلاء اختبارات الدورة المناخية 4200 ساعة في مختبر معتمد قبل الاعتماد في المواصفة.',
          editionNoteEn: 'NORSOK M-501 / ISO 12944-9 strictly requires 4,200-hour cyclic weathering pre-qualification certificates before contractor mobilization.',
          clauseGuide: [
            {
              clause: 'NORSOK M-501 Section 6 / Table 1',
              codeName: 'TSA Prep & Seal',
              titleAr: 'اشتراطات سطح الرش الحراري للألمنيوم Sa 3 والاختبار السحبي',
              titleEn: 'TSA Surface Prep (Sa 3) & Pull-Off Threshold',
              ruleAr: 'يتطلب TSA نظافة بيضاء Sa 3 وخشونة حادة 75–100 µm والتصاق سحب لا يقل عن 9.0 MPa (أو 5 MPa في حالات محلية) ولا يُطلى فوقه طلاء سميك يسد مساميته الجلفانية المُضحّاة بل سيلر خفيف فقط.',
              ruleEn: 'TSA demands ISO Sa 3 white metal cleanliness, sharp 75–100 µm profile, high tensile bond (≥ 5–9 MPa), and thin penetrating sealer rather than thick barrier topcoats.',
            },
          ],
          drills: [
            {
              id: 'drill_coat_3_tsa',
              titleAr: 'تدريب NORSOK M-501: استخدام رمل سيليكا ناعم ودرجة Sa 2 قبل الرش الحراري للألمنيوم TSA',
              titleEn: 'Code Handling Drill: Substandard Sa 2 Steel Shot Prep for Thermal Spray Aluminum',
              scenarioAr:
                'في مصنع، استعمل المقاول كريات صلب دائرية (Round Steel Shot) ووصل فقط لدرجة تنظيف Sa 2 وبروفايل 40 µm لتحضير وعاء ضغط قبل تطبيق الرش الحراري للألمنيوم TSA.',
              scenarioEn:
                'A fabrication shop uses round steel shot yielding ISO Sa 2 cleanliness and a shallow 40 µm dimpled profile prior to arc-spraying 250 µm TSA onto a CUI-prone vessel.',
              dataReadout: 'Prep: Round Shot, Sa 2, 40 µm Profile | Coating: Arc-Sprayed 250 µm TSA',
              questionAr: 'لماذا سينفصل الألمنيوم كصفائح معدنية كاملة وما المتطلب الإلزامي؟',
              questionEn: 'Why will the TSA shell peel in sheets, and what surface prep is mandatory?',
              optionsAr: [
                'يتمدد TSA ميكانيكياً فقط بالتعشيق الحاد؛ الكريات الدائرية ودرجة Sa 2 بعمق 40 µm تمنع التعشيق فتنسلخ الطبقة بالكامل ← يُفرض السفع بمكسر زاوي حاد (Angular Steel Grit / Al₂O₃) لدرجة Sa 3 وبروفايل 75–100 µm',
                'العمل مقبول لأن الألمنيوم يلحم كيميائياً بالفولاذ بالانصهار',
                'يكفي رش طبقة سيلر إيبوكسي قبل الألمنيوم',
                'تخفيض سماكة الألمنيوم إلى 50 µm يحل المشكلة',
              ],
              optionsEn: [
                'TSA bonds strictly by mechanical interlocking into sharp undercuts — round shot and shallow Sa 2 cause catastrophic spalling! Mandate angular grit (aluminum oxide/steel grit) to ISO Sa 3 and 75–100 µm profile',
                'Acceptable because sprayed aluminum metallurgically fusion-welds to carbon steel',
                'Apply epoxy sealer under the TSA to glue it on',
                'Thin TSA down to 50 µm to stay adhered',
              ],
              correctIndex: 0,
              governingClause: 'NORSOK M-501 System 2 & ISO 2063-1',
              explanationAr: 'لا يوجد انصهار معدني في الرش القوسي البارد نسبياً؛ البروفايل الحاد الزاوي العميق (75–100 µm) ونظافة Sa 3 الخالية تماماً من بقايا القشور والزيوت هي السر الوحيد لبقاء TSA.',
              explanationEn: 'Thermal spray bonding is mechanical interlocking into jagged anchor peaks; round shot burnishes surfaces and Sa 2 leaves scale pockets that shear under thermal cycling.',
            },
          ],
        },
        quizId: 'q_coat3_spec_pack',
      },
      {
        id: 'mod_coat_3_forensic',
        titleAr: 'الوحدة COAT-3.2: التشخيص الهندسي المتقدّم لفشل الطلاء (RCFA) بالفحص المجهري والتحليل الطيفي FTIR / SEM',
        titleEn: 'Module COAT-3.2: Forensic Coating Failure Analysis (FTIR, SEM-EDS & Contractual Arbitration)',
        duration: '32 ساعة (16 نظري + 16 قضايا فشل حقيقية)',
        topicsAr: [
          'أطلس تشخيص أعطال الطلاءات: التنفّط الأسموزي، التقشّر البين-طبقي، التشقق الإجهادي، التصبّن (Saponification)، والتلوث تحت السطحي',
          'تقنيات التحليل المعملي الاستقصائي: فحص المقطع العرضي المجهري لقياس طبقات الغشاء، التحليل الطيفي FTIR لكشف خطأ نسب الخلط (A:B Ratio)، ومجهر SEM-EDS لتحليل أملاح/عناصر واجهة الكسر',
          'بناء ملف التحقيق التعاقدي المحايد وتحديد المسبب (مواصفة ناقصة أم تطبيق خاطئ أم مادة منتهية/رديئة)',
        ],
        topicsEn: [
          'Coating failure pathology: osmotic vs solvent-entrapment blistering, alkyd saponification on zinc/concrete, mudcracking, and intercoat checking',
          'Laboratory forensic toolkit: cross-section microscopic layer thickness verification, FTIR spectroscopy verifying mix ratios, and SEM-EDS chloride/contaminant mapping',
          'Evidence-backed root cause attribution isolating spec design flaws, shop prep/cure negligence, or raw material batch defects',
        ],
        learningOutcomesAr: [
          'يميز معملياً وميدانياً بين فقاعات احتباس المذيبات الجافة وفقاعات التناضح الاسموزي السائلة قلوية/ملحية المحتوى',
          'يدمج نتائج فحص الشرائح العرضية مع طيف FTIR ليحسم هل خالف المقاول نسب خلط المصلّب أم لا',
        ],
        learningOutcomesEn: [
          'Differentiate osmotic blistering (liquid salt pocket) from solvent-entrapment blistering (dry hollow pockets under topcoat)',
          'Synthesize cross-section DFT microscopy and FTIR spectra to audit binder curing & A:B mix ratio disputes',
        ],
        technicalSummaryAr:
          'إتقان أعلى مهارة استشارية في مجال الحماية السطحية: تحويل تقشر طلاء بملايين الدولارات إلى حقيقة علمية ثابتة بالأدلة المعملية.',
        technicalSummaryEn:
          'Delivering definitive forensic attribution in multi-million-dollar coating failures via microscopy, FTIR, and SEM-EDS.',
        reviewNoteAr: 'مراجعة المستوى الثالث: التمييز بين Osmotic Blistering و Solvent Entrapment وتشخيص التصبن Saponification.',
        reviewNoteEn: 'Coating Level 3 review: Osmotic vs solvent blisters, alkyd saponification, and FTIR mix verification.',
        explanationSections: [
          {
            titleAr: '١. كيف تفرق تحت العدسة بين التنفط الاسموزي والتنفط المذيبي؟',
            titleEn: '1. Forensic Clues: Osmotic Blistering vs Solvent Entrapment',
            bodyAr:
              'عند ثقب فقاعة التنفط بسكين دقيق: إذا خرج سائل شفاف أو أصفر حمضي/ملحي يكشف عنه شريط pH وفحص SEM-EDS في قاعدة الفولاذ عن كلوريد أو أمين ذائب فالفشل اسموزي (غالباً تلوث أملاح قبل البرايمر)؛ أما إذا كانت الفقاعة جافة بين الطبقة الوسطى والعليا وظهر طعم مذيب متبقي وسمك مزدوج في الطبقة العلوية فسببه حبس المذيبات بفعل رطوبة أو سماكة زائدة وتجفف سريع.',
            bodyEn:
              'When lanced under a 50× microscope: blisters holding liquid containing chlorides/sulfates at the steel interface indicate osmotic contamination (poor washing prior to priming); dry hollow blisters between topcoat/midcoat accompanied by thick film indicate rapid surface skinning trapping residual solvents.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_coat3_rcfa',
            titleAr: 'مثال تشخيصي: تحليل عينة تقشر بيني لطلاء إيبوكسي فوق برايمر سيليكات زنك (IOZ)',
            titleEn: 'Worked Example: Forensic Diagnosis of Large Delaminated Topcoat Peels Over Concrete/Zinc',
            scenarioAr:
              'تقشّر طلاء ألكيدي (Alkyd Topcoat) على ألواح محمية ببرايمر زنك غني ومجلفن في محطة بحرية بعد 4 أشهر، وظهرت مادة صابونية بيضاء لزجة تحت القشور عند درجة pH = 11.',
            scenarioEn:
              'An alkyd enamel applied directly over fresh hot-dip galvanized / zinc-rich primer peels off in greasy sheets after 4 months outdoors, leaving soapy white residue testing pH 11 at the interface.',
            stepsAr: [
              'الزنك يتفاعل مع رطوبة الجو منتجاً هيدروكسيد الزنك القلوي (pH ~10–12).',
              'الألكيد مركب إستر زيت نباتي حساس للقلويات؛ عند تلامسه مع الزنك القلوي يحدث تفاعل "التصبن Saponification" فيتحول الغراء العضوي إلى صابون زنكي زلق ينفصل تماماً.',
            ],
            stepsEn: [
              'Zinc surfaces react with atmospheric moisture forming alkaline zinc hydroxide (pH 10–12).',
              'Oil-modified alkyd esters hydrolyze under alkali contact ("Saponification"), converting the coating binder at the interface into brittle/greasy soap.',
            ],
            conclusionAr: 'السبب الجذري هو خطأ المواصفة (Spec Error): حظر استخدام ألكيد أو بولي إستر زيتي مباشرة فوق زنك أو خرسانة طازجة وفرض إيبوكسي مقاوم للقلويات.',
            conclusionEn: 'Root cause = Specification Design Error: never specify alkyds over galvanized/zinc steel or green concrete; use alkali-resistant epoxy tie-coats.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASTM D714 (Blistering), ASTM D4138 (Cross-Section DFT) & NACE Failure Manual',
          codeRoleAr: 'تطبيق التصنيف المعياري لحجم وكثافة الفقاعات (ASTM D714) وإجراءات حفظ العينات المرجعية الاستقصائية وسلاسل الحيازة (Chain of Custody).',
          codeRoleEn: 'Applying ASTM D714 blister sizing, ASTM D4138 destructive cross-section profiling, and legal sample preservation.',
          editionNoteAr: 'في التحليلات الاستقصائية، أخذ العينة بسكين عادي قد يلوثها بأملاح اليد؛ تُجمع القشور والرقائق بقفازات خالية من البودرة في أكياس محكمة مع عينات من الطلاء السليم المجاور للمقارنة (Control Sample).',
          editionNoteEn: 'Always bag failed paint flakes using nitrile gloves alongside adjacent intact control samples so SEM-EDS/FTIR can compare baseline vs contaminated interfaces.',
          clauseGuide: [
            {
              clause: 'ASTM D4138 / ASTM D714',
              codeName: 'Forensic Film Profiling',
              titleAr: 'التشخيص الطبقي في المقاطع الميكروسكوبية',
              titleEn: 'Cross-Section Microscopic Layer Auditing',
              ruleAr: 'يوثق اختبار Tooke / SEM مقطع كل طبقة مفردة (برايمر/وسط/علوي) وحبيبات الزنك/السفع والغبار الفاصل لحسم نقطة بدء الانفصال.',
              ruleEn: 'Destructive cross-section microscopy isolates exact individual coat DFTs and reveals entrapped dust, mill scale, or cohesive fracture depth.',
            },
          ],
          drills: [
            {
              id: 'drill_coat_3_rcfa',
              titleAr: 'تدريب RCFA: عينة خزان كيميائي بها فقاعات مملوءة بسائل حمضي و SEM-EDS يظهر Cl=12% على الظهر الداخلي للقشرة',
              titleEn: 'Code Handling Drill: Wet Blisters Revealing 12% Chlorine on Paint Underside via SEM-EDS',
              scenarioAr:
                'ظهر تنفط شديد (ASTM D714 Size 4 Dense) بعد 6 أشهر من تشغيل خزان ماء مالح. وُجد داخل الفقاعات سائل مالح مع معدن نظيف متآكل خفيف؛ وأظهر فحص ظهر القشرة بالـ SEM-EDS ذروة كلور عالية (12%) بينما أظهر FTIR مطابقة مثالية لنسبة خلط الإيبوكسي A:B.',
              scenarioEn:
                'Severe blistering (ASTM D714 #4 Dense) develops in a seawater tank after 6 months. Lancing releases liquid; SEM-EDS on the underside of peeled primer detects 12% Chlorine while FTIR confirms flawless epoxy A:B curing chemistry.',
              dataReadout: 'Blisters: Wet Liquid | SEM-EDS Underside: 12% Cl | FTIR Mix Ratio: Compliant',
              questionAr: 'ما الاستنتاج الهندسي الاستقصائي الصحيح بشأن الجهة المسؤولة والسبب الجذري؟',
              questionEn: 'What is the definitive forensic attribution based on these lab findings?',
              optionsAr: [
                'الطلاء سليم كيميائياً (نفي عيب المصنّع عبر FTIR)؛ السبب الجذري هو تلوث السطح الفولاذي بأملاح الكلوريدات قبل تطبيق البرايمر (فشل غسل وتنظيف السطح من المقاول أو إغفال فحص Bresle)',
                'السبب خلل في مصنع الطلاءات بسبب سوء تركيبة الإيبوكسي',
                'السبب ارتفاع سماكة الطبقة النهائية 10 ميكرون فقط',
                'لا يمكن تحديد السبب من الكلور والسوائل',
              ],
              optionsEn: [
                'Manufacturer resin/cure fault is ruled out by compliant FTIR; definitive root cause is soluble chloride salt left on blasted steel before priming (surface-prep failure / omitted Bresle gate) driving osmotic blistering',
                'Paint manufacturer batch formulation defect',
                'Minor 10 µm over-thickness of topcoat',
                'Inconclusive evidence',
              ],
              correctIndex: 0,
              governingClause: 'ISO 8502-6 / ASTM D714 / Coating Failure Forensics',
              explanationAr: 'تكامل الدليلين قاطع: إثبات FTIR ينفي خطأ الخلط والمصنع، وذروة الكلور 12% الملتصقة بظهر البرايمر نفسه تثبت وجود أملاح على الفولاذ يوم الطلاء.',
              explanationEn: 'FTIR eliminates resin formulation or mixing error, while chlorine mapped specifically onto the primer backface proves pre-primer chloride salt contamination.',
            },
          ],
        },
        quizId: 'q_coat3_forensic_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'معامل المقطع للحماية من الحريق', nameEn: 'PFP Steel Section Factor', formula: 'Section Factor = Hp / A  [m⁻¹]', noteAr: 'Hp المحيط المعرض للحريق، A مساحة مقطع الفولاذ', noteEn: 'Governs required UL 1709 / ISO 22899 PFP thickness' },
      { nameAr: 'كثافة وحجم التنفط ASTM D714', nameEn: 'ASTM D714 Blister Scale', formula: 'Size (10 = None → 2 = Large) + Frequency (Few/Medium/Medium-Dense/Dense)', noteAr: 'أساسي لوصف وتحديد نسبة التضرر بدقة', noteEn: 'Standard photographic blistering classification' },
    ],
    practicalSkillsChecklist: [
      { id: 'co3-spec', skillAr: 'بناء مواصفة NORSOK M-501 / ISO 12944 لنظام معقد C5/CX/TSA/PFP', skillEn: 'Write complete NORSOK M-501 / ISO 12944 coating & PFP specs tied to pre-qualification', codeStandard: 'NORSOK M-501', importance: 'mandatory' },
      { id: 'co3-rcfa', skillAr: 'تشخيص وتوثيق تقارير فشل الطلاء باستخدام المجهر و FTIR و SEM-EDS', skillEn: 'Author independent RCFA coating failure reports reconciling FTIR, microscopy & SEM-EDS', codeStandard: 'ASTM D4138 / D714', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'NORSOK M-501 — Surface Preparation and Protective Coating (Latest Edition)', author: 'Standards Norway', standardOrPublisher: 'Standards Norway' },
      { title: 'Coatings Failure Analysis & Corrosion Control Manual', author: 'Kenneth B. Tator', standardOrPublisher: 'AMPP / ASM International' },
    ],
  },
];
