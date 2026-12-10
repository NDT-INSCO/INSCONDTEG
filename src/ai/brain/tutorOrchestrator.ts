/**
 * Observable tutoring orchestration for the INSCO Virtual Engineer.
 *
 * This is an inspectable policy/routing layer, not a claim that the deployed
 * model weights are being retrained. It infers only signals explicitly present
 * in the learner's words and uses the conversation supplied for this request.
 */
import { detectIntent } from './intent.js';

export type TutorLearningIntent =
  | 'greeting' | 'page_explanation' | 'selected_text' | 'follow_up'
  | 'compare' | 'procedure' | 'calculation' | 'troubleshoot' | 'webpage_explanation'
  | 'standards' | 'practice' | 'summary' | 'research' | 'explain' | 'other';

export type TutorDepth = 'concise' | 'foundational' | 'standard' | 'deep';
export type TutorPace = 'normal' | 'stepwise';
export type TutorTeachingStyle = 'direct' | 'socratic' | 'comparative' | 'procedural' | 'diagnostic' | 'research';

export interface TutorConversationMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface TutorPageContext {
  title: string;
  url: string;
  heading: string;
  contentType: string;
  nearbyText: string;
  selectedText: string;
}

export interface TutorLearningPlan {
  intent: TutorLearningIntent;
  depth: TutorDepth;
  pace: TutorPace;
  style: TutorTeachingStyle;
  /** Observable language cues only; never a psychological/student diagnosis. */
  signals: string[];
  currentQuestion: string;
  resolvedQuestion: string;
  retrievalQuery: string;
  researchQuery: string;
  shouldUseLiveResearch: boolean;
  page: TutorPageContext | null;
  conversationTurnCount: number;
}

function normaliseLineBreaks(value: string): string {
  return value.replace(/\\n/g, '\n').replace(/\r\n?/g, '\n');
}

function extractQuestion(message: string): string {
  const text = normaliseLineBreaks(message);
  const match = text.match(/(?:Learner question|سؤال المتعلم)\s*:\s*([\s\S]*)$/i);
  return (match?.[1] ?? text).trim().slice(0, 1600);
}

function field(block: string, label: string): string {
  const match = block.match(new RegExp('(?:^|\n)' + label + '\s*:\s*([^\n]*)', 'i'));
  return (match?.[1] ?? '').trim();
}

function extractPageContext(message: string): TutorPageContext | null {
  const text = normaliseLineBreaks(message);
  const marker = /(?:Live page context|سياق الصفحة الحي)\s*:/i.exec(text);
  if (!marker) return null;
  const afterMarker = text.slice(marker.index);
  const questionMarker = /(?:Learner question|سؤال المتعلم)\s*:/i.exec(afterMarker);
  const block = questionMarker ? afterMarker.slice(0, questionMarker.index) : afterMarker;
  const page: TutorPageContext = {
    title: field(block, 'Page title'),
    url: field(block, 'Exact URL/route'),
    heading: field(block, 'Current visible heading'),
    contentType: field(block, 'Content type'),
    nearbyText: field(block, 'Nearby page content').slice(0, 4200),
    selectedText: field(block, 'Text selected by learner').slice(0, 1800),
  };
  return Object.values(page).some(Boolean) ? page : null;
}

function lastUserMessage(messages: TutorConversationMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i]?.role === 'user') return messages[i].content || '';
  }
  return '';
}

function previousUserQuestion(messages: TutorConversationMessage[]): string {
  const seen: string[] = [];
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i]?.role !== 'user') continue;
    seen.push(extractQuestion(messages[i].content || ''));
    if (seen.length === 1) return seen[0];
  }
  return '';
}

const FOLLOW_UP_CUES = /^(?:why|how|what about|and|then|more|continue|go on|again|repeat|simpler|example|وضح|ليه|لماذا|ازاي|إزاي|كيف|طب|طيب|كمل|كمّل|تابع|اكتر|أكثر|مثال|عيد|كرر|اشرح تاني|مش فاهم|مش فاهمة)(?:\b|\s|[؟?!.،]|$)/i;
const PAGE_CUES = /(?:اشرح|فهمني|وضح|explain|teach).{0,35}(?:الصفحه|الصفحة|الجزء الحالي|الجزء الظاهر|this page|current section|this section)/i;
const SELECTED_CUES = /(?:النص المحدد|الجزء المحدد|selected text|selected passage)/i;
const RESEARCH_CUES = /(?:\blatest\b|\bcurrent\b|\btoday\b|\brecent(?:ly)?\b|\bupdated?\b|\bnewest\b|\bsearch (?:the )?web\b|\bweb search\b|\bfind (?:recent )?sources\b|\bresearch papers?\b|\bjournal articles?\b|\bscientific studies\b|\bcurrent edition\b|\blatest edition\b|\baddenda\b|\brevision history\b|أحدث|الاحدث|الحالي|حالياً|اليوم|آخر تحديث|اخر تحديث|آخر إصدار|اخر اصدار|ابحث|بحث على الانترنت|مصادر حديثة|أبحاث حديثة|دراسات حديثة|أوراق بحثية|مجلات علمية|التعديلات الأخيرة)/i;

function determineIntent(question: string, page: TutorPageContext | null, isFollowUp: boolean): TutorLearningIntent {
  if (/^(?:hi|hello|hey|السلام عليكم|مرحبا|أهلا|اهلا)/i.test(question.trim())) return 'greeting';
  if (/https?:\/\/[^\s<>"']+/i.test(question)) return 'webpage_explanation';
  if (isFollowUp) return 'follow_up';
  if (
    SELECTED_CUES.test(question) ||
    (page?.selectedText && /^(?:اشرح|فهمني|وضح|ليه|لماذا|ازاي|إزاي|كيف|why|how|explain|teach|what causes)/i.test(question.trim()))
  ) return 'selected_text';
  if (PAGE_CUES.test(question) || /^(?:explain this page|اشرح الصفحة الحالية|اشرح الصفحة كلها)/i.test(question)) return 'page_explanation';
  if (RESEARCH_CUES.test(question)) return 'research';
  const legacy = detectIntent(question).intent;
  if (legacy === 'practice') return 'practice';
  if (legacy === 'compare') return 'compare';
  if (legacy === 'procedure') return 'procedure';
  if (legacy === 'defect' || legacy === 'safety') return 'troubleshoot';
  if (legacy === 'code') return 'standards';
  if (legacy === 'summarize') return 'summary';
  if (/(?:احسب|حساب|معادلة|اشتق|وحدات|calculate|calculation|formula|derive|units?)/i.test(question)) return 'calculation';
  if (/(?:لماذا|ليه|why does|why is|what causes|سبب|اسباب|أسباب)/i.test(question)) return 'explain';
  if (page && /(?:اشرح|وضح|explain|teach)/i.test(question)) return 'page_explanation';
  return legacy === 'greeting' ? 'greeting' : 'explain';
}

function needsLiveResearch(question: string, intent: TutorLearningIntent): boolean {
  if (/https?:\/\/[^\s<>"']+/i.test(question) || RESEARCH_CUES.test(question)) return true;
  // Code and standard questions benefit from current primary-source discovery;
  // the tutor still cannot invent paywalled clauses or acceptance values.
  return intent === 'standards' || /(?:latest|current|edition|revision|addenda|آخر|أحدث|حالي|إصدار|تعديل)/i.test(question);
}

export function buildTutorLearningPlan(
  messages: TutorConversationMessage[],
  pageContextOverride?: TutorPageContext | null
): TutorLearningPlan {
  const lastRaw = lastUserMessage(messages);
  const currentQuestion = extractQuestion(lastRaw);
  const page = pageContextOverride ?? extractPageContext(lastRaw);
  const previousQuestion = previousUserQuestion(messages.slice(0, -1));
  const isFollowUp = Boolean(previousQuestion) && currentQuestion.length <= 100 && FOLLOW_UP_CUES.test(currentQuestion.trim());
  const resolvedQuestion = isFollowUp && previousQuestion
    ? previousQuestion + ' — follow-up: ' + currentQuestion
    : currentQuestion;
  const intent = determineIntent(currentQuestion, page, isFollowUp);

  const normalized = currentQuestion.toLowerCase();
  const signals: string[] = [];
  const asksForSimple = /(?:من الصفر|من البداية|ببساطة|بشكل بسيط|بسط|اشرح ببساطه|اشرح ببساطة|for beginners|from scratch|from zero|in simple terms|simplify)/i.test(normalized);
  const reportsConfusion = /(?:مش فاهم|مش فاهمة|مش واضح|مش مستوعب|اتلخبط|محتار|confused|i do not understand|i don't understand|not clear|lost)/i.test(normalized);
  const asksForDepth = /(?:بالتفصيل|بعمق|شرح عميق|تعمق|تفصيلي|deep dive|in depth|more detail|comprehensive)/i.test(normalized);
  const asksForBrevity = /(?:باختصار|مختصر|الخلاصة|quick answer|briefly|in short|concise)/i.test(normalized);
  const asksForExamples = /(?:مثال|امثله|أمثلة|عملي|تطبيقي|worked example|give an example|practical example)/i.test(normalized);
  const asksForQuiz = /(?:اختبرني|امتحان|اختبار|سؤال تدريبي|quiz|test me|exam)/i.test(normalized);
  const asksForSteps = /(?:خطوه بخطوه|خطوة بخطوة|واحده واحده|واحدة واحدة|step by step|one step at a time|slowly)/i.test(normalized);
  const asksAdvanced = /(?:مستوى متقدم|متقدم|احترافي|advanced|expert level|level iii)/i.test(normalized);
  if (asksForSimple) signals.push('beginner_or_simple_explanation_requested');
  if (reportsConfusion) signals.push('explicit_confusion_signal');
  if (asksForDepth) signals.push('deep_detail_requested');
  if (asksForBrevity) signals.push('concise_answer_requested');
  if (asksForExamples) signals.push('example_requested');
  if (asksForQuiz) signals.push('practice_requested');
  if (asksForSteps) signals.push('stepwise_pacing_requested');
  if (asksAdvanced) signals.push('advanced_depth_requested');

  const depth: TutorDepth = asksForBrevity ? 'concise'
    : asksForSimple || reportsConfusion ? 'foundational'
      : asksForDepth || asksAdvanced ? 'deep' : 'standard';
  const pace: TutorPace = asksForSteps || reportsConfusion || /(?:repeat|again|تاني|مرة تانية|عيد)/i.test(normalized)
    ? 'stepwise' : 'normal';
  const shouldUseLiveResearch = needsLiveResearch(currentQuestion, intent);
  const style: TutorTeachingStyle = intent === 'practice' || asksForQuiz ? 'socratic'
    : intent === 'compare' ? 'comparative'
      : intent === 'procedure' ? 'procedural'
        : intent === 'troubleshoot' ? 'diagnostic'
          : intent === 'research' || shouldUseLiveResearch ? 'research' : 'direct';

  const pageTerms = [page?.heading, page?.selectedText].filter(Boolean).join(' ');
  const questionWithoutUrls = resolvedQuestion.replace(/https?:\/\/[^\s<>"']+/gi, ' ').replace(/\s+/g, ' ').trim();
  const retrievalQuery = [questionWithoutUrls, pageTerms].filter(Boolean).join(' ').slice(0, 1400);
  // Do not send nearby page text, selected passages, prior dialogue, private documents
  // or account data to public search. Public page title/heading are safe query context.
  const researchQuery = [questionWithoutUrls, page?.title, page?.heading]
    .filter(Boolean).join(' ').slice(0, 500);

  return {
    intent,
    depth,
    pace,
    style,
    signals,
    currentQuestion,
    resolvedQuestion,
    retrievalQuery,
    researchQuery,
    shouldUseLiveResearch,
    page,
    conversationTurnCount: messages.filter(message => message.role === 'user').length,
  };
}

export function buildTutorBehaviorInstruction(plan: TutorLearningPlan, language: 'ar' | 'en'): string {
  const ar = language === 'ar';
  const headings: Record<TutorLearningIntent, string> = {
    greeting: ar ? 'ترحيب طبيعي ومختصر' : 'a natural, brief greeting',
    page_explanation: ar ? 'شرح القسم الحالي وربطه بباقي الصفحة' : 'explain the current page section and connect it to the lesson',
    webpage_explanation: ar ? 'فتح الرابط الخارجي وشرح محتواه الفعلي مع فصل المصدر الخارجي عن مكتبة الموقع' : 'open the exact external URL and explain its fetched content, keeping it separate from the site library',
    selected_text: ar ? 'شرح النص المحدد سطراً سطراً' : 'explain the selected passage line by line',
    follow_up: ar ? 'اعتبر السؤال متابعة للسياق السابق ولا تبدأ من الصفر' : 'treat this as a follow-up; preserve the previous topic',
    compare: ar ? 'مقارنة عادلة في جدول مع شروط وحدود كل خيار' : 'a balanced comparison table with conditions and limitations',
    procedure: ar ? 'خطوات مرتبة مع المدخلات والاحتياطات ونقاط التوقف' : 'ordered steps with inputs, precautions and hold points',
    calculation: ar ? 'تعريف المتغيرات والوحدات والافتراضات ثم الحساب وفحص الأبعاد' : 'define variables, units and assumptions, then calculate and check dimensions',
    troubleshoot: ar ? 'تشخيص منظم: الأعراض ثم الأدلة والاحتمالات والاختبارات التالية' : 'structured troubleshooting: symptoms, evidence, hypotheses and next checks',
    standards: ar ? 'تمييز الكود عن المواصفة والإجراء ومعيار القبول والتحقق من الإصدار' : 'distinguish code, specification, procedure and acceptance criteria; verify the edition',
    practice: ar ? 'تدريب تفاعلي: سؤال واحد في كل مرة وانتظر إجابة الطالب قبل كشف الحل' : 'interactive practice: ask one question at a time and wait for the learner before revealing the answer',
    summary: ar ? 'ملخص هرمي يبرز المفاهيم والعلاقات والنقاط الأساسية' : 'a hierarchical summary of concepts, relationships and key points',
    research: ar ? 'بحث موثق مع مقارنة موثوقية المصادر وتواريخها' : 'a cited research synthesis that compares source reliability and dates',
    explain: ar ? 'إجابة مباشرة ثم تفسير علمي منظم' : 'a direct answer followed by a structured scientific explanation',
    other: ar ? 'استجابة مباشرة مناسبة للمهمة' : 'a direct response appropriate to the task',
  };
  const depth = {
    concise: ar ? 'مختصر دون حذف المعلومة الحاسمة' : 'concise without omitting critical information',
    foundational: ar ? 'ابدأ من الأساس وعرّف المصطلحات قبل التفاصيل' : 'start from fundamentals and define terms before details',
    standard: ar ? 'عمق متوسط متدرج يناسب السؤال' : 'moderate, progressive depth matched to the question',
    deep: ar ? 'تحليل عميق يشرح الآلية والافتراضات والقيود والروابط' : 'deep analysis of mechanisms, assumptions, limitations and connections',
  }[plan.depth];
  const pace = plan.pace === 'stepwise'
    ? (ar ? 'استخدم خطوات قصيرة، فكرة واحدة في كل فقرة، وتوقف عند كل انتقال مهم.' : 'Use short steps, one idea per paragraph, and clear transitions.')
    : (ar ? 'حافظ على إيقاع طبيعي سريع دون إطالة غير لازمة.' : 'Keep a naturally brisk pace without unnecessary padding.');
  const lines = [
    ar ? '[خطة التدريس التكيفية]' : '[Adaptive Teaching Plan]',
    (ar ? 'غرض السؤال: ' : 'Question intent: ') + headings[plan.intent] + '.',
    (ar ? 'عمق الشرح: ' : 'Explanation depth: ') + depth + '.',
    pace,
    plan.signals.length
      ? (ar ? 'إشارات صريحة من كلام المتعلم: ' : 'Explicit learner cues: ') + plan.signals.join(ar ? '، ' : ', ') + (ar ? '. تعامل معها كطلبات أسلوب وليست تشخيصاً لشخصية الطالب.' : '. Treat them as response-style requests, never as a diagnosis of the learner.')
      : '',
    ar
      ? 'ابدأ بالإجابة أو الفكرة الأساسية؛ ثم فسّر لماذا وكيف؛ ثم أعطِ مثالاً عند الحاجة؛ ثم وضّح القيود؛ واختتم بسؤال تحقق واحد فقط عندما يساعد على التعلم. لا تطرح أسئلة توضيحية إذا كان السياق كافياً.'
      : 'Lead with the answer or core idea; explain why and how; add an example when useful; state limitations; end with one comprehension check only when it helps. Do not ask clarifying questions when context is sufficient.',
    plan.style === 'socratic'
      ? (ar ? 'لا تكشف إجابة الاختبار فوراً؛ انتظر محاولة الطالب ثم قدّم تغذية راجعة محددة.' : 'Do not reveal a quiz answer immediately; wait for the learner attempt, then give targeted feedback.')
      : '',
    ar
      ? 'اربط المتابعة بالموضوع السابق. لا تعِد الشرح كاملاً عند سؤال قصير مثل «ليه؟» أو «كمل»؛ أجب عن الجزء المطلوب مع الاحتفاظ بالسياق.'
      : 'Preserve conversational continuity. For short follow-ups such as “why?” or “continue,” answer the requested next point instead of restarting the whole lesson.',
  ];
  return lines.filter(Boolean).join('\n');
}
