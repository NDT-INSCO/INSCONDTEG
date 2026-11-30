import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import type { Language } from '../../types';
import { VOICE_RATE } from '../../ai/voiceContract';
import { useVoiceStudio } from '../../ai/useVoiceStudio';
import { narrationFor, type LabModeId } from '../../ai/labNarration';

interface VoiceNarratorProps {
  language: Language;
  mode: LabModeId;
  /**
   * `compact` is the bar that sits under the lab switcher; `full` adds the step
   * list. Both speak the same script so a learner can start with the bar and
   * open the transcript when the narration moves faster than they read.
   */
  variant?: 'compact' | 'full';
  /**
   * Called when a step starts. The lab can use it to move the camera or
   * highlight the control the narrator is describing.
   */
  onStepChange?: (index: number) => void;
}

/**
 * The guided narration for one simulator.
 *
 * It never auto-plays a lab the reader did not ask for: the first press is the
 * play button. Once `autoNarrate` is on (set in the studio or here), moving to
 * the next step speaks it — which is the mode a learner uses when following a
 * procedure with both hands busy.
 */
export const VoiceNarrator: React.FC<VoiceNarratorProps> = ({
  language,
  mode,
  variant = 'compact',
  onStepChange,
}) => {
  const isAr = language === 'ar';
  const {
    voice,
    voices,
    rate,
    autoNarrate,
    speaking,
    lastEngine,
    narrate,
    stop,
    setAutoNarrate,
    setRate,
    setVoiceId,
  } = useVoiceStudio(language);
  const narration = narrationFor(mode);
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(variant === 'full');
  /** Set when a step has just finished and the next one should follow. */
  const [finished, setFinished] = useState(false);
  const stopIntent = useRef(false);

  // The script follows the mode: a reader who switches labs must not keep
  // hearing the instructions of the previous one.
  useEffect(() => {
    setStep(0);
    stop();
    // `stop` is stable (useCallback with no deps) and must not retrigger this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const steps = useMemo(() => {
    if (!narration) return [];
    return narration.steps.map((text, index) => ({
      index,
      text: isAr ? text.ar : text.en,
      label: `${index + 1}`,
    }));
  }, [narration, isAr]);

  const current = steps[step]?.text ?? '';
  const isSpeaking = speaking !== null;

  const speakStep = async (index: number) => {
    const next = steps[index];
    if (!next) return;
    stopIntent.current = false;
    setFinished(false);
    setStep(index);
    onStepChange?.(index);
    await narrate(next.text, {
      id: `${mode}:${index}`,
      onEnd: () => {
        if (!stopIntent.current) setFinished(true);
      },
    });
  };

  const handlePlay = () => {
    if (isSpeaking) {
      stopIntent.current = true;
      stop();
      return;
    }
    void speakStep(step);
  };

  const handleNext = () => {
    const next = Math.min(steps.length - 1, step + 1);
    if (autoNarrate) {
      void speakStep(next);
    } else {
      setStep(next);
      onStepChange?.(next);
    }
  };

  const handlePrev = () => {
    const next = Math.max(0, step - 1);
    if (autoNarrate) {
      void speakStep(next);
    } else {
      setStep(next);
      onStepChange?.(next);
    }
  };

  /**
   * Continuous narration: when a step ends and auto-narration is on, the next
   * one follows. It is driven by the `finished` flag rather than by "the reader
   * is no longer speaking", so pressing stop cannot start the next step.
   */
  useEffect(() => {
    if (!finished || !autoNarrate || isSpeaking) return;
    setFinished(false);
    if (step < steps.length - 1) {
      void speakStep(step + 1);
    }
    // `speakStep` closes over the current step list; everything it touches is a
    // state setter, so only these inputs need to re-run the effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoNarrate, finished, isSpeaking, step, steps]);

  if (!narration || steps.length === 0) return null;

  const engineLabel =
    lastEngine === 'azure'
      ? isAr ? 'صوت عصبي (Azure)' : 'Neural (Azure)'
      : lastEngine === 'gemini'
        ? isAr ? 'صوت عصبي (Gemini)' : 'Neural (Gemini)'
        : lastEngine === 'browser'
          ? isAr ? 'صوت المتصفح' : 'Browser voice'
          : null;

  const title = isAr ? narration.title.ar : narration.title.en;

  return (
    <section
      data-testid="voice-narrator"
      data-mode={mode}
      dir={isAr ? 'rtl' : 'ltr'}
      className="rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-slate-900/95 to-slate-950/95 p-4 text-slate-200"
      aria-label={isAr ? 'الشرح الصوتي للمحاكي' : 'Simulator voice narration'}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/50 px-2 py-1 text-[11px] font-bold text-cyan-300">
          <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
          {isAr ? 'شرح صوتي' : 'Voice guide'}
        </span>

        <span className="text-xs text-slate-400 truncate max-w-[16rem]" title={title}>
          {title}
        </span>

        <div className="flex items-center gap-1 ms-auto">
          <button
            type="button"
            onClick={handlePrev}
            disabled={step === 0}
            aria-label={isAr ? 'الخطوة السابقة' : 'Previous step'}
            className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:text-white disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handlePlay}
            data-testid="voice-play-step"
            aria-label={
              isSpeaking
                ? isAr ? 'إيقاف الشرح' : 'Stop narration'
                : isAr ? 'اسمع هذه الخطوة' : 'Hear this step'
            }
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer border ${
              isSpeaking
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-cyan-600 text-white border-cyan-500 hover:bg-cyan-500'
            }`}
          >
            {isSpeaking ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isSpeaking
              ? isAr ? 'إيقاف' : 'Stop'
              : isAr ? 'اسمع' : 'Listen'}
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={step >= steps.length - 1}
            aria-label={isAr ? 'الخطوة التالية' : 'Next step'}
            className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:text-white disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setOpen(value => !value)}
            aria-expanded={open}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] text-slate-300 hover:text-white cursor-pointer"
          >
            {open ? (isAr ? 'إخفاء النص' : 'Hide text') : isAr ? 'النص' : 'Transcript'}
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
        <label className="inline-flex items-center gap-1.5 text-slate-400">
          <Volume2 className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
          <span className="sr-only">{isAr ? 'الصوت' : 'Voice'}</span>
          <select
            value={voice.id}
            onChange={event => setVoiceId(event.target.value)}
            aria-label={isAr ? 'اختيار الصوت' : 'Voice'}
            className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-[11px] text-slate-200 max-w-[11rem] cursor-pointer"
          >
            {voices.map(option => (
              <option key={option.id} value={option.id}>
                {isAr ? option.ar : option.en}
              </option>
            ))}
          </select>
        </label>

        <label className="inline-flex items-center gap-1.5 text-slate-400">
          <span>{isAr ? 'السرعة' : 'Speed'}</span>
          <input
            type="range"
            min={VOICE_RATE.min}
            max={VOICE_RATE.max}
            step={0.1}
            value={rate}
            onChange={event => setRate(Number(event.target.value))}
            aria-label={isAr ? 'سرعة النطق' : 'Speech rate'}
            className="w-20 accent-cyan-500 cursor-pointer"
          />
          <span className="tabular-nums text-slate-300">{rate.toFixed(1)}×</span>
        </label>

        <label className="inline-flex items-center gap-1.5 text-slate-400 cursor-pointer">
          <input
            type="checkbox"
            checked={autoNarrate}
            onChange={event => setAutoNarrate(event.target.checked)}
            className="accent-cyan-500 cursor-pointer"
          />
          <span>{isAr ? 'رواية تلقائية متتابعة' : 'Auto-advance narration'}</span>
        </label>

        <span className="ms-auto flex items-center gap-2 text-slate-500">
          <span className="tabular-nums">
            {step + 1} / {steps.length}
          </span>
          {engineLabel && (
            <span data-testid="voice-engine" className="rounded border border-slate-700 px-1.5 py-0.5">
              {engineLabel}
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              stop();
              setStep(0);
              onStepChange?.(0);
            }}
            aria-label={isAr ? 'إعادة من البداية' : 'Restart narration'}
            className="rounded border border-slate-700 p-1 text-slate-400 hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
          </button>
        </span>
      </div>

      {(open || variant === 'full') && (
        <ol className="mt-3 space-y-1.5">
          {steps.map(item => (
            <li key={item.index}>
              <button
                type="button"
                onClick={() => void speakStep(item.index)}
                aria-current={item.index === step ? 'step' : undefined}
                className={`w-full text-start rounded-lg border px-2.5 py-2 text-[12px] leading-relaxed transition cursor-pointer ${
                  item.index === step
                    ? 'border-cyan-500/60 bg-cyan-950/40 text-slate-100'
                    : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <span className="me-2 text-cyan-400 font-bold tabular-nums">{item.label}.</span>
                {item.text}
              </button>
            </li>
          ))}
        </ol>
      )}

      {!open && (
        <p className="mt-2 text-[12px] leading-relaxed text-slate-300 line-clamp-2" data-testid="voice-current-step">
          {current}
        </p>
      )}
    </section>
  );
};
