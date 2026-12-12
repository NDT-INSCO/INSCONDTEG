/**
 * A fixed, small set of questions whose correct *source* is known.
 *
 * "Train until we match the big platforms" needs a number, and the only number this
 * repository can produce honestly with no GPU and no paid API is a **retrieval** score:
 * for each question, does the engine put a passage from the right lesson at the top?
 * That is measurable, repeatable and free — unlike "quality", which needs a human or a
 * second model and is not something a script may claim.
 *
 * The questions are written the way a learner asks, not the way the document is titled:
 * an exact-title match would score 100% while proving nothing.
 *
 * `expect` is a list of acceptable source prefixes. A question about DAC may legitimately
 * land on the textbook page *or* the course lesson that both cover it — both are correct,
 * and inventing a single "gold" id would punish a better answer.
 */
export interface GoldenCase {
  id: string;
  language: 'ar' | 'en';
  question: string;
  /** Any document id starting with one of these is an acceptable source. */
  expect: string[];
  /** What a wrong answer would look like — kept for the reviewer, not used in scoring. */
  trap?: string;
}

export const GOLDEN_CASES: GoldenCase[] = [
  // ── Ultrasonic testing ────────────────────────────────────────────────
  {
    id: 'ut-near-field',
    language: 'en',
    question: 'Where does the near field end and why does beam spread matter after it',
    expect: ['book-ut#p5', 'nde-ut#ut-beam'],
    trap: 'Snell’s law or the DAC curve',
  },
  {
    id: 'ut-dac',
    language: 'en',
    question: 'How do I make echo amplitude comparable across depths',
    expect: ['book-ut#p6', 'nde-ut#ut-calibration'],
  },
  {
    id: 'ut-angle-location',
    language: 'en',
    question: 'How do I turn a sound path reading into a location on the weld',
    expect: ['nde-ut#ut-angle-beam-location', 'nde-ut#ut-welds', 'book-ut#p3'],
  },
  {
    id: 'ut-ar-beam',
    language: 'ar',
    question: 'إزاي أختار زاوية الشعاع للكشف على لحام بسماكة 20 مم',
    expect: ['nde-ut#ut-welds', 'nde-ut#ut-angle-beam-location', 'book-ut#p3'],
  },
  {
    id: 'ut-ar-acceptance',
    language: 'ar',
    question: 'هل كل عيب في اللحام مرفوض حسب الكود',
    expect: ['nde-ut#ut-welds', 'book-ut#p8', 'nde-pt#pt-interpretation'],
    trap: 'a numeric acceptance limit that is not in the corpus',
  },

  // ── Radiography ───────────────────────────────────────────────────────
  {
    id: 'rt-unsharpness',
    language: 'en',
    question: 'What makes a radiograph unsharp and how is source distance involved',
    expect: ['book-rt#p3', 'nde-rt#rt-technique'],
  },
  {
    id: 'rt-density',
    language: 'en',
    question: 'How is film blackening measured and controlled',
    expect: ['book-rt#p4', 'nde-rt#rt-imaging'],
  },
  {
    id: 'rt-weld-signature',
    language: 'en',
    question: 'How do I tell porosity from slag on a weld radiograph',
    expect: ['book-rt#p5', 'nde-rt#rt-interpretation'],
  },
  {
    id: 'rt-ar-safety',
    language: 'ar',
    question: 'إيه أساسيات الأمان الإشعاعي في موقع تصوير',
    expect: ['nde-rt#rt-safety', 'book-rt#p7'],
  },

  // ── Penetrant ─────────────────────────────────────────────────────────
  {
    id: 'pt-capillary',
    language: 'en',
    question: 'Why does a penetrant get into a tight crack at all',
    expect: ['book-pt#p1', 'nde-physics#phy-capillary', 'nde-pt#pt-principles'],
  },
  {
    id: 'pt-six-steps',
    language: 'ar',
    question: 'ما هي خطوات فحص السوائل المتغلغلة بالترتيب',
    expect: ['book-pt#p4', 'nde-pt#pt-principles'],
  },
  {
    id: 'pt-false-indication',
    language: 'en',
    question: 'A red indication showed up but nothing is wrong — how is that possible',
    expect: ['book-pt#p6', 'nde-pt#pt-interpretation'],
  },

  // ── Magnetic particle ─────────────────────────────────────────────────
  {
    id: 'mt-flux-leakage',
    language: 'en',
    question: 'Why does a flaw only show when it crosses the flux lines',
    expect: ['book-mt#p1', 'nde-mt#mt-principles'],
  },
  {
    id: 'mt-bilingual-ar',
    language: 'ar',
    question: 'إمتى أحتاج نزع المغناطيسية بعد الفحص',
    expect: ['book-mt#p5', 'nde-mt#mt-interpretation'],
  },

  // ── Eddy current ──────────────────────────────────────────────────────
  {
    id: 'et-skin-depth',
    language: 'en',
    question: 'How deep do eddy currents actually reach and what sets that depth',
    expect: ['book-et#p3', 'nde-et#et-principles'],
  },
  {
    id: 'et-phase',
    language: 'en',
    question: 'What do the direction and size of a signal on the impedance plane tell me',
    expect: ['book-et#p4', 'nde-et#et-impedance'],
  },
  {
    id: 'et-ar-liftoff',
    language: 'ar',
    question: 'إزاي أفصل تأثير الرفع عن العيب في ملف التيارات الدوامية',
    expect: ['book-et#p4', 'nde-et#et-probes', 'nde-et#et-impedance'],
  },

  // ── Visual ────────────────────────────────────────────────────────────
  {
    id: 'vt-lighting',
    language: 'en',
    question: 'How much light do I need before a visual inspection counts',
    expect: ['book-vt#p1', 'nde-vt#vt-lighting-surface'],
  },
  {
    id: 'vt-hilo',
    language: 'en',
    question: 'How is Hi-Lo measured and why does it matter for fatigue',
    expect: ['book-vt#p3', 'nde-vt#vt-weld-geometry'],
  },

  // ── Materials, welding, codes ─────────────────────────────────────────
  {
    id: 'mat-phases',
    language: 'en',
    question: 'Why does steel change crystal structure with temperature',
    expect: ['book-materials#p1'],
  },
  {
    id: 'mat-hic',
    language: 'en',
    question: 'What causes hydrogen induced cracking in a weld',
    expect: ['book-materials#p4'],
  },
  {
    id: 'mat-ar-pwht',
    language: 'ar',
    question: 'إيه المتغيرات اللي تتحكم في المعالجة الحرارية بعد اللحام',
    expect: ['book-materials#p6'],
  },
  {
    id: 'code-ranking',
    language: 'en',
    question: 'How do ASME, API, AWS and ISO differ in what they govern',
    expect: ['book-intro#p5', 'book-welding-codes#p1', 'book-welding-codes#p2'],
  },
  {
    id: 'code-certification',
    language: 'ar',
    question: 'إيه الفرق بين شهادة الشركة وشهادة ISO 9712',
    expect: ['book-intro#p3'],
  },
  {
    id: 'method-selection',
    language: 'en',
    question: 'Which method finds a surface-breaking crack in aluminium and why not MT',
    expect: ['book-intro#p2', 'book-pt#p1'],
  },

  // ── PAUT / TOFD ───────────────────────────────────────────────────────
  {
    id: 'paut-focal-law',
    language: 'en',
    question: 'How does a phased array steer and focus the beam electronically',
    expect: ['book-paut-tofd#p2'],
  },
  {
    id: 'tofd-tip',
    language: 'en',
    question: 'Why does a crack tip produce a diffraction signal in TOFD',
    expect: ['book-paut-tofd#p4'],
  },

  // ── Uncertainty and measurement ───────────────────────────────────────
  {
    id: 'measurement',
    language: 'en',
    question: 'What is the difference between a reading and the value I report',
    expect: ['nde-physics#phy-measurement-uncertainty', 'book-coating-qaqc#p7'],
  },
  {
    id: 'ar-academy-lesson',
    language: 'ar',
    question: 'إيه الفرق بين NDT وNDE',
    expect: ['book-intro#p1'],
  },
];
