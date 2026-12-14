import { ACADEMY_SOURCES, KNOWLEDGE_LESSONS } from '../data/academyKnowledge';

export interface VertexTuneContent {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

export interface VertexTuneExample {
  systemInstruction: { role: 'system'; parts: Array<{ text: string }> };
  contents: [VertexTuneContent, VertexTuneContent];
}

export interface FineTuneRecord {
  lessonId: string;
  language: 'ar' | 'en';
  task: 'quiz' | 'principle' | 'application' | 'limitations';
  sources: string[];
  example: VertexTuneExample;
}

const INSTRUCTIONS = {
  ar: [
    'أجب بلغة السؤال، مباشرة وبوضوح، وبالاعتماد على الملاحظات التعليمية المرفقة فقط.',
    'هذه ملاحظات تعليمية من INSCO وليست نص كود أو إجراء مشروع معتمداً. لا تستنتج منها حدود قبول حالية أو أرقام بنود أو متطلبات إلزامية غير مذكورة.',
    'إذا سأل المستخدم عن قبول/رفض أو قيمة كودية أو إصدار نافذ، اطلب الكود والإصدار والإجراء الحاكم أو تحقّق من مصدر رسمي قبل الجزم. لا تختلق مصادر أو روابط أو أرقاماً.',
    'ميّز بين المبدأ التعليمي والقرار الهندسي للموقع، ولا تعرض التفكير الداخلي الخاص. استخدم إجابة موجزة منظمة.',
  ].join('\n'),
  en: [
    'Answer in the language of the question, directly and clearly, using only the supplied educational notes.',
    'These are INSCO study notes, not an approved code text or project procedure. Do not infer current acceptance limits, clause numbers, or mandatory requirements that are not explicitly supplied.',
    'For accept/reject decisions, code values, or effective editions, ask for the governing code, edition, and procedure or verify an official source before asserting. Never invent sources, URLs, or numbers.',
    'Separate educational principles from site engineering decisions, do not expose private reasoning, and keep the answer concise and structured.',
  ].join('\n'),
} as const;

const n = (lesson: (typeof KNOWLEDGE_LESSONS)[number], lang: 'ar' | 'en') => ({
  title: lesson.title[lang],
  summary: lesson.summary[lang],
  principle: lesson.sections[0]?.body[lang] ?? '',
  practice: lesson.sections[1]?.body[lang] ?? '',
  limitations: lesson.sections[2]?.body[lang] ?? '',
  question: lesson.question[lang],
  options: lesson.options.map(option => option[lang]),
  answer: lesson.answer,
  explanation: lesson.explanation[lang],
  example: lesson.example[lang],
});

function sourceLabel(ids: string[]): string {
  const sources = new Map(ACADEMY_SOURCES.map(source => [source.id, source]));
  const labels = ids.map(id => {
    const source = sources.get(id);
    if (!source) throw new Error(`Unknown academy source "${id}" in AI training lesson.`);
    return `${source.publisher}: ${source.title} (${id})`;
  });
  return labels.join('; ');
}

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function rotr(value: number, bits: number): number {
  return (value >>> bits) | (value << (32 - bits));
}

function sha256FirstWord(input: string): number {
  const bytes = new TextEncoder().encode(input);
  const bitLenHi = Math.floor((bytes.length * 8) / 0x100000000);
  const bitLenLo = (bytes.length * 8) >>> 0;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, bitLenHi, false);
  view.setUint32(paddedLen - 4, bitLenLo, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;
  const w = new Uint32Array(64);

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return h0 >>> 0;
}

function lessonBucket(id: string): number {
  return sha256FirstWord(id) % 5;
}

function makeRecord(
  lesson: (typeof KNOWLEDGE_LESSONS)[number],
  language: 'ar' | 'en',
  task: FineTuneRecord['task'],
  reference: string,
  prompt: string,
  target: string
): FineTuneRecord {
  const details = n(lesson, language);
  const context = [
    `INSCO lesson: ${details.title} [${lesson.id}]`,
    `Study-note source metadata: ${sourceLabel(lesson.sources)}`,
    reference,
  ].join('\n');
  const userText = `${language === 'ar' ? 'ملاحظات مرجعية تعليمية:' : 'Educational reference notes:'}\n${context}\n\n${prompt}`;
  return {
    lessonId: lesson.id,
    language,
    task,
    sources: [...lesson.sources],
    example: {
      systemInstruction: { role: 'system', parts: [{ text: INSTRUCTIONS[language] }] },
      contents: [
        { role: 'user', parts: [{ text: userText }] },
        { role: 'model', parts: [{ text: target }] },
      ],
    },
  };
}

function recordsForLesson(lesson: (typeof KNOWLEDGE_LESSONS)[number], language: 'ar' | 'en'): FineTuneRecord[] {
  const d = n(lesson, language);
  const isAr = language === 'ar';
  const correctAnswer = d.options[d.answer];
  if (!correctAnswer || !d.explanation || !d.principle || !d.practice || !d.limitations) return [];
  const label = (name: string, value: string) => `${name}: ${value}`;
  const quizReference = [
    label(isAr ? 'الملخص' : 'Summary', d.summary),
    label(isAr ? 'المبدأ' : 'Principle', d.principle),
    label(isAr ? 'التطبيق' : 'Application', d.practice),
    label(isAr ? 'القيود' : 'Limitations', d.limitations),
    label(isAr ? 'مثال' : 'Example', d.example),
    label(isAr ? 'سؤال' : 'Question', d.question),
    label(isAr ? 'الاختيارات' : 'Options', d.options.map((option, index) => `${index + 1}. ${option}`).join(' | ')),
  ].join('\\n');
  return [
    makeRecord(
      lesson, language, 'quiz', quizReference,
      isAr
        ? `أجب عن سؤال التحقق، واختر إجابة واحدة ثم فسّرها بجملة. السؤال: ${d.question}`
        : `Answer the knowledge check with one choice and a brief explanation. Question: ${d.question}`,
      isAr
        ? `الإجابة: ${correctAnswer}.\\nالتفسير: ${d.explanation}`
        : `Answer: ${correctAnswer}.\\nExplanation: ${d.explanation}`
    ),
    makeRecord(
      lesson, language, 'principle',
      [label(isAr ? 'الملخص' : 'Summary', d.summary), label(isAr ? 'التطبيق' : 'Application', d.practice), label(isAr ? 'القيود' : 'Limitations', d.limitations)].join('\\n'),
      isAr ? `اشرح المبدأ الأساسي في درس «${d.title}» باختصار.` : `Briefly explain the core principle in the lesson “${d.title}”.`,
      d.principle
    ),
    makeRecord(
      lesson, language, 'application',
      [label(isAr ? 'الملخص' : 'Summary', d.summary), label(isAr ? 'المبدأ' : 'Principle', d.principle), label(isAr ? 'القيود' : 'Limitations', d.limitations)].join('\\n'),
      isAr ? `ما خطوات التطبيق العملي التعليمية في درس «${d.title}»؟` : `What educational application steps does the lesson “${d.title}” describe?`,
      d.practice
    ),
    makeRecord(
      lesson, language, 'limitations',
      [label(isAr ? 'الملخص' : 'Summary', d.summary), label(isAr ? 'المبدأ' : 'Principle', d.principle), label(isAr ? 'التطبيق' : 'Application', d.practice)].join('\\n'),
      isAr ? `ما أهم القيود أو الأخطاء الشائعة المذكورة في درس «${d.title}»؟` : `What key limitations or common mistakes does the lesson “${d.title}” identify?`,
      d.limitations
    ),
  ];
}

/**
 * Builds context-conditioned SFT examples only from authored bilingual Academy lessons.
 * Train/validation splitting is by lesson ID so translated and related examples never leak
 * across the split. No API, cloud upload, paid job, or credentials are used here.
 */
export function buildFineTuneDataset(): { train: FineTuneRecord[]; validation: FineTuneRecord[]; skipped: string[] } {
  const train: FineTuneRecord[] = [];
  const validation: FineTuneRecord[] = [];
  const skipped: string[] = [];

  for (const lesson of KNOWLEDGE_LESSONS) {
    if (!lesson.sources.length || lesson.sources.some(id => !ACADEMY_SOURCES.some(source => source.id === id))) {
      throw new Error(`Lesson "${lesson.id}" has missing or unknown source metadata.`);
    }
    const generated = (['ar', 'en'] as const).flatMap(language => recordsForLesson(lesson, language));
    if (generated.length !== 8) {
      skipped.push(lesson.id);
      continue;
    }
    (lessonBucket(lesson.id) === 0 ? validation : train).push(...generated);
  }

  if (train.length < 100 || validation.length < 16) {
    throw new Error(`Insufficient authored lesson data: ${train.length} train / ${validation.length} validation examples.`);
  }
  return { train, validation, skipped };
}

export function toVertexJsonl(records: FineTuneRecord[]): string {
  return records.map(record => JSON.stringify(record.example)).join('\n') + '\n';
}

/** Chat messages JSONL for Kaggle notebooks using Hugging Face Datasets/TRL/Unsloth. */
export function toChatMessagesJsonl(records: FineTuneRecord[]): string {
  return records.map(({ example, lessonId, language, task }) => {
    const [user, assistant] = example.contents;
    return JSON.stringify({
      lesson_id: lessonId,
      language,
      task,
      messages: [
        { role: 'system', content: example.systemInstruction.parts.map(part => part.text).join('\n') },
        { role: 'user', content: user.parts.map(part => part.text).join('\n') },
        { role: 'assistant', content: assistant.parts.map(part => part.text).join('\n') },
      ],
    });
  }).join('\n') + '\n';
}
