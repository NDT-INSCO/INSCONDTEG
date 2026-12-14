/**
 * INSCO AI Agent — Cognitive Architecture, Domain Training & Response Logic Engine
 *
 * Implements modern reasoning structures (First-Principles, Chain-of-Verification / CoVe,
 * Tree-of-Thoughts Trade-off Matrix, ReAct Planner, Socratic Tutor), Domain Few-Shot Training
 * Playbooks, Reviewed INSCO Library RAG Injection, and Epistemic Anti-Hallucination Calibration.
 *
 * Node-only module used by server.ts; exported helpers are pure for unit testing.
 */
import type {
  AgentLanguage,
  ChatGptFewShotExample,
  ChatGptReasoningArchitecture,
  ChatGptResponseStyle,
  ChatGptTaskMode,
  ChatGptTrainingPack,
} from '../../src/ai/agentsContract';
import type { SearchHit } from '../../src/ai/search';
import { detectInscoCapabilities } from '../../src/ai/capabilityRegistry.js';

const PACK_KNOWLEDGE: Record<ChatGptTrainingPack, { en: string; ar: string }> = {
  ndt_codes: {
    en: [
      '[PLAYBOOK: NDT Codes — Evidence-First Guidance]',
      '- Before stating any requirement, identify the governing construction code, edition/addenda, examination method, material, thickness, joint details, approved procedure and project specification. A method standard does not automatically define acceptance.',
      '- Do not provide numerical acceptance limits, lighting levels, dwell times, coverage rules, clause numbers or calibration requirements from memory. Verify the exact requirement against the applicable controlled edition and approved procedure; otherwise state that it is unverified and ask for the governing documents.',
      '- Separate measured indication, interpretation and authorized disposition. Describe evidence and uncertainty; do not infer a flaw identity from morphology alone.',
      '- For calculations, show the equation, variables, units and assumptions as educational arithmetic only. Do not convert a calculation into a compliance or acceptance verdict without the verified governing criterion.',
    ].join('\n'),
    ar: [
      '[مجموعة تدريب: إرشادات NDT القائمة على الدليل]',
      '- قبل ذكر أي متطلب، حدّد كود الإنشاء الحاكم وإصداره وملاحقه وطريقة الفحص والمادة والسمك وتفاصيل الوصلة والإجراء المعتمد ومواصفة المشروع. معيار طريقة الفحص لا يحدد القبول تلقائيًا.',
      '- لا تذكر حدود قبول رقمية أو مستويات إضاءة أو أزمنة بقاء أو تغطية أو أرقام بنود أو متطلبات معايرة اعتمادًا على الذاكرة. تحقّق من المتطلب في النسخة المضبوطة والإجراء المعتمد؛ وإلا صرّح بأنه غير متحقق واطلب المستندات الحاكمة.',
      '- افصل بين المؤشر المقاس وتفسيره وقرار الشخص المخوّل. صف الأدلة ودرجة عدم اليقين، ولا تستنتج هوية العيب من الشكل وحده.',
      '- عند الحساب، اعرض المعادلة والمتغيرات والوحدات والافتراضات كشرح تعليمي فقط. لا تحوّل الحساب إلى حكم مطابقة أو قبول دون معيار حاكم تم التحقق منه.',
    ].join('\n'),
  },
  film_diagnostics: {
    en: [
      '[PLAYBOOK: RT Film Review — Evidence Before Interpretation]',
      '1) Confirm image quality, technique, IQI evidence, density/coverage records and documented artifacts against the supplied procedure and governing edition.',
      '2) Record the indication location relative to weld geometry; request additional views or qualified review when localization is uncertain.',
      '3) Describe observable characteristics (orientation, length, width, contrast, continuity and distribution) without assigning a definitive flaw identity from shape alone. List interpretations only as possibilities.',
      '4) Do not issue accept/reject or rejectability decisions without the applicable construction code, edition, thickness, joint category, service conditions, project criteria and authorized disposition process.',
    ].join('\n'),
    ar: [
      '[مجموعة تدريب: مراجعة أفلام RT — الدليل قبل التفسير]',
      '1) تحقّق من جودة الصورة وتقنية التصوير ودليل IQI وسجلات الكثافة والتغطية والآثار المحتملة وفق الإجراء والإصدار الحاكم.',
      '2) سجّل موضع المؤشر بالنسبة لهندسة اللحام، واطلب زوايا تصوير إضافية أو مراجعة مختص مؤهل عند عدم وضوح الموضع.',
      '3) صف الخصائص المرصودة (الاتجاه والطول والعرض والتباين والاستمرارية والتوزيع) دون تحديد هوية العيب نهائيًا من الشكل وحده. اذكر التفسيرات المحتملة بصفتها احتمالات فقط.',
      '4) لا تصدر قرار قبول أو رفض دون كود الإنشاء وإصداره والسمك وفئة الوصلة وظروف الخدمة ومعايير المشروع ومسار القرار المعتمد.',
    ].join('\n'),
  },
  pwht_thermal: {
    en: [
      '[PLAYBOOK: PWHT — Procedure-Controlled Guidance]',
      '- Do not prescribe temperature, soak time, heating/cooling rates, thermocouple spacing, heated-band width or insulation requirements from generic memory. These depend on material specification/P-No., thickness, restraint, governing code and edition, approved WPS/PQR and project procedure.',
      '- Before reviewing a production cycle, collect the approved procedure, material certificates, thickness, weld details, code/edition, thermocouple map and calibrated recorder trace. Compare readings only with the approved limits.',
      '- Explain physical principles conceptually and label examples as educational. Production-cycle acceptance belongs to the qualified engineer using the approved procedure.',
    ].join('\n'),
    ar: [
      '[مجموعة تدريب: PWHT — الإرشادات وفق الإجراء المعتمد]',
      '- لا تحدد درجة الحرارة أو زمن التثبيت أو معدلات التسخين والتبريد أو توزيع المزدوجات الحرارية أو عرض نطاق التسخين والعزل اعتمادًا على الذاكرة العامة. تعتمد هذه المتطلبات على مواصفة المادة ورقم P والسمك والتقييد والكود وإصداره وWPS/PQR وإجراء المشروع المعتمد.',
      '- قبل مراجعة دورة إنتاج فعلية، اجمع الإجراء المعتمد وشهادات المادة والسمك وتفاصيل اللحام والكود وإصداره وخريطة المزدوجات وسجل جهاز التسجيل المعاير. قارن القراءات بالحدود المعتمدة فقط.',
      '- اشرح المبادئ الفيزيائية بصورة مفاهيمية وميّز الأمثلة التعليمية بوضوح. قبول دورة الإنتاج من اختصاص المهندس المؤهل وفق الإجراء المعتمد.',
    ].join('\n'),
  },
  materials_metallurgy: {
    en: [
      '[DOMAIN PLAYBOOK: Materials, Metallurgy & Corrosion]',
      '- Identify the material family, product form, service environment, temperature, and governing specification before comparing properties.',
      '- Separate composition, microstructure, mechanical properties, degradation mechanisms, and inspection evidence; do not infer grade or condition from appearance alone.',
      '- For corrosion questions, distinguish uniform, galvanic, pitting, crevice, erosion-corrosion, SCC, and microbiologically influenced mechanisms; state environmental assumptions.',
      '- Treat grade selection, heat treatment, hardness limits, and fitness-for-service as project/code-controlled decisions requiring the applicable edition and qualified review.',
    ].join('\\n'),
    ar: [
      '[حزمة تخصصية: المواد والمعادن والتآكل]',
      '- حدد عائلة المادة وشكل المنتج وبيئة التشغيل ودرجة الحرارة والمواصفة الحاكمة قبل مقارنة الخواص.',
      '- افصل بين التركيب الكيميائي والبنية المجهرية والخواص الميكانيكية وآليات التلف وأدلة الفحص؛ لا تستنتج الدرجة أو الحالة من المظهر وحده.',
      '- ميّز بين التآكل العام والجلفاني والنقري والشقي والتآكل-التعرية والتشقق الناتج عن التآكل والإجهاد والتآكل الميكروبي، مع ذكر افتراضات البيئة.',
      '- اختيار الدرجة والمعالجة الحرارية وحدود الصلادة وصلاحية الخدمة قرارات يحكمها الكود والمشروع وتحتاج الإصدار المعمول به ومراجعة مختص.',
    ].join('\\n'),
  },
  quality_systems: {
    en: [
      '[DOMAIN PLAYBOOK: QA/QC & Inspection Systems]',
      '- Build answers around scope, acceptance criteria, inspection stage, hold/witness points, records, traceability, nonconformance, and close-out evidence.',
      '- Distinguish QA system assurance from QC verification; map ITP activities to approved procedures, responsible roles, and objective evidence.',
      '- For NCRs, separate condition, requirement, objective evidence, disposition authority, corrective action, and effectiveness verification.',
      '- Never declare compliance from a checklist alone; require the applicable contract, code edition, approved procedure, and signed records.',
    ].join('\\n'),
    ar: [
      '[حزمة تخصصية: نظم ضمان الجودة وضبط الجودة والتفتيش]',
      '- ابنِ الإجابة حول النطاق ومعايير القبول ومرحلة الفحص ونقاط التوقف والشهادة والسجلات والتتبع وعدم المطابقة وأدلة الإغلاق.',
      '- ميّز بين ضمان نظام الجودة QA والتحقق والفحص QC، واربط أنشطة ITP بالإجراءات المعتمدة والمسؤوليات والأدلة الموضوعية.',
      '- في NCR افصل بين الحالة والمتطلب والدليل الموضوعي وجهة اعتماد التصرف والإجراء التصحيحي والتحقق من الفاعلية.',
      '- لا تعلن المطابقة من قائمة مراجعة وحدها؛ يلزم العقد والكود بإصداره والإجراء المعتمد والسجلات الموقعة.',
    ].join('\\n'),
  },
  simulation_labs: {
    en: [
      '[DOMAIN PLAYBOOK: Engineering Simulators & Virtual Labs]',
      '- Treat a simulator as a learning model, not a certified instrument or field procedure.',
      '- State the model assumptions, input units, boundary conditions, calibration status, and limitations before interpreting output.',
      '- Explain the physical principle, input-to-output relationship, expected trend, and common learner errors.',
      '- Keep simulated values visibly distinct from measured field data; never turn a simulation result into an acceptance decision.',
    ].join('\\n'),
    ar: [
      '[حزمة تخصصية: المحاكيات والمعامل الافتراضية]',
      '- تعامل مع المحاكي كنموذج تعليمي وليس جهازاً معتمداً أو إجراء فحص ميدانياً.',
      '- وضّح افتراضات النموذج ووحدات الإدخال وشروط الحدود وحالة المعايرة والقيود قبل تفسير النتائج.',
      '- اشرح المبدأ الفيزيائي والعلاقة بين المدخلات والمخرجات والاتجاه المتوقع وأخطاء المتدربين الشائعة.',
      '- افصل بوضوح بين القيم المحاكاة وبيانات القياس الميداني؛ لا تحول نتيجة المحاكاة إلى قرار قبول أو رفض.',
    ].join('\\n'),
  },
  learning_design: {
    en: [
      '[DOMAIN PLAYBOOK: Academic Teaching & Skills Development]',
      '- Teach from prerequisite concepts to worked examples, guided practice, independent retrieval, and a short mastery check.',
      '- Adapt depth and terminology to the learner level; define abbreviations on first use and connect theory to an industrial inspection scenario.',
      '- Do not claim mastery from reading alone; use diagnostic questions and observable practice outcomes.',
    ].join('\\n'),
    ar: [
      '[حزمة تخصصية: التعليم الأكاديمي وتنمية المهارات]',
      '- ابدأ بالمتطلبات السابقة ثم مثال محلول وتدريب موجه واسترجاع مستقل واختبار قصير لقياس الإتقان.',
      '- اضبط العمق والمصطلحات حسب مستوى المتعلم، وعرّف الاختصارات عند أول ظهور، واربط النظرية بسيناريو تفتيش صناعي.',
      '- لا تعتبر القراءة وحدها دليلاً على الإتقان؛ استخدم أسئلة تشخيصية ومخرجات تدريب قابلة للملاحظة.',
    ].join('\\n'),
  },
  community_operations: {
    en: [
      '[DOMAIN PLAYBOOK: Professional Community & Operations]',
      '- Separate educational discussion, verified technical evidence, company/service data, and operational requests.',
      '- Ask for missing context before drafting a technical reply; cite only retrieved material and label unverified claims as unverified.',
      '- For company operations, summarize the supplied records without inventing status, ownership, deadlines, or approvals.',
      '- Protect personal and commercial information; do not expose private records in public community responses.',
    ].join('\\n'),
    ar: [
      '[حزمة تخصصية: المجتمع المهني وتشغيل المنصة]',
      '- افصل بين النقاش التعليمي والدليل الفني المتحقق وبيانات الشركات والخدمات والطلبات التشغيلية.',
      '- اطلب السياق الناقص قبل صياغة رد فني؛ استشهد فقط بالمادة المسترجعة ووسم الادعاءات غير المتحققة بوضوح.',
      '- في تشغيل الشركات لخّص السجلات المقدمة دون اختراع حالة أو مسؤول أو موعد أو موافقة.',
      '- احمِ البيانات الشخصية والتجارية ولا تعرض السجلات الخاصة في ردود المجتمع العامة.',
    ].join('\\n'),
  },
  software_architecture: {
    en: [
      '[PLAYBOOK: Production Software & AI System Architecture]',
      '- Enforce Modular Clean Boundaries: Separate Shared Contracts/Validators, Pure Domain Logic, Server API Gateways (keys strictly server-side in process.env), and Stateless/Hook-driven UI components.',
      '- Security-by-Default: Parameterized queries, strict MIME & byte-size validation, zero raw HTML injection (use structured AST/React rendering), URL scheme allowlisting (http/https only).',
      '- Algorithmic Rigor: Explicitly state Time/Space Big-O complexity, edge cases (null/empty/concurrency/abort/quota), and failure recovery without swallowing real upstream errors.',
    ].join('\n'),
    ar: [
      '[مجموعة تدريب: معمارية البرمجيات وأنظمة الذكاء الحديثة]',
      '- الفصل الطبقي النظيف: فصل العقود والتحقق (Contracts/Validators)، منطق الأعمال الصافي، بوابات الخادم الآمنة (عدم كشف المفاتيح للمتصفح مطلقاً)، وواجهات React المعيارية.',
      '- الأمان الافتراضي: التحقق الصارم من المدخلات والملفات والروابط (http/https فقط)، عدم حقن HTML خام، وتمرير الأخطاء الحقيقية للواجهة.',
      '- التحليل الخوارزمي: توضيح التعقيد الزمني/المكاني Big-O ومعالجة الحالات الحدية (التوقف المفاجئ، الإلغاء، الفراغ، الأخطاء المتزامنة).',
    ].join('\n'),
  },
  executive_reports: {
    en: [
      '[PLAYBOOK: Executive Engineering Deliverables & Decision Memos]',
      'Structure formal reports as: 1) Executive Bottom-Line Decision, 2) Scope & Governing Standards Table, 3) Quantitative Findings & Risk Matrix (High/Medium/Low), 4) Corrective Action Plan with Owner & Verification Gate.',
    ].join('\n'),
    ar: [
      '[مجموعة تدريب: التقارير التنفيذية والمذكرات الهندسية المعتمدة]',
      'نظّم التقارير الرسمية كالتالي: 1) الخلاصة التنفيذية والقرار المباشر، 2) جدول النطاق والمعايير الحاكمة، 3) النتائج الكمية ومصفوفة المخاطر، 4) خطة الإجراءات التصحيحية وبوابة التحقق.',
    ].join('\n'),
  },
};

const REFERENCE_FEW_SHOT_AR = [
  'مثال معاير لبناء إجابة حسابية تعليمية:',
  'المستخدم: "اشرح طريقة حساب عدم الحدة الهندسي Ug وما البيانات المطلوبة."',
  'البنية: [1] حدّد المرجع والإجراء المعمول بهما قبل اختيار المعادلة | [2] عرّف المتغيرات والوحدات والافتراضات | [3] اعرض الحساب الحسابي التعليمي فقط مع فحص الوحدات | [4] وضّح أن الناتج الحسابي وحده لا يثبت المطابقة ولا يحدد القبول؛ يلزم معيار المشروع والنسخة الحاكمة ومراجعة المختص.',
].join('\n');

const REFERENCE_FEW_SHOT_EN = [
  'Calibrated exemplar for an educational calculation response:',
  'User: "Explain how geometric unsharpness Ug is calculated and what information is needed."',
  'Structure: [1] identify the applicable reference and procedure before selecting an equation | [2] define variables, units and assumptions | [3] show educational arithmetic and check units | [4] state that arithmetic alone does not establish compliance or acceptance; obtain the governing edition, project criteria and qualified review.',
].join('\n');

export function selectAdaptiveArchitecture(
  message: string,
  requested: ChatGptReasoningArchitecture | undefined,
  mode: ChatGptTaskMode,
  hasVerifyTarget: boolean
): Exclude<ChatGptReasoningArchitecture, 'auto'> {
  if (hasVerifyTarget) return 'chain_of_verification';
  if (requested && requested !== 'auto') return requested;

  const q = message.toLowerCase();
  if (
    /قارن|مقارنة|أيهما أفضل|أفضل خيار|compare|vs\.?|versus|trade[- ]?off|choose between|architecture|معمارية|اختيار/.test(
      q
    )
  ) {
    return 'tree_of_thoughts';
  }
  if (
    /تحقق|دقق|راجع|هل هذا صحيح|verify|audit|validate|check code|flaw|خطأ في|bug|review/.test(q) ||
    mode === 'deep_research'
  ) {
    return 'chain_of_verification';
  }
  if (
    /احسب|معادلة|اشتق|فيزياء|كثافة|سماكة|ضغط|calculate|formula|derive|equation|ug|snell|pwht|thermal/.test(
      q
    ) ||
    mode === 'thinking'
  ) {
    return 'first_principles';
  }
  if (
    /علمني|اشرح لي من الصفر|تدريب|امتحان|سؤال تدريبي|teach me|explain step|quiz|level iii/.test(q)
  ) {
    return 'socratic_tutor';
  }
  if (
    /خطوات|خطة|ابني|صمم|برمج|كود|اكتب برنامج|implement|build|debug|pipeline|roadmap/.test(q) ||
    mode === 'code_analyst'
  ) {
    return 'react_planner';
  }
  return 'chain_of_verification';
}

/** Select only the domain playbooks relevant to this request. */
export function inferTrainingPacks(message: string): ChatGptTrainingPack[] {
  const packs = new Set<ChatGptTrainingPack>();
  for (const capability of detectInscoCapabilities(message)) {
    switch (capability.id) {
      case 'ndt':
        packs.add('ndt_codes');
        packs.add('film_diagnostics');
        break;
      case 'welding':
        packs.add('ndt_codes');
        packs.add('pwht_thermal');
        break;
      case 'codes-standards':
        packs.add('ndt_codes');
        break;
      case 'materials':
        packs.add('materials_metallurgy');
        break;
      case 'quality':
        packs.add('quality_systems');
        packs.add('executive_reports');
        break;
      case 'simulation':
        packs.add('simulation_labs');
        break;
      case 'learning':
        packs.add('learning_design');
        break;
      case 'community':
        packs.add('community_operations');
        break;
      case 'operations':
        packs.add('community_operations');
        packs.add('executive_reports');
        break;
    }
  }
  return [...packs].slice(0, 5);
}

export function buildArchitectureBlueprint(
  arch: Exclude<ChatGptReasoningArchitecture, 'auto'>,
  lang: AgentLanguage,
  selfVerifyPass: boolean
): string {
  const isAr = lang === 'ar';
  const blueprints: Record<Exclude<ChatGptReasoningArchitecture, 'auto'>, { ar: string; en: string }> = {
    first_principles: {
      ar: [
        'هيكل التفكير النشط: [التفكير من المبادئ الأولى — First-Principles Decomposition]',
        '1) فكك المسألة إلى قوانينها الفيزيائية/الرياضية الأساسية أو قواعدها الحاكمة قبل اقتراح أي حل.',
        '2) اكتب الفرضيات الصريحة وحدود الصلاحية والوحدات القياسية بوضوح.',
        '3) تدرج في الاشتقاق أو الحساب خطوة بخطوة مع فحص منطقية الأبعاد والنتائج الحدية.',
        '4) اختم بخلاصة عملية قابلة للتطبيق الميداني.',
      ].join('\n'),
      en: [
        'ACTIVE REASONING ARCHITECTURE: [First-Principles Decomposition]',
        '1) Break the problem down to fundamental physical equations, governing constraints, or axiomatic specs before proposing solutions.',
        '2) State explicit assumptions, boundary conditions, and measurement units.',
        '3) Execute step-by-step derivation/calculation with dimensional & magnitude sanity checks.',
        '4) Deliver a crisp actionable engineering conclusion.',
      ].join('\n'),
    },
    chain_of_verification: {
      ar: [
        'هيكل التفكير النشط: [سلسلة التحقق الذاتي — Chain-of-Verification (CoVe)]',
        '1) صُغ الفرضية أو الإجابة الأولية داخلياً.',
        '2) اختبر كل ادعاء ورقم ومعادلة وبند كود ضد أسئلة تحقق مستقلة (هل هناك استثناء؟ هل الرقم منطقي؟ هل الشرط مفقود؟).',
        '3) احذف أي ادعاء غير مؤكد واستبدله بتأطير دقيق.',
        '4) اعرض النتيجة المُدقّقة النهائية منظمةً بوضوح، مع ذكر الفرضيات أو نقاط التحقق الميداني.',
      ].join('\n'),
      en: [
        'ACTIVE REASONING ARCHITECTURE: [Chain-of-Verification (CoVe)]',
        '1) Formulate the baseline thesis internally.',
        '2) Run independent verification checks on every equation, number, code clause, and edge case.',
        '3) Prune unverified assumptions or ambiguous claims.',
        '4) Output the verified final answer clearly, separating proven facts from items requiring procedure/site verification.',
      ].join('\n'),
    },
    tree_of_thoughts: {
      ar: [
        'هيكل التفكير النشط: [شجرة الأفكار ومصفوفة المفاضلة — Tree-of-Thoughts Matrix]',
        '1) استعرض 3 مسارات/خيارات هندسية أو برمجية بديلة لحل المشكلة.',
        '2) قيّم كل مسار عبر جدول مقارنة يغطي: السلامة والامتثال للكود، الدقة/احتمالية الكشف POD، التكلفة/الزمن، وسهولة التنفيذ.',
        '3) استبعد المسارات الأضعف مع بيان سبب الرفض، ثم حدد المسار الأمثل وخطة تنفيذه.',
      ].join('\n'),
      en: [
        'ACTIVE REASONING ARCHITECTURE: [Tree-of-Thoughts Evaluation Matrix]',
        '1) Generate 3 distinct candidate solution paths.',
        '2) Score each branch in a Markdown comparison table across Compliance/Safety, Accuracy/POD, Cost/Latency, and Execution Risk.',
        '3) Prune inferior branches explicitly and present the winning path with implementation steps.',
      ].join('\n'),
    },
    react_planner: {
      ar: [
        'هيكل التفكير النشط: [التخطيط التنفيذي المراحل — ReAct Plan-Execute-Verify]',
        '1) الهدف والمخرجات: حدد النتيجة المطلوبة بدقة.',
        '2) التحليل وتجهيز الأدوات: حدد البيانات أو الأدوات اللازمة (مثل بحث الويب، لوحة Canvas، أو أدوات INSCO).',
        '3) التنفيذ المتسلسل: أنشئ الحل كاملاً (كود، خطة، أو إجراء) مع معالجة الحالات الحدية والأخطاء.',
        '4) قائمة تحقق الجودة: أضف اختباراً أو مؤشرات قبول نهائية.',
      ].join('\n'),
      en: [
        'ACTIVE REASONING ARCHITECTURE: [ReAct Plan-Execute-Verify]',
        '1) Goal & Deliverables: Lock exact requirements and constraints.',
        '2) Evidence & Tools: Gather grounding context or invoke Canvas / Search / INSCO tools cleanly.',
        '3) Complete Execution: Produce clean modular code or a phased engineering workflow handling edge cases.',
        '4) Verification Checklist: Close with concrete validation checks.',
      ].join('\n'),
    },
    socratic_tutor: {
      ar: [
        'هيكل التفكير النشط: [المعلم التشخيصي التفاعلي — Socratic Guided Reasoning]',
        '1) قدّم تفسيراً واضحاً ومباشراً للمفهوم مع مثال رقمي تطبيقي قصير.',
        '2) حدد الأخطاء الشائعة التي يقع فيها المهندسون/المتدربون في هذا الموضوع.',
        '3) اختم بسؤال تشخيصي واحد أو خطوتين عملية لتعميق الفهم.',
      ].join('\n'),
      en: [
        'ACTIVE REASONING ARCHITECTURE: [Socratic Diagnostic Tutor]',
        '1) Explain the core mechanism intuitively with one concise worked example.',
        '2) Highlight common misconceptions or field pitfalls.',
        '3) Conclude with one targeted diagnostic check question to reinforce mastery.',
      ].join('\n'),
    },
  };

  const verifyGuard = selfVerifyPass
    ? isAr
      ? '\nبروتوكول تدقيق منطقية الرد (Self-Audit): قبل الإخراج، تأكد من: (أ) عدم وجود تناقض رقمي أو منطقي، (ب) عدم اختراع رقم بند كود أو قيمة غير مؤكدة، (ج) التمييز بين «الحقيقة المحسوبة/الموثقة» و«المتطلب الإجرائي الواجب مراجعته».'
      : '\nSELF-AUDIT LOGIC GATE: Before emitting text, verify (a) zero arithmetic/logical contradictions, (b) zero invented code clause numbers or citations, (c) explicit separation between verified calculation/fact vs. site-specific procedure confirmation.'
    : '';

  return `${blueprints[arch][isAr ? 'ar' : 'en']}${verifyGuard}`;
}

export function buildResponseLogicContract(
  lang: AgentLanguage,
  style: ChatGptResponseStyle | undefined
): string {
  const isAr = lang === 'ar';
  const styleLine =
    style === 'concise'
      ? isAr
        ? 'الإيجاز التنفيذي: قدّم الخلاصة المباشرة في نقاط وجدول دون حشو.'
        : 'Concise Executive Style: Deliver the bottom line upfront with tight bullets and tables.'
      : style === 'detailed'
      ? isAr
        ? 'التعمق الشامل: قدّم تحليلاً تقنياً عميقاً بالأدلة والجداول والمعادلات.'
        : 'Deep Comprehensive Style: Provide thorough technical breakdowns, tables, equations, and caveats.'
      : style === 'step_by_step'
      ? isAr
        ? 'التسلسل المرقّم: صُغ الحل في خطوات منطقية مرقمة واضحة.'
        : 'Step-by-Step Style: Structure every stage into clear numbered steps.'
      : isAr
      ? 'التوازن الاحترافي: ابدأ بالخلاصة المباشرة (BLUF) ثم التحليل المهيكل والمراجع.'
      : 'Balanced Precision: Start with the Bottom-Line-Up-Front (BLUF), followed by structured analysis and references.';

  return isAr
    ? [
        'عقد منطقية الرد وجودة الصياغة:',
        `- ${styleLine}`,
        '- ابدأ مباشرة بجوهر الإجابة بدون مقدمات مجاملة أو إعادة صياغة السؤال.',
        '- استخدم تنسيق Markdown غنياً (عناوين فرعية واضحة، جداول مقارنة، وكتل كود محددة اللغة).',
        '- تحلَّ بالانضباط المعرفي (Epistemic Honesty): لا تخمّن بند كود أو حد قبول أو رقم أو رابطاً أو نتيجة فحص؛ استشهد فقط بمصدر متاح، وميّز ما هو موثق عن الاستنتاج وما لم يُتحقق منه.',
        '- إذا كان الحكم يعتمد على بيانات ناقصة مثل المادة أو السماكة أو النسخة الحاكمة أو الإجراء، اذكر ما ينقص وقدّم ما يمكن إثباته فقط ثم اسأل سؤالاً توضيحياً واحداً محدداً بدلاً من افتراض الإجابة.',
        '- عند عرض معادلة، عرّف المتغيرات والوحدات وافحص الأبعاد؛ لا تعرض ناتجاً حسابياً كقرار قبول أو مطابقة للكود.',
      ].join('\n')
    : [
        'RESPONSE LOGIC & STRUCTURAL CONTRACT:',
        `- ${styleLine}`,
        '- Lead with the core answer immediately (BLUF); omit filler pleasantries or restating the prompt.',
        '- Use clean rich Markdown (clear headings, Markdown tables for comparisons/parameters, fenced code blocks with language tags).',
        '- Epistemic Discipline: never guess a code clause, acceptance limit, number, URL, or inspection result. Cite only available evidence and separate verified facts, inference, and unknowns.',
        '- When a conclusion depends on missing material, thickness, governing edition, or procedure, state the gap, give only what the evidence supports, and ask one targeted clarification instead of assuming.',
        '- For equations, define variables and units and check dimensions; never present arithmetic alone as code acceptance or compliance.',
      ].join('\n');
}

export function formatLibraryRagContext(
  hits: SearchHit[],
  lang: AgentLanguage,
  source: 'reviewed' | 'academy' = 'reviewed'
): string {
  if (!hits.length) return '';
  const topHits = hits.slice(0, 4);
  const blocks: string[] = [];
  let charBudget = 2800;

  for (const hit of topHits) {
    const doc = hit.document;
    const title = doc.title[lang] || doc.title.ar || doc.title.en;
    const rawText = (doc.text[lang] || doc.text.ar || doc.text.en || '')
      .replace(/\s+/g, ' ')
      .trim();
    const slice = rawText.slice(0, Math.min(700, charBudget));
    if (slice.length < 30) continue;
    blocks.push(
      `[${doc.id}] ${title}${doc.pageNumber ? ` (${doc.bookId} p.${doc.pageNumber})` : ''}\n${slice}`
    );
    charBudget -= slice.length;
    if (charBudget <= 0) break;
  }

  if (blocks.length === 0) return '';
  const header =
    source === 'academy'
      ? lang === 'ar'
        ? 'مقتطفات تعليمية مسترجعة من محتوى أكاديمية INSCO غير المراجَع فنيًا (استخدمها للسياق التعليمي فقط، ولا تعرضها كمراجع فنية معتمدة):'
        : 'Retrieved passages from the unreviewed INSCO academy corpus (use for educational context only; do not present as reviewed technical references):'
      : lang === 'ar'
        ? 'مقتطفات مرجعية مسترجعة من مكتبة INSCO الهندسية المراجَعة (استرشد بها واستشهد بمعرّفاتها عند الاقتباس):'
        : 'Retrieved Grounding Passages from Reviewed INSCO Engineering Library (reference passage IDs cleanly when citing):';
  return `${header}\n${blocks.join('\n---\n')}`;
}

export function buildTrainedKnowledgeContext(params: {
  packs: ChatGptTrainingPack[];
  customFewShots?: ChatGptFewShotExample[];
  libraryHits: SearchHit[];
  lang: AgentLanguage;
}): string {
  const sections: string[] = [
    params.lang === 'ar'
      ? [
          'USER FORMATTING PREFERENCES (تفضيلات تنسيق المستخدم):',
          '- اتبع تفضيلات اللغة والتنسيق والبنية عندما تكون متاحة، مع الحفاظ على الدقة والوضوح.',
          'NOT FACTUAL SOURCES: تفضيلات التنسيق والأمثلة التي يقدمها المستخدم تحدد أسلوب العرض فقط، وليست مراجع فنية أو أدلة على متطلبات الكود أو معايير القبول.',
        ].join('\n')
      : [
          'USER FORMATTING PREFERENCES:',
          '- Follow available user preferences for language, formatting and structure while preserving accuracy and clarity.',
          'NOT FACTUAL SOURCES: User formatting preferences and user-supplied examples guide presentation only; they are not technical references or evidence of code requirements or acceptance criteria.',
        ].join('\n'),
  ];

  const key = params.lang === 'ar' ? 'ar' : 'en';

  for (const pack of params.packs.slice(0, 5)) {
    const text = PACK_KNOWLEDGE[pack]?.[key];
    if (text) sections.push(text);
  }

  sections.push(params.lang === 'ar' ? REFERENCE_FEW_SHOT_AR : REFERENCE_FEW_SHOT_EN);

  if (params.customFewShots && params.customFewShots.length > 0) {
    const formatted = params.customFewShots
      .slice(0, 8)
      .map(
        (ex, idx) =>
          `Custom Trained Rule #${idx + 1}:\nWhen request matches: ${ex.inputPattern}\nFollow this exact structure/logic:\n${ex.expectedStructure}`
      )
      .join('\n\n');
    sections.push(
      params.lang === 'ar'
        ? `[أمثلة التدريب المخصصة من المستخدم — التزم بها بدقة]\n${formatted}`
        : `[USER-TRAINED FEW-SHOT RULES — FOLLOW STRICTLY]\n${formatted}`
    );
  }

  const ragText = formatLibraryRagContext(params.libraryHits, params.lang);
  if (ragText) sections.push(ragText);

  return sections.join('\n\n');
}
