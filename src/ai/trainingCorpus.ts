/**
 * The review gate for turning more of the site's material into training examples.
 *
 * The Academy SFT export (`fineTuneDataset.ts`) is deliberately narrow: authored
 * lessons with an explicit source per lesson. The obvious next step is "use the
 * books, the NDE-Ed courses and the University seed too" — and that is where a
 * dataset stops being defensible, because each of those sources has a different
 * kind of authority:
 *
 *   • a textbook page is authored INSCO material, but a page carries **no source
 *     reference of its own**;
 *   • an NDE-Ed lesson explicitly derives from nde-ed.org and says so in its
 *     attribution — the wording is original, the topic mapping is not;
 *   • a University record carries at least one HTTPS source, and only `reviewed`
 *     records may be used at all.
 *
 * So this module does not export everything. Each source declares which authority
 * it claims, and a record is included **only when the declared review state allows
 * it** — with the URL that a reviewer can check. Records are marked `reviewed`,
 * `needs-source` or `excluded`, and the reason is data, not a comment.
 *
 * One more rule, measured rather than assumed: per-page quiz answers are dropped
 * when the page's own source authority is weaker than "authored study note", because
 * teaching a model to answer an exam question from un-cited text is how a confident
 * wrong answer gets trained in.
 */
import { KNOWLEDGE_LESSONS } from '../data/academyKnowledge.js';
import type { KnowledgeRecord } from '../data/universitySeed.js';

/* ------------------------------------------------------------------ */
/* format                                                              */
/* ------------------------------------------------------------------ */

export const CORPUS_FORMAT = 'insco-sft-corpus/1';

export type CorpusSourceId = 'academy-lesson' | 'textbook-page' | 'nde-ed-lesson' | 'university-record';

/**
 * `reviewed`   — usable now; the source authority is explicit.
 * `needs-source` — usable only after a reviewer attaches a reference; the record is
 *                 exported with its content so the review can happen, but flagged.
 */
export type CorpusReviewState = 'reviewed' | 'needs-source' | 'excluded';

export interface CorpusSample {
  id: string;
  source: CorpusSourceId;
  /** Where this came from, so a reviewer can open it: `book-ut#p3`, `nde-ed/ut.4`, … */
  locator: string;
  language: 'ar' | 'en';
  review: CorpusReviewState;
  /** Why it is in the state it is in. Printed in the manifest, never inferred by a reader. */
  reason: { ar: string; en: string };
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
}

export interface CorpusManifest {
  format: typeof CORPUS_FORMAT;
  generatedAt: string;
  source: string;
  counts: Record<CorpusSourceId, { total: number; reviewed: number; needsSource: number; excluded: number }>;
  /** One line per source: which authority it claims and what still blocks it. */
  gates: Array<{ source: CorpusSourceId; state: CorpusReviewState; ar: string; en: string; blocks: string }>;
  note: string;
}

export const CORPUS_SYSTEM = {
  ar: [
    'أجب بلغة السؤال، مباشرة وبوضوح، وبالاعتماد على الملاحظات التعليمية المرفقة فقط.',
    'هذه ملاحظات تعليمية من INSCO وليست نص كود أو إجراء مشروع معتمدًا. لا تستنتج منها حدود قبول حالية أو أرقام بنود أو متطلبات إلزامية غير مذكورة.',
    'إذا سأل المستخدم عن قبول/رفض أو قيمة كودية أو إصدار نافذ، اطلب الكود والإصدار والإجراء الحاكم أو تحقّق من مصدر رسمي قبل الجزم. لا تختلق مصادر أو روابط أو أرقامًا.',
    'لا تعرض التفكير الداخلي، والتزم إجابة موجزة منظمة.',
  ].join('\n'),
  en: [
    'Answer in the language of the question, directly and clearly, using only the supplied educational notes.',
    'These are INSCO study notes, not an approved code text or project procedure. Do not infer current acceptance limits, clause numbers, or mandatory requirements that are not explicitly supplied.',
    'For accept/reject decisions, code values, or effective editions, ask for the governing code, edition, and procedure or verify an official source before asserting. Never invent sources, URLs, or numbers.',
    'Do not expose private reasoning, and keep the answer concise and structured.',
  ].join('\n'),
} as const;

/* ------------------------------------------------------------------ */
/* gates                                                               */
/* ------------------------------------------------------------------ */

const GATES: Array<{ source: CorpusSourceId; state: CorpusReviewState; ar: string; en: string; blocks: string }> = [
  {
    source: 'academy-lesson',
    state: 'reviewed',
    ar: 'دروس الأكاديمية المؤلَّفة: كل درس يحمل معرّفات مصادر صريحة (ASNT/IAEA/TWI/API/ISO) تُطبع مع المثال.',
    en: 'Academy lessons: every lesson carries explicit source ids (ASNT/IAEA/TWI/API/ISO) printed with the example.',
    blocks: 'nothing — this is the set the site already exports',
  },
  {
    source: 'textbook-page',
    state: 'needs-source',
    ar: 'صفحات الكتب مؤلَّفة، لكن الصفحة نفسها لا تحمل مرجع مصدر: الكتاب يذكر معايير عامة فقط. تُصدَّر للاستعراض، وتُحظر من التدريب حتى يُرفق مرجع لكل صفحة.',
    en: 'Textbook pages are authored, but a page carries no source of its own: the book lists general standards only. Exported for review, blocked from training until each page gets a reference.',
    blocks: 'a per-page source reference that a reviewer can check',
  },
  {
    source: 'nde-ed-lesson',
    state: 'needs-source',
    ar: 'مقررات NDE-Ed مكتوبة بأسلوب إنسكو لكنها تُصرّح بأن الموضوعات مبنية على nde-ed.org؛ لذلك تحتاج مرجعًا لكل درس قبل التدريب، رغم أن المصادر موجودة على مستوى المقرر.',
    en: 'NDE-Ed lessons are INSCO wording over topics structured from nde-ed.org; they need a per-lesson reference before training, even though sources exist at course level.',
    blocks: 'a per-lesson reference promoted from the course-level list',
  },
  {
    source: 'university-record',
    state: 'reviewed',
    ar: 'سجلات الجامعة الروبوتية المُلتزمة تحمل مصدر HTTPS واحدًا على الأقل، والمراجَع فقط (`reviewed`) يُستخدم؛ `pending-review` يُستبعد.',
    en: 'Committed University records carry at least one HTTPS source; only `reviewed` records are used and `pending-review` are excluded.',
    blocks: 'nothing for reviewed records — the collector output stays excluded',
  },
];

export function corpusGates() {
  return GATES;
}

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

const isHttps = (url: string) => /^https:\/\/[^\s]+$/i.test(url);
const clean = (text: string) => text.replace(/\s+\n/g, '\n').replace(/[ \t]{2,}/g, ' ').trim();

function messagesFor(language: 'ar' | 'en', question: string, answer: string) {
  return [
    { role: 'system' as const, content: CORPUS_SYSTEM[language] },
    { role: 'user' as const, content: question },
    { role: 'assistant' as const, content: answer },
  ];
}

/* ------------------------------------------------------------------ */
/* builders                                                            */
/* ------------------------------------------------------------------ */

/** The authored Academy lessons, already vetted — re-exposed in the common shape. */
export function academySamples(): CorpusSample[] {
  // The existing exporter has its own tested split; this is the same content in the
  // corpus shape so the manifest can count it honestly.
  return KNOWLEDGE_LESSONS.flatMap(lesson => (['ar', 'en'] as const).map(language => ({
    id: `academy/${lesson.id}/${language}`,
    source: 'academy-lesson' as const,
    locator: lesson.id,
    language,
    review: 'reviewed' as const,
    reason: {
      ar: `مصادر الدرس: ${lesson.sources.join(', ')}`,
      en: `Lesson sources: ${lesson.sources.join(', ')}`,
    },
    messages: messagesFor(
      language,
      language === 'ar'
        ? `اشرح المبدأ الأساسي في درس «${lesson.title.ar}» باختصار.`
        : `Briefly explain the core principle of the lesson "${lesson.title.en}".`,
      lesson.sections[0]?.body[language] ?? lesson.summary[language],
    ),
  })));
}

interface TextbookPageLike {
  pageNumber: number;
  chapterTitleAr: string;
  chapterTitleEn: string;
  pageTitleAr: string;
  pageTitleEn: string;
  contentAr: string;
  contentEn: string;
  keyPointsAr?: string[];
  keyPointsEn?: string[];
}

interface TextbookLike {
  id: string;
  titleAr: string;
  titleEn: string;
  applicableStandards: string[];
  pages: TextbookPageLike[];
}

/**
 * Every textbook page, both languages, with the page content as the answer. The quiz
 * answer is **not** used as a target: the page has no per-page source, so an exam
 * answer derived from it would be the least defensible example of all.
 */
export function textbookSamples(books: TextbookLike[]): CorpusSample[] {
  const samples: CorpusSample[] = [];
  for (const book of books) {
    for (const page of book.pages) {
      // A page is usable only when both languages are present; half a page is not a
      // bilingual example and generating a translation would be inventing content.
      const bilingual = Boolean(clean(page.contentAr) && clean(page.contentEn));
      for (const language of ['ar', 'en'] as const) {
        const body = clean(language === 'ar' ? page.contentAr : page.contentEn);
        const title = language === 'ar' ? page.pageTitleAr : page.pageTitleEn;
        // Missing text is a gap the page itself has; what would be worse is silently
        // pairing an Arabic prompt with an empty answer. Keep the gap visible.
        if (!body) {
          samples.push({
            id: `textbook/${book.id}/p${page.pageNumber}/${language}`,
            source: 'textbook-page',
            locator: `${book.id}#p${page.pageNumber}`,
            language,
            review: 'excluded',
            reason: {
              ar: 'هذه الصفحة لا تحتوي نصًا في هذه اللغة؛ لا تُولَّد ترجمة تلقائيًا.',
              en: 'This page carries no text in this language; a translation is never generated.',
            },
            messages: messagesFor(language, language === 'ar' ? `لخّص هذه الصفحة: ${title}` : `Summarise this page: ${title}`, ''),
          });
          continue;
        }
        samples.push({
          id: `textbook/${book.id}/p${page.pageNumber}/${language}`,
          source: 'textbook-page',
          locator: `${book.id}#p${page.pageNumber}`,
          language,
          review: bilingual ? 'needs-source' : 'excluded',
          reason: bilingual
            ? {
              ar: `صفحة من كتاب «${book.titleEn}» بلا مرجع مصدر على مستوى الصفحة؛ الكتاب يذكر: ${book.applicableStandards.join(' · ')}`,
              en: `Page from "${book.titleEn}" with no page-level source; the book lists: ${book.applicableStandards.join(' · ')}`,
            }
            : {
              ar: 'الصفحة ناقصة إحدى اللغتين؛ لا تُصدَّر لتجنّب اختراع محتوى.',
              en: 'The page is missing one language; excluded rather than inventing content.',
            },
          messages: messagesFor(
            language,
            language === 'ar' ? `لخّص هذه الصفحة التعليمية: ${title}` : `Summarise this study page: ${title}`,
            body,
          ),
        });
      }
    }
  }
  return samples;
}

interface NdeEdLessonLike {
  id: string;
  title: { ar: string; en: string };
  sections: Array<{ heading: { ar: string; en: string }; body: { ar: string; en: string } }>;
  sources: string[];
}

interface NdeEdCourseLike {
  id: string;
  title: { ar: string; en: string };
  sourceLanding: string;
  lessons: NdeEdLessonLike[];
}

/**
 * NDE-Ed lessons. Their authoritative claim is the course landing page plus a
 * lesson-level list; when a lesson names at least one source it is still
 * `needs-source` because the site's own attribution says the *topic structure* came
 * from nde-ed.org — a reviewer has to accept or reject that, not this function.
 */
export function ndeEdSamples(courses: NdeEdCourseLike[]): CorpusSample[] {
  const samples: CorpusSample[] = [];
  for (const course of courses) {
    for (const lesson of course.lessons) {
      const body = clean(lesson.sections[0]?.body.en ?? '');
      const bodyAr = clean(lesson.sections[0]?.body.ar ?? '');
      if (!body || !bodyAr) continue;
      for (const language of ['ar', 'en'] as const) {
        samples.push({
          id: `nde-ed/${lesson.id}/${language}`,
          source: 'nde-ed-lesson',
          locator: `${course.id}/${lesson.id}`,
          language,
          review: 'needs-source',
          reason: {
            ar: `درس من مقرر «${course.title.ar}»؛ المصادر على مستوى المقرر: ${course.sourceLanding}${lesson.sources.length ? ` · الدرس يذكر ${lesson.sources.length} مصدرًا` : ''}`,
            en: `Lesson from "${course.title.en}"; sources at course level: ${course.sourceLanding}${lesson.sources.length ? ` · the lesson names ${lesson.sources.length}` : ''}`,
          },
          messages: messagesFor(
            language,
            language === 'ar'
              ? `اشرح المبدأ الأساسي في درس «${lesson.title.ar}» باختصار.`
              : `Briefly explain the core principle of the lesson "${lesson.title.en}".`,
            language === 'ar' ? bodyAr : body,
          ),
        });
      }
    }
  }
  return samples;
}

/**
 * University records. Only `reviewed` ones enter, and a record without an HTTPS
 * source is downgraded even if it claims to be reviewed — the claim is not enough.
 */
export function universitySamples(records: readonly KnowledgeRecord[]): CorpusSample[] {
  const samples: CorpusSample[] = [];
  for (const record of records) {
    const hasSource = record.sources.some(source => isHttps(source.url));
    const reviewed = record.status === 'reviewed' && hasSource;
    const reason = reviewed
      ? {
        ar: `سجل مُراجَع بمصادر: ${record.sources.map(source => `${source.publisher} — ${source.url}`).join(' · ')}`,
        en: `Reviewed record with sources: ${record.sources.map(source => `${source.publisher} — ${source.url}`).join(' · ')}`,
      }
      : {
        ar: record.status !== 'reviewed'
          ? 'السجل بحالة pending-review (من مجمعات الإنترنت) ولا يدخل التدريب.'
          : 'السجل يدّعي المراجعة لكنه بلا مصدر HTTPS؛ يُستبعد حتى يُضاف.',
        en: record.status !== 'reviewed'
          ? 'Record is pending-review (internet collectors) and is excluded from training.'
          : 'Record claims review but has no HTTPS source; excluded until one is added.',
      };
    for (const language of ['ar', 'en'] as const) {
      samples.push({
        id: `university/${record.id}/${language}`,
        source: 'university-record',
        locator: record.code,
        language,
        review: reviewed ? 'reviewed' : 'needs-source',
        reason,
        messages: messagesFor(
          language,
          language === 'ar'
            ? `اشرح ملخصًا تعليميًا لموضوع «${record.titleAr}».`
            : `Give an educational summary of "${record.titleEn}".`,
          language === 'ar'
            ? [record.summaryAr, ...record.keyPointsAr].join('\n')
            : [record.summaryEn, ...record.keyPointsEn].join('\n'),
        ),
      });
    }
  }
  return samples;
}

/* ------------------------------------------------------------------ */
/* assembly                                                            */
/* ------------------------------------------------------------------ */

export interface CorpusOptions {
  generatedAt?: string;
  /** Which sources to include. Textbook and NDE-Ed default to review-only export. */
  include?: CorpusSourceId[];
  /** The heavy data. Passed in so this module stays importable without them. */
  books?: TextbookLike[];
  courses?: NdeEdCourseLike[];
  records?: readonly KnowledgeRecord[];
}

/**
 * Builds the corpus. `samples` is everything with content; `trainable` is the subset
 * a reviewer has cleared. The manifest counts both, so "we exported 300 examples"
 * can never quietly mean "we trained on 300 unreviewed pages".
 */
export function buildCorpus(options: CorpusOptions): { samples: CorpusSample[]; trainable: CorpusSample[]; manifest: CorpusManifest } {
  const include = new Set<CorpusSourceId>(options.include ?? ['academy-lesson', 'university-record', 'textbook-page', 'nde-ed-lesson']);
  const samples: CorpusSample[] = [];
  if (include.has('academy-lesson')) samples.push(...academySamples());
  if (include.has('university-record')) samples.push(...universitySamples(options.records ?? []));
  if (include.has('textbook-page')) samples.push(...textbookSamples(options.books ?? []));
  if (include.has('nde-ed-lesson')) samples.push(...ndeEdSamples(options.courses ?? []));

  const counts = Object.fromEntries(
    (['academy-lesson', 'textbook-page', 'nde-ed-lesson', 'university-record'] as const).map(source => [source, {
      total: samples.filter(sample => sample.source === source).length,
      reviewed: samples.filter(sample => sample.source === source && sample.review === 'reviewed').length,
      needsSource: samples.filter(sample => sample.source === source && sample.review === 'needs-source').length,
      excluded: samples.filter(sample => sample.source === source && sample.review === 'excluded').length,
    }]),
  ) as CorpusManifest['counts'];

  const trainable = samples.filter(sample => sample.review === 'reviewed');
  return {
    samples,
    trainable,
    manifest: {
      format: CORPUS_FORMAT,
      generatedAt: options.generatedAt ?? new Date().toISOString(),
      source: 'authored INSCO material in this repository',
      counts,
      gates: GATES,
      note: 'A sample is trainable only when its own review state says so. This export never decides that for a source.',
    },
  };
}

/** Chat JSONL for the review bundle — one line per sample, with its state attached. */
export function toCorpusJsonl(samples: CorpusSample[]): string {
  return samples.map(sample => JSON.stringify({
    id: sample.id,
    source: sample.source,
    locator: sample.locator,
    language: sample.language,
    review: sample.review,
    messages: sample.messages,
  })).join('\n') + '\n';
}
