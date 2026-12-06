import React, { useState } from 'react';
import { Activity, ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, ShieldAlert, Target } from 'lucide-react';
import type { Language } from '../../types';

interface EngineeringMissionControlProps {
  language: Language;
  onOpenHash: (hash: string) => void;
}

const STAGES = [
  {
    id: 'hold-point',
    ar: {
      title: 'إشارة غير مقبولة مبدئيًا في لحام خط أنابيب',
      prompt: 'أثناء فحص UT ظهر مؤشر خطي يتجاوز مستوى التسجيل المحدد في الإجراء. ما أول تصرف مهني؟',
      choices: [
        { id: 'accept', label: 'قبول اللحام لأن المؤشر قد يكون هندسة عاكسة', correct: false, feedback: 'لا يجوز افتراض أن المؤشر هندسي أو قبوله دون تحقق موثق ومقارنة بمعايير القبول المعتمدة.' },
        { id: 'hold', label: 'إيقاف قرار القبول، حفظ البيانات، والتحقق وفق الإجراء وإبلاغ المسؤول', correct: true, feedback: 'صحيح. تعامل مع المؤشر كحالة تحتاج تقييمًا، واحفظ الأدلة ولا تصدر قرار قبول/رفض خارج صلاحيتك.' },
        { id: 'repair', label: 'طلب الإصلاح فورًا قبل مراجعة التسجيلات', correct: false, feedback: 'الإصلاح قرار تصرف هندسي/تعاقدي بعد التقييم. ابدأ بحفظ الأدلة والتحقق والإبلاغ.' },
      ],
    },
    en: {
      title: 'Preliminary reportable indication in a pipeline weld',
      prompt: 'During UT, a linear indication exceeds the recording level stated in the procedure. What is the first professional action?',
      choices: [
        { id: 'accept', label: 'Accept the weld because it may be geometric', correct: false, feedback: 'Never assume an indication is geometric or acceptable without documented verification against the governing acceptance criteria.' },
        { id: 'hold', label: 'Hold the acceptance decision, preserve data, verify per procedure, and notify the responsible person', correct: true, feedback: 'Correct. Treat it as an indication requiring evaluation. Preserve evidence and do not make a disposition outside your authority.' },
        { id: 'repair', label: 'Request repair before reviewing the records', correct: false, feedback: 'Repair is a disposition made after evaluation by the authorized parties. First preserve, verify, and report.' },
      ],
    },
  },
  {
    id: 'verification',
    ar: {
      title: 'التحقق من صلاحية نتائج الفحص',
      prompt: 'قبل تصعيد الحالة، ما مجموعة التحققات الأكثر منطقية؟',
      choices: [
        { id: 'calibration', label: 'مراجعة المعايرة والتحقق المرجعي والتغطية وإعدادات الإجراء وإمكانية إعادة الفحص', correct: true, feedback: 'صحيح. صلاحية النتيجة تعتمد على صلاحية النظام والإجراء والتغطية وجودة البيانات وإمكانية إعادة إنتاج المؤشر.' },
        { id: 'visual-only', label: 'الاعتماد على شكل المؤشر على الشاشة فقط', correct: false, feedback: 'شكل العرض وحده لا يكفي. راجع المعايرة والمرجع والتغطية والإعدادات وسجل الفحص.' },
        { id: 'skip', label: 'تجاوز التحقق طالما الجهاز أصدر قراءة', correct: false, feedback: 'وجود قراءة لا يثبت صلاحية الفحص. يجب التحقق من منظومة القياس والإجراء قبل الاستنتاج.' },
      ],
    },
    en: {
      title: 'Verify the examination evidence',
      prompt: 'Before escalating the case, which verification set is most appropriate?',
      choices: [
        { id: 'calibration', label: 'Review calibration, reference checks, coverage, procedure settings, and repeatability', correct: true, feedback: 'Correct. Result validity depends on the system, procedure, coverage, data quality, and whether the indication can be reproduced.' },
        { id: 'visual-only', label: 'Rely only on the indication shape on the screen', correct: false, feedback: 'Display shape alone is insufficient. Review calibration, reference, coverage, settings, and examination records.' },
        { id: 'skip', label: 'Skip verification because the instrument produced a reading', correct: false, feedback: 'A reading does not prove a valid examination. Verify the measurement system and procedure before drawing conclusions.' },
      ],
    },
  },
  {
    id: 'disposition',
    ar: {
      title: 'التقرير والتصرف النهائي',
      prompt: 'بعد التحقق، ما الذي يجب أن يتضمنه التصعيد المهني؟',
      choices: [
        { id: 'verdict', label: 'قرار قبول/رفض نهائي من الفاحص دون الرجوع للكود أو الصلاحيات', correct: false, feedback: 'قرار التصرف يجب أن يستند إلى كود/مواصفة العقد ومعايير القبول وصلاحيات الأشخاص المعنيين.' },
        { id: 'evidence', label: 'موقع اللحام وبيانات المؤشر ونتائج التحقق والإجراء والمراجع، مع إحالة القرار للجهة المخولة', correct: true, feedback: 'صحيح. تقرير قابل للتتبع يفصل بين الملاحظة والقياس والتقييم والتصرف، ويُحيل القرار للجهة المخولة حسب العقد والكود.' },
        { id: 'delete', label: 'حذف التسجيلات غير الواضحة وإرسال ملخص شفهي فقط', correct: false, feedback: 'لا تحذف الأدلة. احتفظ بالسجلات وفق نظام الجودة وسجل أي قيود أو إعادة فحص بوضوح.' },
      ],
    },
    en: {
      title: 'Report and authorized disposition',
      prompt: 'After verification, what should the professional escalation contain?',
      choices: [
        { id: 'verdict', label: 'A final accept/reject decision by the examiner without checking the code or authority', correct: false, feedback: 'Disposition must follow the contract code/specification, acceptance criteria, and the authority assigned to the responsible parties.' },
        { id: 'evidence', label: 'Weld location, indication data, verification results, procedure and references; refer disposition to the authorized party', correct: true, feedback: 'Correct. A traceable report separates observation, measurement, evaluation, and disposition, which must follow the contract and governing code.' },
        { id: 'delete', label: 'Delete unclear records and send only a verbal summary', correct: false, feedback: 'Never discard evidence. Retain records under the quality system and clearly document limitations or repeat examinations.' },
      ],
    },
  },
] as const;

export const EngineeringMissionControl: React.FC<EngineeringMissionControlProps> = ({ language, onOpenHash }) => {
  const isAr = language === 'ar';
  const [stageIndex, setStageIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);
  const stage = STAGES[stageIndex];
  const copy = isAr ? stage.ar : stage.en;
  const selectedId = answers[stageIndex];
  const selected = copy.choices.find(choice => choice.id === selectedId);
  const score = STAGES.reduce((total, item, index) => {
    const choice = (isAr ? item.ar : item.en).choices.find(option => option.id === answers[index]);
    return total + (choice?.correct ? 1 : 0);
  }, 0);
  const progress = completed ? 100 : Math.round((stageIndex / STAGES.length) * 100);

  const choose = (id: string) => {
    if (showFeedback) return;
    setAnswers(previous => ({ ...previous, [stageIndex]: id }));
    setShowFeedback(true);
  };

  const advance = () => {
    if (stageIndex === STAGES.length - 1) {
      setCompleted(true);
      return;
    }
    setStageIndex(index => index + 1);
    setShowFeedback(false);
  };

  const reset = () => {
    setStageIndex(0);
    setAnswers({});
    setShowFeedback(false);
    setCompleted(false);
  };

  return (
    <section aria-labelledby="engineering-mission-title" data-testid="engineering-mission-control" className="overflow-hidden rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-[#101a35] via-[#10132b] to-[#17132d]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-300/10 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 text-cyan-200">
          <Target className="h-5 w-5" aria-hidden="true" />
          <span className="text-[10px] font-black uppercase tracking-[0.18em]">{isAr ? 'INSCO · غرفة المهمة الهندسية' : 'INSCO · Engineering mission control'}</span>
        </div>
        <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2.5 py-1 text-[10px] font-bold text-cyan-100">
          {isAr ? 'تدريب تعليمي' : 'Training simulation'}
        </span>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-1">
            <h2 id="engineering-mission-title" className="text-base font-black text-white sm:text-lg">
              {isAr ? 'مهمة: تقييم مؤشر UT في لحام خط أنابيب' : 'Mission: Evaluate a UT indication in a pipeline weld'}
            </h2>
            <p className="text-xs leading-relaxed text-slate-300">
              {isAr ? 'اتخذ قراراتك خطوة بخطوة. كل اختيار يوضح أثره المهني، والهدف هو التفكير المبني على الدليل.' : 'Make decisions step by step. Each choice explains its professional impact; the goal is evidence-based thinking.'}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Activity className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span className="tabular-nums">{completed ? STAGES.length : stageIndex + 1}/{STAGES.length}</span>
            <span className="text-slate-500">·</span>
            <span className="tabular-nums">{score} {isAr ? 'إجابات صحيحة' : 'correct'}</span>
          </div>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-800" role="progressbar" aria-label={isAr ? 'تقدم المهمة' : 'Mission progress'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <div className="h-full rounded-full bg-cyan-400 transition-all duration-300" style={{ width: progress + '%' }} />
        </div>
        {completed ? (
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/5 p-4" role="status" aria-live="polite">
            <div className="flex items-center gap-2 text-emerald-200">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-bold">{isAr ? 'اكتملت المهمة' : 'Mission completed'}</h3>
            </div>
            <p className="mt-2 text-sm text-slate-200">{isAr ? 'نتيجتك' : 'Your score'}: <strong>{score}/{STAGES.length}</strong></p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{isAr ? 'هذا تمرين تعليمي فقط؛ لا يمثل تقرير فحص فعليًا ولا يحدد قبول أو رفض لحام ميداني.' : 'This is training only. It is not an actual examination report and does not determine field weld acceptance or rejection.'}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={reset} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-600 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-slate-800">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />{isAr ? 'إعادة المهمة' : 'Replay mission'}
              </button>
              <button type="button" onClick={() => onOpenHash('#academy/practice')} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-400 px-3 py-2 text-xs font-black text-slate-950 hover:bg-cyan-300">
                {isAr ? 'انتقل إلى المعامل' : 'Go to practical labs'}{isAr ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
              </button>
              <button type="button" onClick={() => onOpenHash('#ask_ai')} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-cyan-300/30 px-3 py-2 text-xs font-bold text-cyan-100 hover:bg-cyan-300/10">
                {isAr ? 'ناقش الحالة مع المدرّس' : 'Discuss with the tutor'}
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-700/80 bg-[#090d20]/70 p-4">
            <div className="mb-2 flex items-center gap-2 text-[10px] font-bold text-cyan-200">
              <span className="rounded-md bg-cyan-300/10 px-2 py-1">{isAr ? 'المرحلة' : 'STAGE'} {stageIndex + 1}</span>
              <span className="text-slate-500">{stageIndex === 0 ? (isAr ? 'تأمين القرار' : 'Decision control') : stageIndex === 1 ? (isAr ? 'التحقق' : 'Verification') : (isAr ? 'التقرير' : 'Reporting')}</span>
            </div>
            <h3 className="text-sm font-bold text-white">{copy.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{copy.prompt}</p>
            <div className="mt-3 grid gap-2">
              {copy.choices.map((choice, index) => (
                <button
                  key={choice.id}
                  type="button"
                  disabled={showFeedback}
                  onClick={() => choose(choice.id)}
                  className={`w-full rounded-lg border p-3 text-start text-xs leading-relaxed transition ${selectedId === choice.id ? (choice.correct ? 'border-emerald-400/60 bg-emerald-400/10 text-emerald-100' : 'border-rose-400/50 bg-rose-400/10 text-rose-100') : 'border-slate-700 bg-slate-900/60 text-slate-200 hover:border-cyan-300/50'} disabled:cursor-default`}
                >
                  <span className="me-2 font-mono text-slate-500">{String.fromCharCode(65 + index)}.</span>{choice.label}
                </button>
              ))}
            </div>
            {showFeedback && selected && (
              <div className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${selected.correct ? 'border-emerald-400/30 bg-emerald-400/5 text-emerald-100' : 'border-amber-400/30 bg-amber-400/5 text-amber-100'}`} role="status" aria-live="polite">
                <div className="mb-1 flex items-center gap-2 font-bold">
                  {selected.correct ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <ShieldAlert className="h-4 w-4" aria-hidden="true" />}
                  {selected.correct ? (isAr ? 'قرار سليم' : 'Sound decision') : (isAr ? 'راجع القرار' : 'Review the decision')}
                </div>
                {selected.feedback}
              </div>
            )}
            {showFeedback && (
              <button type="button" onClick={advance} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-black text-slate-950 hover:bg-cyan-300">
                {stageIndex === STAGES.length - 1 ? (isAr ? 'إنهاء المهمة' : 'Complete mission') : (isAr ? 'المرحلة التالية' : 'Next stage')}
                {isAr ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
              </button>
            )}
          </div>
        )}
        <p className="flex items-start gap-2 text-[10px] leading-relaxed text-slate-500">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {isAr ? 'المهمة لا تحل محل إجراء الفحص أو الكود أو قرار المستوى الثالث/الجهة المخولة. القيم والاختيارات تعليمية وليست إعدادات فحص معتمدة.' : 'This mission does not replace the examination procedure, governing code, or Level III/authorized disposition. Choices are educational, not approved examination settings.'}
        </p>
      </div>
    </section>
  );
};
