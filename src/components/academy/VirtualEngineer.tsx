import React, { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Minimize2, Send, Sparkles, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import { VirtualEngineer3D } from './VirtualEngineer3D';
import { VirtualEngineerClassroomBoard } from './VirtualEngineerClassroomBoard';
import { MarkdownCanvasRenderer } from '../ai/MarkdownCanvasRenderer';
import type { Language } from '../../types';
import { fetchTutorStatus, streamTutor, submitLocalTutorFeedback, type LocalTutorFeedbackRating } from '../../ai/client';
import { submitAiFeedback } from '../../ai/agentsClient';
import { navigateToCompanionCourse, navigateToCompanionTextbook } from '../../utils/labLessonBridge';
import {
  failureMessage,
  TutorCitation,
  TutorFailure,
  TutorLanguage,
  TutorMessage,
  TutorMeta,
  TutorStatus,
} from '../../ai/contract';

type Props = { language: Language; route: string; onOpenHash: (hash: string) => void };

const simulatorForQuestion = (question: string): string => {
  const q = question.toLowerCase();
  if (/\btofd\b|time of flight diffraction|زمن حيود الطيران|الحيود/.test(q)) return 'paut_controller';
  if (/paut|phased array|مصفوفة/.test(q)) return 'paut_controller';
  if (/dac|دك|منحنى/.test(q)) return 'dac_builder';
  if (/v1|v2|معاير/.test(q)) return 'v1_v2_calibration';
  if (/(^|[^a-z])rt([^a-z]|$)|radiograph|تصوير|أشعة/.test(q)) return 'rt_lab';
  // A-Scan and sound-path lessons belong with the UT weld simulator, not
  // the default RT panorama lab. Include common Arabic singular/plural forms.
  if (
    /a[\s-]?scan|ascan|weld|لحام|(^|[^a-z])ut([^a-z]|$)|ultrasonic|ultrasound|(?:موجة|موجات|الموجة)\s+فوق|مسار\s+الموجة/.test(q)
  ) return 'weld_simulator';
  return 'sim_labs_rt';
};

const suggestions = {
  ar: ['اشرح مبدأ UT', 'كيف أقرأ A-Scan؟', 'اشرح معايرة DAC'],
  en: ['Explain UT principles', 'How do I read an A-scan?', 'Explain DAC calibration'],
};
type LivePageContext = { title: string; url: string; heading: string; selectedText: string; nearbyText: string; contentType: string };

const readLivePageContext = (route: string, isAr: boolean): LivePageContext => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return { title: route, url: route, heading: '', selectedText: '', nearbyText: '', contentType: '' };
  const root = document.querySelector('[data-portal="academy"]') ?? document.querySelector('main') ?? document.body;
  const headings = Array.from(root.querySelectorAll<HTMLElement>('h1,h2,h3,h4,[role="heading"]'));
  const visible = headings.filter(node => { const r = node.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top <= Math.min(window.innerHeight * .48, 360); });
  const heading = visible[visible.length - 1] ?? headings.find(node => { const r = node.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  const selectedText = window.getSelection()?.toString().trim().slice(0, 1200) ?? '';
  const section = heading?.closest('section,article,[data-testid]') ?? heading?.parentElement ?? root;
  const nearbyText = (section?.textContent || root.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 1500);
  const point = typeof document.elementFromPoint === 'function'
    ? document.elementFromPoint(Math.round(window.innerWidth / 2), Math.round(window.innerHeight * .42))
    : null;
  const visual = point?.closest('img,svg,canvas,table,[role="img"],[role="application"]');
  const tag = visual?.tagName.toLowerCase();
  const contentType = tag === 'table' ? (isAr ? 'جدول' : 'table') : tag === 'img' ? (isAr ? 'صورة' : 'image') : tag === 'canvas' ? (isAr ? 'محاكاة تفاعلية' : 'interactive simulation') : visual ? (isAr ? 'رسم أو مخطط' : 'diagram or chart') : (isAr ? 'نص الدرس' : 'lesson text');
  return { title: document.title || route, url: window.location.pathname + window.location.hash, heading: String(heading?.innerText || heading?.textContent || '').trim().slice(0, 240), selectedText, nearbyText, contentType };
};


export const VirtualEngineer: React.FC<Props> = ({ language, route, onOpenHash }) => {
  const isAr = language === 'ar';
  const tutorLanguage: TutorLanguage = isAr ? 'ar' : 'en';
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [question, setQuestion] = useState('');
  const [pageContext, setPageContext] = useState<LivePageContext>(() => readLivePageContext(route, language === 'ar'));
  const [answer, setAnswer] = useState('');
  const [boardContext, setBoardContext] = useState(() => [pageContext.title, pageContext.heading].filter(Boolean).join(' '));
  const [sessionEnded, setSessionEnded] = useState(false);
  const lastQuestion = useRef('');
  const lessonTopic = useRef('');
  const [lessonFocus, setLessonFocus] = useState<'ascan' | 'dac' | 'ut'>('ascan');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<TutorStatus | null>(null);
  const [citations, setCitations] = useState<TutorCitation[]>([]);
  const [googleSearchSuggestionHtml, setGoogleSearchSuggestionHtml] = useState<string | null>(null);
  const [failure, setFailure] = useState<TutorFailure | null>(null);
  const [answerMeta, setAnswerMeta] = useState<Pick<TutorMeta, 'kind' | 'source' | 'provider'> | null>(null);
  const [feedbackVote, setFeedbackVote] = useState<LocalTutorFeedbackRating | null>(null);
  const [feedbackBusy, setFeedbackBusy] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const history = useRef<TutorMessage[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const answerRef = useRef('');
  const sentQuestionRef = useRef('');
  const recordedRef = useRef(false);

  useEffect(() => {
    if (!open || status) return;
    let active = true;
    void fetchTutorStatus().then(next => {
      if (active) setStatus(next);
    });
    return () => { active = false; };
  }, [open, status]);

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    const refresh = () => {
      const next = readLivePageContext(route, isAr);
      setPageContext(previous =>
        previous.title === next.title &&
        previous.url === next.url &&
        previous.heading === next.heading &&
        previous.selectedText === next.selectedText &&
        previous.nearbyText === next.nearbyText &&
        previous.contentType === next.contentType
          ? previous
          : next
      );
      setBoardContext([
        lessonTopic.current || lastQuestion.current,
        next.title,
        next.heading,
      ].filter(Boolean).join(' '));
    };
    refresh();
    let frame = 0;
    const onScroll = () => { if (frame) window.cancelAnimationFrame(frame); frame = window.requestAnimationFrame(() => { frame = 0; refresh(); }); };
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('hashchange', refresh); window.addEventListener('popstate', refresh); window.addEventListener('resize', refresh);
    document.addEventListener('selectionchange', refresh);
    return () => { if (frame) window.cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll, true); window.removeEventListener('hashchange', refresh); window.removeEventListener('popstate', refresh); window.removeEventListener('resize', refresh); document.removeEventListener('selectionchange', refresh); };
  }, [route, isAr]);

  const ask = async (
    raw: string,
    focusOverride?: 'ascan' | 'dac' | 'ut',
    forceExternalResearch = false
  ) => {
    const q = raw.trim();
    // The controller is also the "busy" flag: a stopped stream clears it, so
    // the learner can ask the next question without waiting for the old one.
    if (!q || abortRef.current) return;

    setQuestion('');
    const continuing = /كمّل من النقطة|continue from where/i.test(q);
    lastQuestion.current = q;
    if (!continuing) {
      lessonTopic.current = q;
      const normalizedQuestion = q.toLowerCase();
      setLessonFocus(focusOverride ?? (/dac|calibrat|معاير/.test(normalizedQuestion) ? 'dac' : /principle|مبدأ|مبادئ|sound path|مسار الموجة|probe angle|زاوية المسبار|انعكاس/.test(normalizedQuestion) ? 'ut' : 'ascan'));
    }
    setSessionEnded(false);
    setAnswer('');
    answerRef.current = '';
    recordedRef.current = false;
    setCitations([]);
    setGoogleSearchSuggestionHtml(null);
    setFailure(null);
    setAnswerMeta(null);
    setFeedbackVote(null);
    setFeedbackBusy(false);
    setFeedbackMessage('');
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    const explicitPageUrl = q.match(/https?:\/\/[^\s<>"']+/i)?.[0]?.replace(/[),.;!?؟،\]}]+$/g, '') ?? null;
    const liveContext: LivePageContext = explicitPageUrl
      ? { title: isAr ? 'صفحة ويب خارجية مطلوبة' : 'Requested external webpage', url: explicitPageUrl, heading: isAr ? 'رابط خارجي قيد القراءة' : 'External link requested', selectedText: '', nearbyText: '', contentType: isAr ? 'صفحة ويب خارجية' : 'external webpage' }
      : readLivePageContext(route, isAr);
    setPageContext(liveContext);
    setBoardContext([
      continuing ? lessonTopic.current : q,
      q,
      liveContext.title,
      liveContext.heading,
    ].filter(Boolean).join(' '));
    // Keep the learner's question separate from structured page context so a
    // long selected passage cannot push the actual question out of the request.
    sentQuestionRef.current = q;
    const messages: TutorMessage[] = [
      ...history.current.slice(-18),
      { role: 'user', content: q },
    ];
    const liveStatus = status ?? await fetchTutorStatus();
    setStatus(liveStatus);
    if (!liveStatus.configured && liveStatus.reason === 'unreachable') {
      abortRef.current = null;
      setFailure({ code: 'not_configured', message: isAr ? 'خدمة المدرّس غير متاحة حالياً من هذا النشر.' : 'The tutor service is not reachable from this deployment.' });
      setLoading(false);
      return;
    }

    // A stopped or replaced stream must never write into a newer answer.
    const isCurrent = () => abortRef.current === controller;
    await streamTutor(
      {
        messages,
        language: tutorLanguage,
        mode: 'explain',
        learningSurface: 'virtual_engineer',
        pageContext: liveContext,
        ...(forceExternalResearch ? { externalResearch: true } : {}),
      },
      {
        signal: controller.signal,
        onMeta: meta => {
          if (!isCurrent()) return;
          setCitations(meta.citations);
          setGoogleSearchSuggestionHtml(meta.googleSearchSuggestionHtml ?? null);
          setAnswerMeta({ kind: meta.kind, source: meta.source, provider: meta.provider });
        },
        onDelta: chunk => {
          if (!isCurrent()) return;
          answerRef.current += chunk;
          setAnswer(previous => previous + chunk);
        },
        onError: next => {
          if (isCurrent()) setFailure(next);
        },
        onDone: () => {
          if (!isCurrent()) return;
          if (answerRef.current.trim() && !recordedRef.current) {
            recordedRef.current = true;
            history.current = [
              ...messages,
              { role: 'assistant' as const, content: answerRef.current },
            ].slice(-20);
          }
          setLoading(false);
        },
      }
    );

    if (isCurrent()) {
      if (answerRef.current.trim() && !recordedRef.current) {
        recordedRef.current = true;
        history.current = [...messages, { role: 'assistant' as const, content: answerRef.current }].slice(-20);
      }
      abortRef.current = null;
      setLoading(false);
    }
  };

  const retainPartialAnswer = () => {
    if (recordedRef.current || !answerRef.current.trim()) return;
    recordedRef.current = true;
    history.current = [
      ...history.current,
      { role: 'user' as const, content: sentQuestionRef.current },
      { role: 'assistant' as const, content: answerRef.current },
    ].slice(-20);
  };

  const stopExplanation = () => {
    const controller = abortRef.current;
    if (!controller) return;
    controller.abort();
    abortRef.current = null;
    retainPartialAnswer();
    setLoading(false);
    setSessionEnded(true);
  };


  const submitFeedback = async (rating: LocalTutorFeedbackRating) => {
    if (feedbackBusy || feedbackVote || answerMeta?.provider !== 'local') return;
    const citationIds = [...new Set(citations
      .filter(citation => citation.kind !== 'web' && citation.sourceType === 'site-library')
      .map(citation => citation.id)
      .filter(Boolean))].slice(0, 8);
    if (!citationIds.length) return;

    setFeedbackBusy(true);
    const feedbackId = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `ve-feedback-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const [result, aggregateAccepted] = await Promise.all([
      submitLocalTutorFeedback({ rating, citationIds, feedbackId }),
      submitAiFeedback('virtual_engineer', rating, rating === 'helpful' ? 'other' : 'clarity'),
    ]);
    if (result.accepted) {
      setFeedbackVote(rating);
      const aggregateNote = aggregateAccepted
        ? (isAr ? ' وتم احتساب التصويت ضمن مؤشرات مجمّعة دون إرسال السؤال أو الإجابة.' : ' The vote was also counted in aggregate; no question or answer text was sent.')
        : '';
      setFeedbackMessage((result.persistence === 'filesystem'
        ? (isAr ? 'شكرًا لتقييمك؛ سيساعد في تحسين ترتيب مراجع إنسكو.' : 'Thanks. Your rating will help improve INSCO source ranking.')
        : (isAr ? 'شكرًا؛ تم تطبيق تقييمك داخل جلسة الخادم الحالية فقط، لأن التخزين الدائم غير متاح.' : 'Thanks. Your rating was applied in this server session; durable storage is unavailable.')) + aggregateNote);
    } else {
      setFeedbackMessage(isAr ? 'تعذر حفظ التقييم الآن. لم يتم إرسال سؤالك أو إجابتك.' : 'Could not save the rating. Your question and answer were not sent.');
    }
    setFeedbackBusy(false);
  };

  const continueExplanation = () => {
    void ask(isAr ? 'كمّل من النقطة التي انتهيت عندها، واشرح الجزء التالي فقط ثم انتظر اختياري.' : 'Continue from where you stopped. Explain only the next part, then wait for my choice.');
  };

  const showSimulator = () => {
    const tab = simulatorForQuestion(lessonTopic.current || lastQuestion.current);
    onOpenHash(`#${tab}`);
  };

  const sourceLabel = (source: TutorMeta['source']) => {
    if (!source) return '';
    const labels = {
      ar: { reviewed: 'مصادر تعليمية مُراجَعة', academy: 'مكتبة الأكاديمية', private: 'مصادر خاصة', mixed: 'مصادر متعددة', none: 'دون مراجع مسترجعة', university: 'أرشيف الجامعة الروبوتية', web: 'بحث ويب موثّق الروابط' },
      en: { reviewed: 'Reviewed learning sources', academy: 'Academy library', private: 'Private sources', mixed: 'Mixed sources', none: 'No retrieved sources', university: 'Robotic University archive', web: 'Web research links' },
    };
    return labels[isAr ? 'ar' : 'en'][source === 'private-drive' ? 'private' : source];
  };

  const handleClose = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    retainPartialAnswer();
    setLoading(false);
    setOpen(false);
  };

  const directPageCitations = citations.filter(citation => citation.researchProvider === 'direct');
  const googleCitations = citations.filter(citation => citation.researchProvider === 'google');
  const otherCitations = citations.filter(citation => citation.researchProvider !== 'google' && citation.researchProvider !== 'direct');
  const researchProviderLabel = (provider: TutorCitation['researchProvider']) => {
    if (!provider) return '';
    const labels = {
      ar: { brave: 'بحث Brave', crossref: 'فهرس Crossref', openalex: 'فهرس OpenAlex', google: 'بحث Google', microsoft: 'بحث Microsoft Foundry', direct: 'صفحة مفتوحة مباشرة' },
      en: { brave: 'Brave Search', crossref: 'Crossref index', openalex: 'OpenAlex index', google: 'Google Search', microsoft: 'Microsoft Foundry Search', direct: 'Directly opened page' },
    };
    return labels[isAr ? 'ar' : 'en'][provider];
  };
  // Search links use the learner's question plus visible public page context. Strip
  // pasted URLs and never include nearby text, conversation history, or private documents.
  const rawResearchQuery = (lessonTopic.current || lastQuestion.current)
    .replace(/https?:\/\/[^\s<>"']+/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const fetchedPageTitle = citations.find(citation => citation.researchProvider === 'direct')
    ?.title?.[tutorLanguage];
  const researchQuery = [rawResearchQuery, fetchedPageTitle || pageContext.heading]
    .filter(Boolean).join(' ').slice(0, 500);
  const asmePageRequested = /asme\.org\/codes-standards/i.test(`${lastQuestion.current} ${pageContext.url}`);
  const externalPageRequested = /https?:\/\//i.test(lastQuestion.current) || /external webpage/i.test(pageContext.contentType);
  const weldingPage = /(?:WPS|PQR|weld(?:ing)?|لحام|تأهيل إجراءات)/i.test(`${pageContext.title} ${pageContext.heading}`);
  const suggestionsForQuestion = asmePageRequested
    ? (isAr
        ? ['ما الفرق بين الكود والمعيار؟', 'كيف أبحث عن معيار ASME محدد؟', 'كيف أختار الإصدار المعتمد للمشروع؟']
        : ['What is the difference between a code and a standard?', 'How do I find a specific ASME standard?', 'How do I choose the project governing edition?'])
    : externalPageRequested
      ? (isAr
          ? ['لخص أهم النقاط في الصفحة', 'اشرح المصطلحات الأساسية', 'كيف أطبق ما تعرضه الصفحة؟']
          : ['Summarize the key points on this page', 'Explain the important terms', 'How can I apply this page in practice?'])
      : weldingPage
        ? (isAr
            ? ['اشرح الفرق بين WPS وPQR', 'ما المتغيرات الجوهرية في ASME IX؟', 'كيف أراجع سجل تأهيل إجراء اللحام؟']
            : ['Explain the difference between WPS and PQR', 'What are the essential variables in ASME IX?', 'How do I review a welding procedure qualification record?'])
        : suggestions[isAr ? 'ar' : 'en'];
  const simulatorTopic = lessonTopic.current || lastQuestion.current;
  const showSimulatorAction = /(?:\bUT\b|\bPAUT\b|\bTOFD\b|\bRT\b|\bMT\b|\bPT\b|\bVT\b|\bET\b|\bDAC\b|\bV1\b|\bV2\b|A[\s-]?Scan|ultrasonic|radiograph|calibrat|معايرة|معاير|(?:موجة|موجات|الموجة)\s+فوق|مسار\s+الموجة|فحص بالموجات|أشعة|جسيمات مغناطيسية|سوائل متغلغلة)/i.test(simulatorTopic);
  const researchPlatformLinks = researchQuery.length >= 3
    ? [
        { label: 'Google Scholar', url: `https://scholar.google.com/scholar?q=${encodeURIComponent(researchQuery)}` },
        { label: 'Semantic Scholar', url: `https://www.semanticscholar.org/search?q=${encodeURIComponent(researchQuery)}` },
        { label: 'OpenAlex', url: `https://openalex.org/works?search=${encodeURIComponent(researchQuery)}` },
        { label: 'Crossref', url: `https://search.crossref.org/?q=${encodeURIComponent(researchQuery)}` },
      ]
    : [];

  return <div className="ve-root" dir={isAr ? 'rtl' : 'ltr'}>
    {open && <section className="ve-panel" aria-label={isAr ? 'المهندس الافتراضي' : 'Virtual Engineer'}>
      <header className="ve-header"><div className="ve-avatar"><Bot size={21}/></div><div className="ve-heading"><strong>INSCO Virtual Engineer</strong><small>{isAr ? 'مدرّب الأكاديمية · ' + route : 'Academy tutor · ' + route}</small></div>
        <button type="button" onClick={() => setExpanded(v => !v)} aria-label={isAr ? 'تصغير' : 'Minimize'}><Minimize2 size={17}/></button>
        <button type="button" onClick={handleClose} aria-label={isAr ? 'إغلاق' : 'Close'}><X size={18}/></button></header>
      {expanded && <div className="ve-body">
        <div className="ve-welcome"><Sparkles size={17}/><p>{isAr ? 'أهلاً بك! اسألني عن محتوى الدرس أو أرسل رابط صفحة عامة لقراءتها وشرح محتواها.' : 'Welcome! Ask about the lesson or paste a public webpage link for me to read and explain.'}</p></div>
        <div className="ve-page-context" aria-live="polite">
          <div><strong>{isAr ? 'أنت الآن في:' : 'You are viewing:'}</strong> {pageContext.heading || pageContext.title}</div>
          <small>{pageContext.contentType} · {pageContext.url}</small>
          <div className="ve-context-actions">
            <button type="button" disabled={loading} onClick={() => void ask(isAr ? 'اشرح الصفحة الحالية كاملة، وحدد أهدافها وأقسامها والعلاقات العلمية بين أجزائها.' : 'Explain the entire current page, its objectives, sections and scientific relationships.')}>{isAr ? 'اشرح الصفحة كلها' : 'Explain this page'}</button>
            <button type="button" disabled={loading} onClick={() => void ask(isAr ? 'اشرح الجزء الظاهر أمامي الآن بالتفصيل العلمي واربطه بعنوان القسم والنص المحيط.' : 'Explain the section currently visible in scientific detail, grounded in its heading and surrounding text.')}>{isAr ? 'اشرح الجزء الحالي' : 'Explain current section'}</button>
            {pageContext.selectedText && <button type="button" disabled={loading} onClick={() => void ask(isAr ? 'اشرح النص الذي حددته تحديداً جملة جملة مع المصطلحات والآليات والأمثلة.' : 'Explain the exact text I selected sentence by sentence, including terminology, mechanisms and examples.')}>{isAr ? 'اشرح النص المحدد' : 'Explain selected text'}</button>}
          </div>
        </div>
        <div className="ve-classroom" aria-label={isAr ? 'المهندس يشرح على السبورة' : 'Engineer teaching at the whiteboard'} data-testid="ve-classroom">
          <VirtualEngineerClassroomBoard
            isAr={isAr}
            answer={answer}
            lesson={lessonFocus}
            topic={boardContext}
            isStreaming={loading}
            onAsk={(prompt, topic) => {
              const instructorFocus = topic === 'dac' ? 'dac' : ['ut', 'paut', 'tofd'].includes(topic) ? 'ut' : 'ascan';
              setLessonFocus(instructorFocus);
              void ask(prompt, instructorFocus);
            }}
          />
          <div className={`ve-instructor ${loading ? "is-thinking" : answer ? "is-speaking" : "is-idle"}`} aria-label={isAr ? "مهندس ثلاثي الأبعاد يشير إلى السبورة" : "3D instructor pointing at the whiteboard"} role="img">
            <VirtualEngineer3D speaking={loading && Boolean(answer)} thinking={loading} lesson={lessonFocus} />
            <svg viewBox="0 0 230 300" className="ve-instructor-art ve-instructor-fallback">
              <defs><linearGradient id="ve-skin" x2="1" y2="1"><stop stopColor="#f0c6a3"/><stop offset="1" stopColor="#bd8061"/></linearGradient><linearGradient id="ve-jacket" x2="1" y2="1"><stop stopColor="#e8eef2"/><stop offset="1" stopColor="#8299aa"/></linearGradient></defs>
              <ellipse cx="119" cy="292" rx="78" ry="7" fill="#081a2a" opacity=".18"/>
              <path d="M65 171 Q35 188 30 288 L194 288 Q189 190 151 171Z" fill="url(#ve-jacket)" stroke="#39576d" strokeWidth="3"/>
              <path d="M99 174 L117 207 L137 174 L129 289 L107 289Z" fill="#173b59"/>
              <path d="M116 206 L117 269" stroke="#e0a944" strokeWidth="3"/>
              <path d="M68 186 Q33 178 19 130 Q13 112 25 108 Q37 106 43 125 L79 164" fill="none" stroke="#39576d" strokeWidth="23" strokeLinecap="round"/>
              <path d="M24 116 Q15 105 5 92" stroke="url(#ve-skin)" strokeWidth="15" strokeLinecap="round" fill="none"/>
              <path d="M151 182 Q172 159 180 127 Q184 112 196 106" stroke="#39576d" strokeWidth="22" strokeLinecap="round" fill="none"/>
              <path d="M195 108 Q204 96 211 84" stroke="url(#ve-skin)" strokeWidth="14" strokeLinecap="round" fill="none"/>
              <path d="M201 88 L213 82 L220 85 L211 93" fill="url(#ve-skin)" stroke="#9e684f" strokeWidth="2"/>
              <path d="M76 85 Q75 34 116 31 Q158 34 157 88 L150 125 Q140 154 116 157 Q89 151 80 125Z" fill="url(#ve-skin)" stroke="#865a46" strokeWidth="2"/>
              <path d="M72 77 Q65 23 116 17 Q167 20 163 79 L151 68 Q132 53 96 64 L81 84Z" fill="#e8b74e" stroke="#a36d22" strokeWidth="3"/>
              <path d="M69 77 Q115 65 166 77" fill="none" stroke="#f5d58b" strokeWidth="7" strokeLinecap="round"/>
              <path d="M100 99 Q106 94 111 99 M127 99 Q133 94 138 99" stroke="#263b4b" strokeWidth="3" fill="none" strokeLinecap="round"/>
              <path d="M109 125 Q117 131 126 125" stroke="#854c42" strokeWidth="3" fill="none" strokeLinecap="round"/>
              <path d="M91 164 L116 195 L141 164" fill="#f7fafc" stroke="#8ba0ad" strokeWidth="2"/>
              <rect x="143" y="207" width="25" height="35" rx="4" fill="#173b59"/><text x="155" y="229" fill="#f4c96a" fontSize="10" textAnchor="middle">INSCO</text>
            </svg>
            <div className={`ve-speech-indicator ${loading ? 'is-thinking' : answer ? 'is-speaking' : ''}`}><span/>{loading ? (isAr ? 'بيحضّر الشرح' : 'Preparing') : answer ? (isAr ? 'بيشرح' : 'Explaining') : (isAr ? 'جاهز للشرح' : 'Ready to teach')}</div>
          </div>
        </div>
        {status === null && <small className="ve-disclaimer">{isAr ? 'جارٍ التحقق من اتصال المدرّس…' : 'Checking tutor availability…'}</small>}
        {status && !status.configured && status.reason !== 'unreachable' && <small className="ve-disclaimer">{isAr ? 'الرد من مكتبة إنسكو التعليمية عند عدم توفر نموذج خارجي.' : 'The INSCO learning library may answer when no external model is configured.'}</small>}
        <div className="ve-chips">{suggestionsForQuestion.map(item => <button key={item} type="button" disabled={loading} onClick={() => void ask(item)}>{item}</button>)}</div>
        {answer && <div className="ve-answer"><strong>{isAr ? 'شرح المهندس' : 'Engineer explanation'}</strong><MarkdownCanvasRenderer content={answer} isAr={isAr} />
          {answerMeta?.source && <small className="ve-disclaimer">{answerMeta.kind === 'page' ? (isAr ? 'قراءة مباشرة للصفحة الخارجية' : 'Direct webpage reading') : sourceLabel(answerMeta.source)}{answerMeta.kind === 'library' ? (isAr ? ' · إجابة مستخرجة من المكتبة' : ' · library-composed answer') : ''}</small>}
          {directPageCitations.length > 0 && <div className="ve-citations ve-direct-page-citations" data-testid="ve-direct-page-citations">
            <strong>{isAr ? 'الصفحة الخارجية التي قرأها المهندس' : 'External page read by the engineer'}</strong>
            {directPageCitations.slice(0, 1).map(citation => <span key={citation.id}>
              {citation.url ? <a href={citation.url} target="_blank" rel="noopener noreferrer">{citation.title[isAr ? 'ar' : 'en']}</a> : citation.title[isAr ? 'ar' : 'en']}
              <small> · {researchProviderLabel('direct')}</small>
            </span>)}
          </div>}
          {googleSearchSuggestionHtml && <div className="ve-google-search-suggestions">
            <strong>{isAr ? 'اقتراح بحث Google' : 'Google Search suggestion'}</strong>
            <iframe
              title={isAr ? 'اقتراح البحث من Google' : 'Google Search suggestion'}
              srcDoc={googleSearchSuggestionHtml}
              sandbox="allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
              referrerPolicy="no-referrer"
              loading="eager"
            />
          </div>}
          {googleCitations.length > 0 && <div className="ve-citations ve-google-citations">
            <strong>{isAr ? 'مصادر Google المستخدمة' : 'Google grounded sources'}</strong>
            {googleCitations.slice(0, 6).map((citation, index) => <span key={citation.id || index}>
              {citation.url ? <a href={citation.url} target="_blank" rel="noopener noreferrer">{citation.title[isAr ? 'ar' : 'en']}</a> : citation.title[isAr ? 'ar' : 'en']}
              <small> · {researchProviderLabel('google')}</small>
            </span>)}
          </div>}
          {otherCitations.length > 0 && <div className="ve-citations">
            <strong>{isAr ? 'مراجع إنسكو والبحث البديل' : 'INSCO and alternative research sources'}</strong>
            {otherCitations.slice(0, 8).map((citation, index) => <span key={citation.id || index}>
              {citation.url && citation.sourceType !== 'private-drive' && (citation.kind === 'web' || citation.sourceType === 'web-search')
                ? <a href={citation.url} target="_blank" rel="noopener noreferrer">{citation.title[isAr ? 'ar' : 'en']}</a>
                : citation.title[isAr ? 'ar' : 'en']}
              {citation.researchProvider && <small> · {researchProviderLabel(citation.researchProvider)}</small>}
              {citation.reviewed === false && !citation.researchProvider && <small> · {isAr ? 'مادة تعليمية غير مراجعة' : 'Unreviewed learning material'}</small>}
              {citation.kind === 'textbook' && citation.sourceType !== 'private-drive' && citation.bookId && <button
                type="button"
                data-testid="ve-open-book-citation"
                onClick={() => navigateToCompanionTextbook(citation.bookId, citation.pageNumber || 1)}
              >{isAr ? 'افتح الصفحة في الكتاب' : 'Open page in book'} · {citation.pageNumber || 1}</button>}
              {(citation.kind === 'course' || citation.kind === 'lesson') && citation.sourceType !== 'private-drive' && (citation.courseId || citation.bookId) && <button
                type="button"
                data-testid="ve-open-course-citation"
                onClick={() => navigateToCompanionCourse(citation.courseId || citation.bookId)}
              >{isAr ? 'افتح المقرر' : 'Open course'}</button>}
            </span>)}
          </div>}
          {researchPlatformLinks.length > 0 && <div className="ve-citations" data-testid="ve-research-platform-links">
            <strong>{isAr ? 'ابحث عن دراسات إضافية على المنصات العلمية' : 'Search for more studies on research platforms'}</strong>
            {researchPlatformLinks.map(link => <span key={link.label}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
            </span>)}
          </div>}
          {answerMeta?.provider === 'local' && citations.some(citation => citation.kind !== 'web' && citation.sourceType === 'site-library') && <div className="ve-feedback" data-testid="ve-local-feedback">
            <span>{isAr ? 'هل ساعدك الشرح؟ يُرسل التقييم ومعرّفات المراجع العامة فقط، دون نص السؤال أو الإجابة.' : 'Was this explanation helpful? Only the rating and public citation IDs are sent; never your question or answer text.'}</span>
            <div>
              <button type="button" data-testid="ve-feedback-helpful" disabled={feedbackBusy || Boolean(feedbackVote)} aria-pressed={feedbackVote === 'helpful'} onClick={() => void submitFeedback('helpful')}><ThumbsUp size={14}/>{isAr ? 'مفيد' : 'Helpful'}</button>
              <button type="button" data-testid="ve-feedback-not-helpful" disabled={feedbackBusy || Boolean(feedbackVote)} aria-pressed={feedbackVote === 'not_helpful'} onClick={() => void submitFeedback('not_helpful')}><ThumbsDown size={14}/>{isAr ? 'غير مفيد' : 'Not helpful'}</button>
            </div>
            {feedbackMessage && <small role="status">{feedbackMessage}</small>}
          </div>}
        </div>}
        {answer && !loading && <div className="ve-next-actions" aria-label={isAr ? 'اختيارات المتعلم' : 'Learner choices'}>
          <p>{isAr ? (sessionEnded ? 'ينتهي الشرح عند هذه النقطة.' : 'تحب نعمل إيه بعد الجزء ده؟') : (sessionEnded ? 'The explanation ends here.' : 'What would you like to do next?')}</p>
          <div>
            <button type="button" onClick={continueExplanation}>{isAr ? 'نكمل الجزء التالي' : 'Continue'}</button>
            {showSimulatorAction && <button type="button" onClick={showSimulator}>{isAr ? 'ورّيني المحاكي' : 'Show me the simulator'}</button>}
            <button type="button" onClick={() => setSessionEnded(true)}>{isAr ? 'نكتفي هنا' : 'That’s enough'}</button>
          </div>
        </div>}
        {loading && <button className="ve-stop" type="button" onClick={stopExplanation}>{isAr ? 'إيقاف الشرح الآن' : 'Stop explanation'}</button>}
        {failure && <p className="ve-error" role="alert">{failureMessage(failure.code, tutorLanguage)}{failure.retryAfterSeconds ? ` (${failure.retryAfterSeconds}s)` : ''}</p>}
        {loading && !answer && <small className="ve-disclaimer">{isAr ? 'المدرّس بيبحث في المصادر وبيجهز الشرح…' : 'The tutor is retrieving sources and preparing an explanation…'}</small>}
        <form className="ve-input" onSubmit={e => { e.preventDefault(); void ask(question); }}><input value={question} onChange={e => setQuestion(e.target.value)} maxLength={4000} placeholder={isAr ? 'اكتب سؤالك هنا…' : 'Ask a question…'} aria-label={isAr ? 'سؤالك' : 'Your question'}/><button type="submit" disabled={!question.trim() || loading} aria-label={isAr ? 'إرسال' : 'Send'}><Send size={17}/></button></form>
        <button
          className="ve-external-research"
          type="button"
          data-testid="ve-external-research"
          disabled={loading || !(lastQuestion.current.trim() || question.trim())}
          onClick={() => void ask(lastQuestion.current || question, undefined, true)}
        >
          {isAr ? 'ابحث في مواقع البحث والمصادر الخارجية' : 'Search external websites and sources'}
        </button>
        <small className="ve-disclaimer">{isAr ? 'للتعلّم فقط. لا تعتمد عليه في قرارات قبول/رفض الفحص؛ ارجع للإجراء والمراجع المعتمدة ومراجعة المختص.' : 'For learning only. Do not use it for inspection acceptance/rejection; follow the approved procedure, references and qualified review.'}</small>
      </div>}
    </section>}
    <button className="ve-launcher" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open}><span className="ve-launcher-icon"><Bot size={25}/></span><span>{isAr ? 'المهندس الافتراضي' : 'Virtual Engineer'}</span><MessageCircle size={16}/></button>
  </div>;
};
