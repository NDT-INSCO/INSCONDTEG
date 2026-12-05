import React, { useEffect, useMemo, useState } from 'react';

type LessonFocus = 'ascan' | 'dac' | 'ut';
type Props = {
  isAr: boolean;
  answer: string;
  lesson: LessonFocus;
  onAsk: (question: string, focus: LessonFocus) => void;
};

const topics: Array<{ id: LessonFocus; ar: string; en: string; questionAr: string; questionEn: string }> = [
  { id: 'ascan', ar: 'قراءة A-Scan', en: 'Read A-Scan', questionAr: 'اشرح قراءة إشارة A-Scan على السبورة خطوة بخطوة، وحدد النبضة الأولية والصدى والقاعدة الزمنية.', questionEn: 'Teach me to read this A-scan step by step on the board. Identify the initial pulse, echo and time base.' },
  { id: 'dac', ar: 'منحنى DAC', en: 'DAC curve', questionAr: 'اشرح بناء منحنى DAC على السبورة وكيف نقارن ارتفاع الصدى بالمنحنى المرجعي.', questionEn: 'Teach DAC construction on the board and show how echo amplitude is compared with the reference curve.' },
  { id: 'ut', ar: 'مسار الموجة', en: 'Sound path', questionAr: 'اشرح مسار الموجة فوق الصوتية وزاوية المسبار وانعكاسها داخل قطعة الاختبار على السبورة.', questionEn: 'Explain the ultrasonic sound path, probe angle and reflection inside the test piece on the board.' },
];

export const VirtualEngineerClassroomBoard: React.FC<Props> = ({ isAr, answer, lesson, onAsk }) => {
  const [active, setActive] = useState<LessonFocus>(lesson);
  const [gain, setGain] = useState(65);
  const [depth, setDepth] = useState(58);
  const [showGrid, setShowGrid] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  useEffect(() => setActive(lesson), [lesson]);
  const selected = topics.find(item => item.id === active) ?? topics[0]!;
  const lessonSteps = useMemo(() => answer.split(/\n+/).map(part => part.trim()).filter(Boolean), [answer]);
  const [stepIndex, setStepIndex] = useState(0);
  useEffect(() => setStepIndex(Math.max(0, lessonSteps.length - 1)), [lessonSteps.length]);
  const currentStep = lessonSteps[stepIndex] ?? '';
  const pulseHeight = 28 + gain * 1.12;
  const echoX = 100 + depth * 2.2;
  const reflectionX = 130 + depth * 2.1;
  const reflectionY = 78 + depth * 0.72;
  const dacMarkerX = 30 + depth * 3.4;
  const dacMarkerY = 42 + (100 - gain) * 0.35 + depth * 0.45;
  const boardQuestion = (topic: typeof topics[number]) => onAsk(isAr ? topic.questionAr : topic.questionEn, topic.id);

  return <section className="ve-smart-classroom" aria-label={isAr ? 'سبورة المحاضرة التفاعلية' : 'Interactive lecture board'}>
    <div className="ve-smart-board">
      <header className="ve-smart-board-head">
        <div><span className="ve-live-dot" /> INSCO NDT · {isAr ? 'سبورة المحاضرة' : 'LECTURE BOARD'}</div>
        <span>{isAr ? 'شرح مباشر' : 'LIVE LESSON'}</span>
      </header>
      <nav className="ve-board-tabs" aria-label={isAr ? 'موضوعات السبورة' : 'Board topics'}>
        {topics.map(topic => <button key={topic.id} type="button" className={active === topic.id ? 'is-active' : ''} aria-pressed={active === topic.id} onClick={() => { setActive(topic.id); boardQuestion(topic); }}>
          {isAr ? topic.ar : topic.en}
        </button>)}
      </nav>
      <div className="ve-board-stage">
        <div className="ve-board-stage-title">
          <strong>{isAr ? selected.ar : selected.en}</strong>
          <small aria-live="polite">{lessonSteps.length ? (isAr ? `الخطوة ${stepIndex + 1} من ${lessonSteps.length}` : `Step ${stepIndex + 1} of ${lessonSteps.length}`) : (isAr ? 'اضغط على أي عنصر لطلب شرحه' : 'Select an element to explore it')}</small>
        </div>
        {active === 'ascan' && <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr ? 'رسم A-Scan تفاعلي' : 'Interactive A-scan diagram'}>
          {showGrid && <defs><pattern id="ve-smart-grid-a" width="25" height="20" patternUnits="userSpaceOnUse"><path d="M25 0H0V20" fill="none" stroke="#c9d9d4" strokeWidth="1"/></pattern></defs>}
          {showGrid && <rect x="18" y="12" width="360" height="155" fill="url(#ve-smart-grid-a)"/>}
          <path d={`M24 166 L48 166 L58 166 L66 ${166-pulseHeight} L75 166 L${echoX-12} 166 L${echoX} ${166-pulseHeight*.68} L${echoX+12} 166 L376 166`} fill="none" stroke="#078b80" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
          <path d="M24 166H378" stroke="#526b68" strokeWidth="1.5"/>
          <path d={`M66 22V176 M${echoX} 40V176`} stroke="#d18b32" strokeDasharray="5 5" strokeWidth="2"/>
          {showLabels && <g fill="#98651f" fontSize="11" fontWeight="700"><text x="36" y="18">{isAr ? 'النبضة' : 'Initial pulse'}</text><text x={Math.min(echoX+5,300)} y="35">{isAr ? 'الصدى' : 'Echo'}</text><text x="292" y="194">{isAr ? 'الزمن ←' : 'Time →'}</text></g>}
        </svg>}
        {active === 'dac' && <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr ? 'منحنى DAC' : 'DAC reference curve'}>
          {showGrid && <defs><pattern id="ve-smart-grid-d" width="25" height="20" patternUnits="userSpaceOnUse"><path d="M25 0H0V20" fill="none" stroke="#c9d9d4" strokeWidth="1"/></pattern></defs>}
          {showGrid && <rect x="18" y="12" width="360" height="155" fill="url(#ve-smart-grid-d)"/>}
          <path d="M24 166H378M24 166V14" stroke="#526b68" strokeWidth="1.5"/>
          <path d={`M30 ${42+(100-gain)*.35} Q105 55 160 85 T370 145`} fill="none" stroke="#078b80" strokeWidth="4"/>
          <path d={`M${dacMarkerX} 24V166`} stroke="#d18b32" strokeWidth="2" strokeDasharray="5 4"/>
          <circle cx={dacMarkerX} cy={dacMarkerY} r="5" fill="#d18b32" stroke="#fff" strokeWidth="2"/>
          <path d={`M30 ${68+(100-gain)*.3} Q105 80 160 110 T370 162`} fill="none" stroke="#d18b32" strokeWidth="2.5" strokeDasharray="6 5"/>
          {showLabels && <g fill="#98651f" fontSize="11" fontWeight="700"><text x="34" y="20">DAC</text><text x="275" y="190">{isAr ? 'المسافة / الزمن' : 'Sound path / time'}</text><text x="35" y="184">{isAr ? 'السعة' : 'Amplitude'}</text></g>}
        </svg>}
        {active === 'ut' && <svg className="ve-board-diagram" viewBox="0 0 400 205" role="img" aria-label={isAr ? 'مسار الموجة داخل قطعة الاختبار' : 'Ultrasonic sound path'}>
          <rect x="24" y="50" width="352" height="112" rx="4" fill="#dce8e2" stroke="#78938b" strokeWidth="2"/>
          <path d={`M45 50L110 50L${reflectionX} ${reflectionY}L300 162`} fill="none" stroke="#078b80" strokeWidth={2 + gain / 35} strokeLinecap="round"/>
          <path d={`M45 50L110 50L${reflectionX} ${reflectionY}`} fill="none" stroke="#078b80" strokeWidth="3" strokeDasharray="6 5"/>
          <path d="M50 38L95 38L108 50" fill="none" stroke="#d18b32" strokeWidth="5" strokeLinecap="round"/>
          <path d={`M${reflectionX} ${reflectionY}l22 -19`} stroke="#d18b32" strokeWidth="3"/>
          {showLabels && <g fill="#355d55" fontSize="11" fontWeight="700"><text x="32" y="24">{isAr ? 'المسبار' : 'Probe'}</text><text x={Math.min(reflectionX + 8, 300)} y={Math.max(reflectionY - 12, 65)}>{isAr ? 'انعكاس' : 'Reflection'}</text><text x="125" y="94">{isAr ? 'مسار الموجة' : 'Sound path'}</text></g>}
        </svg>}
      </div>
      <div className="ve-board-controls">
        <label>{isAr ? 'الكسب' : 'Gain'} <output>{gain}%</output><input aria-label={isAr ? 'تحكم الكسب' : 'Gain control'} type="range" min="10" max="100" value={gain} onChange={event => setGain(Number(event.target.value))}/></label>
        <label>{isAr ? 'موضع الصدى' : 'Echo position'} <output>{depth}%</output><input aria-label={isAr ? 'تحكم موضع الصدى' : 'Echo position control'} type="range" min="20" max="90" value={depth} onChange={event => setDepth(Number(event.target.value))}/></label>
        <div className="ve-board-toggles">
          <button type="button" aria-pressed={showGrid} onClick={() => setShowGrid(value => !value)}>{isAr ? 'الشبكة' : 'Grid'} {showGrid ? '✓' : '○'}</button>
          <button type="button" aria-pressed={showLabels} onClick={() => setShowLabels(value => !value)}>{isAr ? 'التسميات' : 'Labels'} {showLabels ? '✓' : '○'}</button>
        </div>
        <button className="ve-board-explain" type="button" onClick={() => onAsk(isAr ? `اشرح لي على السبورة تأثير كسب ${gain}% وموضع الصدى ${depth}% على قراءة الإشارة، واذكر أن هذه قيم توضيحية وليست إعدادات فحص معتمدة.` : `Explain on the board how gain ${gain}% and echo position ${depth}% affect the signal. Clarify these are illustrative values, not approved inspection settings.`, active)}>{isAr ? 'اشرح الإعدادات الحالية' : 'Explain these settings'}</button>
      </div>
      <footer className="ve-board-live-note">
        <span>{isAr ? 'خطوات الشرح المرتبطة بالسبورة' : 'BOARD EXPLANATION STEPS'}</span>
        <p aria-live="polite">{currentStep || (isAr ? 'اختَر موضوعًا من الأعلى وسيشرح الدكتور عليه مباشرة.' : 'Choose a topic above and the professor will teach it here.')}</p>
        {lessonSteps.length > 1 && <div className="ve-board-step-nav">
          <button type="button" disabled={stepIndex <= 0} onClick={() => setStepIndex(index => Math.max(0, index - 1))}>{isAr ? 'الخطوة السابقة' : 'Previous step'}</button>
          <button type="button" disabled={stepIndex >= lessonSteps.length - 1} onClick={() => setStepIndex(index => Math.min(lessonSteps.length - 1, index + 1))}>{isAr ? 'الخطوة التالية' : 'Next step'}</button>
        </div>}
      </footer>
    </div>
  </section>;
};
