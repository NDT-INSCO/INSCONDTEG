import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MarkdownCanvasRenderer } from '../ai/MarkdownCanvasRenderer';

export type BoardTopic = 'ascan' | 'dac' | 'ut' | 'paut' | 'tofd' | 'welding' | 'rt' | 'mt' | 'pt' | 'vt' | 'pwht' | 'general';
type LessonFocus = 'ascan' | 'dac' | 'ut';
type BoardItem = { id: BoardTopic; ar: string; en: string; questionAr: string; questionEn: string };
type Props = {
  isAr: boolean;
  answer: string;
  lesson: LessonFocus;
  topic?: string;
  isStreaming?: boolean;
  onAsk: (question: string, topic: BoardTopic) => void;
};

export const BOARD_TOPICS: BoardItem[] = [
  { id: 'ascan', ar: 'A-Scan', en: 'A-Scan', questionAr: 'اشرح قراءة A-Scan على السبورة، وحدد النبضة الأولية والصدى والقاعدة الزمنية.', questionEn: 'Teach A-scan reading on the board. Identify the initial pulse, echo and time base.' },
  { id: 'dac', ar: 'منحنى DAC', en: 'DAC curve', questionAr: 'اشرح بناء منحنى DAC ومقارنة ارتفاع الصدى بالمنحنى المرجعي على السبورة.', questionEn: 'Teach DAC construction and compare echo amplitude with the reference curve on the board.' },
  { id: 'ut', ar: 'مسار UT', en: 'UT sound path', questionAr: 'اشرح مسار الموجة فوق الصوتية وزاوية المسبار وانعكاسها داخل قطعة الاختبار على السبورة.', questionEn: 'Explain the ultrasonic sound path, probe angle and reflection inside the test piece on the board.' },
  { id: 'paut', ar: 'PAUT', en: 'PAUT', questionAr: 'اشرح عناصر مسبار PAUT وقوانين التأخير وتوجيه الحزمة والمسح القطاعي على السبورة.', questionEn: 'Explain PAUT array elements, delay laws, beam steering and sectorial scanning on the board.' },
  { id: 'tofd', ar: 'TOFD', en: 'TOFD', questionAr: 'اشرح ترتيب مسباري TOFD والموجة الجانبية وإشارات الحيود من أطراف العيب على السبورة.', questionEn: 'Explain TOFD probe arrangement, lateral wave and tip-diffracted signals on the board.' },
  { id: 'welding', ar: 'WPS / PQR واللحام', en: 'WPS / PQR & welding', questionAr: 'اشرح موضوع اللحام الحالي على السبورة بمقطع وصلة اللحام ومراحل التأهيل والمتغيرات ذات الصلة.', questionEn: 'Explain the current welding topic on the board using a joint sketch and relevant qualification stages.' },
  { id: 'rt', ar: 'الفحص الإشعاعي RT', en: 'Radiography RT', questionAr: 'اشرح ترتيب مصدر الأشعة واللحام والكاشف ومسار الإشعاع على السبورة.', questionEn: 'Explain the radiographic source, weld, detector and radiation path on the board.' },
  { id: 'mt', ar: 'الجسيمات MT', en: 'Magnetic MT', questionAr: 'اشرح المجال المغناطيسي وتسرب الفيض وتجمع الجسيمات عند عدم الاستمرارية على السبورة.', questionEn: 'Explain magnetic field, flux leakage and particle accumulation at a discontinuity on the board.' },
  { id: 'pt', ar: 'السوائل PT', en: 'Penetrant PT', questionAr: 'اشرح مراحل PT: التنظيف والمتغلغل والإزالة والمظهر وقراءة الإشارة على السبورة.', questionEn: 'Explain PT stages: cleaning, penetrant, removal, developer and indication reading on the board.' },
  { id: 'vt', ar: 'الفحص البصري VT', en: 'Visual VT', questionAr: 'اشرح موضع العين والإضاءة والسطح ومناطق فحص اللحام في VT على السبورة.', questionEn: 'Explain viewing position, lighting, surface and weld examination zones for VT on the board.' },
  { id: 'pwht', ar: 'المعالجة PWHT', en: 'PWHT', questionAr: 'اشرح دورة PWHT بمراحل التسخين والثبات والتبريد ومواقع الثرموكبلات على السبورة.', questionEn: 'Explain PWHT heating, soak, cooling and thermocouple placement on the board.' },
  { id: 'general', ar: 'مخطط الشرح العام', en: 'Concept map', questionAr: 'حوّل الشرح الحالي إلى مخطط تعليمي مترابط يوضح المفهوم والآلية والخطوات والتحقق.', questionEn: 'Turn the current explanation into a connected teaching diagram showing concept, mechanism, steps and verification.' },
];

const TOPIC_LABELS: Record<BoardTopic, { ar: string; en: string }> = {
  ascan: { ar: 'قراءة إشارة A-Scan', en: 'A-Scan signal reading' },
  dac: { ar: 'منحنى المسافة والسعة DAC', en: 'Distance Amplitude Correction' },
  ut: { ar: 'مسار الموجة فوق الصوتية', en: 'Ultrasonic sound path' },
  paut: { ar: 'المصفوفة الطورية PAUT', en: 'Phased Array Ultrasonic Testing' },
  tofd: { ar: 'تقنية TOFD والحيود', en: 'TOFD and diffraction' },
  welding: { ar: 'اللحام وتأهيل الإجراءات', en: 'Welding and procedure qualification' },
  rt: { ar: 'الفحص الإشعاعي RT', en: 'Radiographic Testing' },
  mt: { ar: 'الفحص بالجسيمات المغناطيسية MT', en: 'Magnetic Particle Testing' },
  pt: { ar: 'اختبار السوائل المتغلغلة PT', en: 'Liquid Penetrant Testing' },
  vt: { ar: 'الفحص البصري VT', en: 'Visual Testing' },
  pwht: { ar: 'المعالجة الحرارية بعد اللحام PWHT', en: 'Post Weld Heat Treatment' },
  general: { ar: 'مخطط الشرح العلمي', en: 'Scientific concept map' },
};

/** Infer the drawing from the actual question and current lesson, not only from UT words. */
export function inferBoardTopic(value: string): BoardTopic {
  const text = value.toLowerCase();
  if (/\btofd\b|time of flight diffraction|زمن حيود الطيران|الحيود/.test(text)) return 'tofd';
  if (/\bpaut\b|phased[\s-]?array|المصفوفة الطورية|مصفوفة طوري/.test(text)) return 'paut';
  if (/\bpwht\b|post[\s-]?weld heat|المعالجة الحرارية بعد اللحام|المعالجه الحراريه بعد اللحام/.test(text)) return 'pwht';
  if (/\b(?:wps|pqr)\b|welding procedure|procedure qualification|essential variables|welder qualification|لحام|تأهيل إجراءات|تاهيل اجراءات|متغيرات جوهرية/.test(text)) return 'welding';
  if (/\brt\b|radiograph|radiographic|x[\s-]?ray|فحص إشعاعي|فحص اشعاعي|التصوير الإشعاعي/.test(text)) return 'rt';
  if (/\bmt\b|magnetic particle|magnetic testing|جسيمات مغناطيسية|جسيمات مغناطيسيه|الفحص المغناطيسي/.test(text)) return 'mt';
  if (/\bpt\b|penetrant testing|liquid penetrant|dye penetrant|سوائل متغلغلة|سوائل متغلغله|السائل المتغلغل/.test(text)) return 'pt';
  if (/\bvt\b|visual testing|visual inspection|الفحص البصري|الفحص الظاهري/.test(text)) return 'vt';
  if (/\bdac\b|distance amplitude correction|منحنى dac|منحنى المسافة والسعة/.test(text)) return 'dac';
  if (/\ba[\s-]?scan\b|ascan|قراءة الإشارة|قراءة الاشاره/.test(text)) return 'ascan';
  if (/\but\b|ultrasonic|ultrasound|sound path|angle beam|الموجات فوق الصوتية|الموجات فوق الصوتيه|مسار الموجة/.test(text)) return 'ut';
  return 'general';
}

/** Keep the current teaching point readable while the tutor streams its response. */
export function deriveExplanationSteps(answer: string): string[] {
  const clean = answer.replace(/\r\n?/g, '\n').replace(/^#{1,6}\s*/gm, '').replace(/\*\*/g, '').trim();
  if (!clean) return [];
  const blocks = clean.split(/\n{2,}/).map(item => item.trim()).filter(Boolean);
  const lines = blocks.flatMap(block => {
    const rows = block.split('\n')
      .map(item => item.replace(/^\s*(?:[-*•]|\d+[.)、])\s*/, '').trim())
      .filter(Boolean);
    if (rows.length > 1) return rows;
    const line = rows[0] ?? block;
    const sentences = line.split(/(?<=[.!?؟])\s+(?=[\p{L}\d])/u).map(item => item.trim()).filter(Boolean);
    if (sentences.length > 1) return sentences;
    const clauses = line.split(/\s*[؛;]\s*/).map(item => item.trim()).filter(Boolean);
    return clauses.length > 1 ? clauses : [line];
  });
  const stages: string[] = [];
  for (const line of lines) {
    if (line.length > 520) {
      for (let offset = 0; offset < line.length; offset += 440) stages.push(line.slice(offset, offset + 440).trim());
    } else stages.push(line);
  }
  return stages.slice(0, 12);
}

export const VirtualEngineerClassroomBoard: React.FC<Props> = ({
  isAr, answer, lesson, topic = '', isStreaming = false, onAsk,
}) => {
  const fromQuestion = inferBoardTopic(topic);
  const fromAnswer = inferBoardTopic(answer);
  const automaticTopic = fromQuestion !== 'general' ? fromQuestion : fromAnswer !== 'general' ? fromAnswer : lesson;
  const [manualTopic, setManualTopic] = useState<BoardTopic | null>(null);
  const active = manualTopic ?? automaticTopic;
  const selected = BOARD_TOPICS.find(item => item.id === active) ?? BOARD_TOPICS[BOARD_TOPICS.length - 1]!;
  const [gain, setGain] = useState(65);
  const [depth, setDepth] = useState(58);
  const [showGrid, setShowGrid] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);
  const previousStepCount = useRef(0);
  const lessonSteps = useMemo(() => deriveExplanationSteps(answer), [answer]);

  useEffect(() => {
    setManualTopic(null);
    setStepIndex(0);
    previousStepCount.current = 0;
  }, [topic]);

  useEffect(() => {
    const followingLiveEdge = previousStepCount.current === 0 || stepIndex >= previousStepCount.current - 1;
    if (followingLiveEdge || stepIndex >= lessonSteps.length) {
      setStepIndex(Math.max(0, lessonSteps.length - 1));
    }
    previousStepCount.current = lessonSteps.length;
  }, [lessonSteps.length, stepIndex]);

  const currentStep = lessonSteps[stepIndex] ?? '';
  const progress = lessonSteps.length ? (stepIndex + 1) / lessonSteps.length : 0;
  const pulseHeight = 28 + gain * 1.12;
  const echoX = 100 + depth * 2.2;
  const reflectionX = 130 + depth * 2.1;
  const reflectionY = 78 + depth * 0.72;
  const dacMarkerX = 30 + depth * 3.4;
  const dacMarkerY = 42 + (100 - gain) * 0.35 + depth * 0.45;
  const askForTopic = (id: BoardTopic) => {
    const item = BOARD_TOPICS.find(entry => entry.id === id) ?? BOARD_TOPICS[BOARD_TOPICS.length - 1]!;
    onAsk(isAr ? item.questionAr : item.questionEn, id);
  };

  const diagram = (() => {
    switch (active) {
      case 'ascan':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr ? 'مخطط A-Scan' : 'A-Scan diagram'}>
          {showGrid && <defs><pattern id="ve-board-grid-a" width="25" height="20" patternUnits="userSpaceOnUse"><path d="M25 0H0V20" fill="none" stroke="#c9d9d4"/></pattern></defs>}
          {showGrid && <rect x="18" y="12" width="360" height="155" fill="url(#ve-board-grid-a)"/>}
          <path d={'M24 166 L48 166 L58 166 L66 ' + (166-pulseHeight) + ' L75 166 L' + (echoX-12) + ' 166 L' + echoX + ' ' + (166-pulseHeight*.68) + ' L' + (echoX+12) + ' 166 L376 166'} fill="none" stroke="#078b80" strokeWidth="4" strokeLinejoin="round"/>
          <path d="M24 166H378" stroke="#526b68" strokeWidth="1.5"/>
          <path d={'M66 22V176 M' + echoX + ' 40V176'} stroke="#d18b32" strokeDasharray="5 5" strokeWidth="2"/>
          {showLabels && <g fill="#98651f" fontSize="11" fontWeight="700"><text x="36" y="18">{isAr?'النبضة الأولية':'Initial pulse'}</text><text x="230" y="35">{isAr?'الصدى':'Echo'}</text><text x="292" y="194">{isAr?'الزمن ←':'Time →'}</text></g>}
        </svg>;
      case 'dac':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr ? 'منحنى DAC' : 'DAC reference curve'}>
          {showGrid && <defs><pattern id="ve-board-grid-d" width="25" height="20" patternUnits="userSpaceOnUse"><path d="M25 0H0V20" fill="none" stroke="#c9d9d4"/></pattern></defs>}
          {showGrid && <rect x="18" y="12" width="360" height="155" fill="url(#ve-board-grid-d)"/>}
          <path d="M24 166H378M24 166V14" stroke="#526b68" strokeWidth="1.5"/>
          <path d={'M30 ' + (42+(100-gain)*.35) + ' Q105 55 160 85 T370 145'} fill="none" stroke="#078b80" strokeWidth="4"/>
          <path d={'M' + dacMarkerX + ' 24V166'} stroke="#d18b32" strokeWidth="2" strokeDasharray="5 4"/>
          <circle cx={dacMarkerX} cy={dacMarkerY} r="5" fill="#d18b32" stroke="#fff" strokeWidth="2"/>
          <path d={'M30 ' + (68+(100-gain)*.3) + ' Q105 80 160 110 T370 162'} fill="none" stroke="#d18b32" strokeWidth="2.5" strokeDasharray="6 5"/>
          {showLabels && <g fill="#98651f" fontSize="11" fontWeight="700"><text x="34" y="20">DAC</text><text x="275" y="190">{isAr?'المسافة / الزمن':'Sound path / time'}</text><text x="35" y="184">{isAr?'السعة':'Amplitude'}</text></g>}
        </svg>;
      case 'ut':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr ? 'مسار الموجة فوق الصوتية' : 'UT sound path'}>
          <rect x="24" y="50" width="352" height="112" rx="4" fill="#dce8e2" stroke="#78938b" strokeWidth="2"/>
          <path d={'M45 50L110 50L' + reflectionX + ' ' + reflectionY + 'L300 162'} fill="none" stroke="#078b80" strokeWidth={2 + gain/35} strokeLinecap="round"/>
          <path d={'M45 50L110 50L' + reflectionX + ' ' + reflectionY} fill="none" stroke="#078b80" strokeWidth="3" strokeDasharray="6 5"/>
          <path d="M50 38L95 38L108 50" fill="none" stroke="#d18b32" strokeWidth="5" strokeLinecap="round"/>
          {showLabels && <g fill="#355d55" fontSize="11" fontWeight="700"><text x="32" y="24">{isAr?'المسبار':'Probe'}</text><text x="235" y="70">{isAr?'انعكاس':'Reflection'}</text><text x="125" y="94">{isAr?'مسار الموجة':'Sound path'}</text></g>}
        </svg>;
      case 'paut':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr?'توجيه حزمة PAUT':'PAUT beam steering'}>
          <rect x="28" y="80" width="344" height="100" rx="5" fill="#e5eee8" stroke="#78938b" strokeWidth="2"/>
          <rect x="78" y="48" width="110" height="20" rx="4" fill="#294c62"/>
          {Array.from({length:10},(_,i)=><rect key={i} x={84+i*10} y="50" width="6" height="16" rx="1" fill={i<Math.max(1,Math.round(progress*10))?'#f0b44c':'#b7c9c8'}/>)}
          <path d="M80 70L235 175L310 80Z" fill="#62b9a5" opacity=".24"/>
          <path d="M80 70L235 175M105 70L265 175M130 70L290 175M155 70L315 175M180 70L340 175" stroke="#078b80" strokeWidth="2"/>
          {showLabels && <g fill="#355d55" fontSize="11" fontWeight="700"><text x="75" y="34">{isAr?'عناصر المصفوفة':'Array elements'}</text><text x="245" y="194">{isAr?'توجيه الحزمة':'Steered beam'}</text></g>}
        </svg>;
      case 'tofd':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr?'ترتيب مسباري TOFD':'TOFD probe arrangement'}>
          <rect x="24" y="58" width="352" height="118" rx="4" fill="#e5eee8" stroke="#78938b" strokeWidth="2"/>
          <rect x="84" y="38" width="48" height="24" rx="4" fill="#294c62"/><rect x="270" y="38" width="48" height="24" rx="4" fill="#294c62"/>
          <path d="M108 62H292" stroke="#d18b32" strokeWidth="2.5" strokeDasharray="5 4"/>
          <path d="M108 62L201 150L292 62" fill="none" stroke="#078b80" strokeWidth="2.5"/>
          <path d="M201 150L211 125L221 150" stroke="#bd654f" strokeWidth="4" fill="none"/>
          {showLabels && <g fill="#355d55" fontSize="11" fontWeight="700"><text x="75" y="25">{isAr?'مرسل':'Transmitter'}</text><text x="260" y="25">{isAr?'مستقبل':'Receiver'}</text><text x="220" y="142">{isAr?'طرف العيب':'Defect tip'}</text><text x="146" y="82">{isAr?'الموجة الجانبية':'Lateral wave'}</text></g>}
        </svg>;
      case 'welding':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr?'مقطع تعليمي لوصلة لحام':'Weld joint teaching cross-section'}>
          <path d="M28 70H154L184 112L154 158H28Z" fill="#d5e2de" stroke="#78938b" strokeWidth="2"/>
          <path d="M372 70H246L216 112L246 158H372Z" fill="#d5e2de" stroke="#78938b" strokeWidth="2"/>
          <path d="M154 70L200 112L246 70L216 112L200 143L184 112Z" fill="#e7b85b" stroke="#9a6b27" strokeWidth="2"/>
          <path d="M184 112L200 143L216 112" fill="none" stroke="#8b5731" strokeWidth="3"/>
          <ellipse cx="200" cy="132" rx="11" ry="8" fill="#b96e38" opacity={progress >= 0.25 ? 1 : 0.15}/>
          <ellipse cx="200" cy="113" rx="15" ry="8" fill="#d49a45" opacity={progress >= 0.5 ? 1 : 0.15}/>
          <ellipse cx="200" cy="94" rx="20" ry="7" fill="#e3b967" opacity={progress >= 0.75 ? 1 : 0.15}/>
          <path d="M179 80Q200 68 221 80" stroke="#8b5731" strokeWidth="4" fill="none" opacity={progress >= 1 ? 1 : 0.18}/>
          {showLabels && <g fill="#355d55" fontSize="11" fontWeight="700"><text x="42" y="55">{isAr?'المعدن الأساسي':'Base metal'}</text><text x="270" y="55">{isAr?'المعدن الأساسي':'Base metal'}</text><text x="165" y="183">{isAr?'معدن اللحام':'Weld metal'}</text><text x="12" y="198">{isAr?'رسم تعليمي فقط':'Illustrative sketch only'}</text></g>}
        </svg>;
      case 'rt':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr?'ترتيب الفحص الإشعاعي':'Radiography arrangement'}>
          <circle cx="200" cy="28" r="17" fill="#d89a42" stroke="#95642b" strokeWidth="2"/>
          <path d="M200 45L88 145M200 45L312 145M200 45V145" stroke="#d89a42" strokeWidth="2" strokeDasharray="6 4" opacity={progress >= 0.25 ? 1 : 0.25}/>
          <rect x="42" y="92" width="316" height="42" rx="5" fill="#dce8e2" stroke="#78938b" strokeWidth="2"/>
          <rect x="188" y="92" width="24" height="42" fill="#e6b85d" stroke="#95642b" strokeWidth="1.5"/>
          <rect x="42" y="150" width="316" height="12" rx="3" fill="#294c62"/>
          {showLabels && <g fill="#355d55" fontSize="11" fontWeight="700"><text x="216" y="28">{isAr?'المصدر':'Source'}</text><text x="214" y="118">{isAr?'اللحام':'Weld'}</text><text x="142" y="181">{isAr?'الكاشف / الفيلم':'Detector / film'}</text></g>}
        </svg>;
      case 'mt':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr?'المجال المغناطيسي':'Magnetic field and indication'}>
          <rect x="36" y="106" width="328" height="48" rx="5" fill="#dce8e2" stroke="#78938b" strokeWidth="2"/>
          <path d="M72 104V55Q72 25 102 25H298Q328 25 328 55V104" fill="none" stroke="#294c62" strokeWidth="13" strokeLinecap="round"/>
          {Array.from({length:9},(_,i)=><path key={i} d={'M'+(92+i*27)+' 42Q'+(120+i*22)+' 8 '+(146+i*17)+' 42'} fill="none" stroke="#078b80" strokeWidth="1.8"/>)}
          <path d="M192 106L200 82L208 106" stroke="#bd654f" strokeWidth="4" fill="none"/>
          {Array.from({length:7},(_,i)=><circle key={i} cx={188+i*4} cy={78-(i%2)*8} r="2.6" fill="#d18b32"/>)}
          {showLabels && <g fill="#355d55" fontSize="11" fontWeight="700"><text x="22" y="18">{isAr?'يوك مغناطيسي':'Magnetic yoke'}</text><text x="214" y="76">{isAr?'تجمع الجسيمات':'Particle indication'}</text></g>}
        </svg>;
      case 'pt':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr?'مراحل اختبار PT':'PT process stages'}>
          {['1','2','3','4'].map((n,i)=><g key={n}><rect x={18+i*96} y="48" width="82" height="92" rx="7" fill={i===Math.min(3,Math.floor(progress*4))?'#d4eee3':'#eef4ee'} stroke={i===Math.min(3,Math.floor(progress*4))?'#078b70':'#9fb5aa'} strokeWidth="2"/><circle cx={59+i*96} cy="79" r="17" fill={i===Math.min(3,Math.floor(progress*4))?'#078b70':'#7d9b8c'}/><text x={59+i*96} y="84" fill="#fff" textAnchor="middle" fontSize="12" fontWeight="700">{n}</text><text x={59+i*96} y="116" fill="#355d55" textAnchor="middle" fontSize="10">{(isAr?['تنظيف','متغلغل','مظهر','تقييم']:['Clean','Penetrant','Developer','Evaluate'])[i]}</text></g>)}
        </svg>;
      case 'vt':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr?'زاوية الرؤية والإضاءة':'Viewing angle and illumination'}>
          <path d="M35 148H365" stroke="#78938b" strokeWidth="12" strokeLinecap="round"/>
          <path d="M175 148L200 116L225 148" fill="#dcae56" stroke="#95642b" strokeWidth="2"/>
          <path d="M78 46Q200 -8 322 46Q200 102 78 46Z" fill="#e3f0e8" stroke="#078b80" strokeWidth="2"/>
          <circle cx="200" cy="46" r="17" fill="#294c62"/><circle cx="200" cy="46" r="7" fill="#fff"/>
          <path d="M200 68V112M90 56L160 130M310 56L240 130" stroke="#d89a42" strokeWidth="2" strokeDasharray="5 4"/>
          {showLabels && <g fill="#355d55" fontSize="11" fontWeight="700"><text x="22" y="25">{isAr?'خط الرؤية':'Line of sight'}</text><text x="254" y="184">{isAr?'سطح اللحام':'Weld surface'}</text></g>}
        </svg>;
      case 'pwht':
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr?'دورة حرارية توضيحية':'Illustrative PWHT temperature cycle'}>
          <path d="M34 22V166H372" stroke="#78938b" strokeWidth="2" fill="none"/>
          <path d="M42 150L116 48L230 48L330 150" fill="none" stroke="#078b80" strokeWidth="4"/>
          <circle cx={progress < 0.34 ? 78 : progress < 0.67 ? 172 : 282} cy={progress < 0.34 ? 100 : 48} r="7" fill="#d89a42" stroke="#fff" strokeWidth="2"/>
          <path d="M116 48V166M230 48V166" stroke="#d89a42" strokeWidth="2" strokeDasharray="5 4"/>
          <path d="M120 56H225" stroke="#d89a42" strokeWidth="5" strokeLinecap="round"/>
          {showLabels && <g fill="#355d55" fontSize="11" fontWeight="700"><text x="50" y="184">{isAr?'زمن':'Time'}</text><text x="8" y="18">{isAr?'حرارة':'Temp.'}</text><text x="65" y="40">{isAr?'تسخين':'Ramp'}</text><text x="145" y="35">{isAr?'ثبات':'Soak'}</text><text x="285" y="40">{isAr?'تبريد':'Cool'}</text></g>}
        </svg>;
      default:
        return <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr?'مخطط المفهوم والآلية والتحقق':'Concept, mechanism and verification map'}>
          <rect x="12" y="65" width="88" height="64" rx="8" fill="#dceee6" stroke="#078b80" strokeWidth="2"/><rect x="155" y="65" width="90" height="64" rx="8" fill="#e5edf4" stroke="#527b94" strokeWidth="2"/><rect x="300" y="65" width="88" height="64" rx="8" fill="#f7ecd6" stroke="#bd8a35" strokeWidth="2"/>
          <path d="M100 97H155M245 97H300" stroke="#78938b" strokeWidth="3" strokeDasharray="5 4"/>
          {showLabels && <g fill="#355d55" fontSize="11" fontWeight="700" textAnchor="middle"><text x="56" y="91">{isAr?'المفهوم':'Concept'}</text><text x="56" y="108">{isAr?'ما هو؟':'What?'}</text><text x="200" y="91">{isAr?'الآلية':'Mechanism'}</text><text x="200" y="108">{isAr?'كيف؟':'How?'}</text><text x="344" y="91">{isAr?'التحقق':'Verify'}</text><text x="344" y="108">{isAr?'الدليل':'Evidence'}</text></g>}
        </svg>;
    }
  })();

  return <section className="ve-smart-classroom" aria-label={isAr ? 'سبورة الشرح التفاعلية' : 'Interactive teaching board'} data-testid="ve-live-board" data-board-topic={active}>
    <div className="ve-smart-board">
      <header className="ve-smart-board-head">
        <div><span className="ve-live-dot" /> INSCO NDT · {isAr ? 'سبورة شرح متزامنة' : 'LIVE TEACHING BOARD'}</div>
        <span className={isStreaming ? 'is-updating' : ''} data-testid="ve-board-sync-status">{isStreaming ? (isAr ? 'تتحدث مع الشرح' : 'SYNCING WITH EXPLANATION') : (isAr ? 'متزامنة' : 'IN SYNC')}</span>
      </header>
      <nav className="ve-board-tabs" aria-label={isAr ? 'موضوعات السبورة' : 'Board topics'}>
        {BOARD_TOPICS.map(item => <button key={item.id} type="button" data-testid={'ve-board-tab-' + item.id} className={active === item.id ? 'is-active' : ''} aria-pressed={active === item.id} onClick={() => { setManualTopic(item.id); askForTopic(item.id); }}>
          {isAr ? item.ar : item.en}
        </button>)}
      </nav>
      <div className="ve-board-stage" data-testid="ve-board-stage">
        <div className="ve-board-stage-title">
          <strong>{isAr ? TOPIC_LABELS[active].ar : TOPIC_LABELS[active].en}</strong>
          <small aria-live="polite">{lessonSteps.length ? (isAr ? 'المرحلة ' + (stepIndex+1) + ' من ' + lessonSteps.length : 'Step ' + (stepIndex+1) + ' of ' + lessonSteps.length) : (isStreaming ? (isAr ? 'جارٍ تجهيز المحتوى...' : 'Preparing the board...') : (isAr ? 'اختر موضوعًا أو ابدأ سؤالًا' : 'Choose a topic or ask a question'))}</small>
        </div>
        {diagram}
        <div className="ve-board-stage-copy" data-testid="ve-board-stage-copy" aria-live="polite">
          <span>{lessonSteps.length ? (isAr ? 'المرحلة النشطة من الشرح' : 'ACTIVE EXPLANATION STAGE') : (isAr ? 'بانتظار شرح المهندس' : 'WAITING FOR THE ENGINEER')}</span>
          <div className="ve-board-step-markdown">
            <MarkdownCanvasRenderer
              content={currentStep || (isAr ? 'ستظهر هنا نقاط الشرح بالتتابع، وسيتغير المخطط حسب موضوع الدرس.' : 'Explanation points appear here in sequence and the diagram follows the current topic.')}
              isAr={isAr}
            />
          </div>
        </div>
      </div>
      {['ascan','dac','ut','paut','tofd'].includes(active) && <div className="ve-board-controls">
        <label>{isAr ? 'الكسب التوضيحي' : 'Illustrative gain'} <output>{gain}%</output><input aria-label={isAr ? 'تحكم الكسب' : 'Gain control'} type="range" min="10" max="100" value={gain} onChange={event => setGain(Number(event.target.value))}/></label>
        <label>{isAr ? 'موضع الصدى / العمق' : 'Echo position / depth'} <output>{depth}%</output><input aria-label={isAr ? 'تحكم موضع الصدى' : 'Echo position control'} type="range" min="20" max="90" value={depth} onChange={event => setDepth(Number(event.target.value))}/></label>
      </div>}
      <div className="ve-board-toggles">
        <button type="button" aria-pressed={showGrid} onClick={() => setShowGrid(value => !value)}>{isAr ? 'الشبكة' : 'Grid'} {showGrid ? '✓' : '○'}</button>
        <button type="button" aria-pressed={showLabels} onClick={() => setShowLabels(value => !value)}>{isAr ? 'التسميات' : 'Labels'} {showLabels ? '✓' : '○'}</button>
      </div>
      <footer className="ve-board-live-note">
        <div className="ve-board-live-heading"><span>{isAr ? 'تسلسل الشرح' : 'EXPLANATION SEQUENCE'}</span><small>{lessonSteps.length ? (isAr ? 'تم عرض ' + (stepIndex+1) + ' من ' + lessonSteps.length : (stepIndex+1) + ' / ' + lessonSteps.length + ' shown') : (isAr ? 'بانتظار نص الشرح' : 'Waiting for explanation')}</small></div>
        {lessonSteps.length > 0 && <div className="ve-board-progress" role="progressbar" aria-valuemin={0} aria-valuemax={lessonSteps.length} aria-valuenow={stepIndex+1}><span style={{ width: (progress*100) + '%' }}/></div>}
        <div data-testid="ve-board-current-step" className="ve-board-step-markdown">
          <MarkdownCanvasRenderer
            content={currentStep || (isAr ? 'عندما يبدأ المهندس في الشرح ستظهر النقاط هنا تلقائيًا.' : 'As the engineer explains, each teaching point appears automatically.')}
            isAr={isAr}
          />
        </div>
        {lessonSteps.length > 1 && <div className="ve-board-step-nav">
          <button type="button" data-testid="ve-board-previous" disabled={stepIndex <= 0} onClick={() => setStepIndex(index => Math.max(0,index-1))}>{isAr ? 'المرحلة السابقة' : 'Previous step'}</button>
          <button type="button" data-testid="ve-board-next" disabled={stepIndex >= lessonSteps.length-1} onClick={() => setStepIndex(index => Math.min(lessonSteps.length-1,index+1))}>{isAr ? 'المرحلة التالية' : 'Next step'}</button>
        </div>}
        <button className="ve-board-explain" type="button" onClick={() => onAsk(
          ['ascan','dac','ut','paut','tofd'].includes(active)
            ? (isAr
                ? 'اشرح لي على السبورة تأثير كسب ' + gain + '% وموضع الصدى ' + depth + '% على قراءة الإشارة، واذكر أن هذه قيم توضيحية وليست إعدادات فحص معتمدة.'
                : 'Explain on the board how gain ' + gain + '% and echo position ' + depth + '% affect the signal. Clarify these are illustrative values, not approved inspection settings.')
            : (isAr
                ? 'اشرح المرحلة المعروضة على السبورة واربطها بالرسم: ' + (currentStep || selected.ar)
                : 'Explain the active board stage and connect it to the diagram: ' + (currentStep || selected.en)),
          active
        )}>{isAr ? 'اشرح المرحلة المعروضة' : (['ascan','dac','ut'].includes(active) ? 'Explain these settings' : 'Explain active stage')}</button>
      </footer>
      <small className="ve-board-safety-note">{isAr ? 'الرسومات تخطيطية للتعليم فقط وليست مخططات تنفيذية أو إعدادات فحص معتمدة.' : 'Diagrams are instructional schematics, not construction drawings or approved inspection settings.'}</small>
    </div>
  </section>;
};
