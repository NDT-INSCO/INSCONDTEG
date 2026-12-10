import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  XCircle,
} from 'lucide-react';
import { Language } from '../../types';
import { MistakeSimSpec } from '../../data/ndeEd';
import { useTheme } from '../../utils/themeStore';
import {
  getKnowledgeLessonExperimentId,
  getKnowledgeLessonTopicFocus,
  getNdeEdLessonExperimentId,
  getNdeEdLessonTopicFocus,
  KNOWLEDGE_LESSON_SIMULATOR_MAP,
  NDE_ED_LESSON_SIMULATOR_MAP,
} from '../../data/lessonSimulatorMap';
import { InteractiveBookExperiment } from './InteractiveBookExperiment';

export interface QuizDistractorDiscussionProps {
  language: Language;
  question: string;
  options: string[];
  selectedIndex?: number;
  correctIndex: number;
  explanation: string;
  optionFeedback?: string[];
  codeReference?: string;
  mistakeSim?: MistakeSimSpec;
  disciplineId?: string;
  lessonId?: string;
  /** Compact mode keeps the interactive simulator collapsed behind the button by default */
  compact?: boolean;
}

function inferFallbackMistakeSim(params: {
  disciplineId?: string;
  lessonId?: string;
  codeReference?: string;
  question: string;
}): MistakeSimSpec {
  const { disciplineId, lessonId, codeReference = '', question } = params;

  if (lessonId) {
    if (lessonId in NDE_ED_LESSON_SIMULATOR_MAP) {
      return {
        experimentId: getNdeEdLessonExperimentId(lessonId),
        topicFocus: getNdeEdLessonTopicFocus(lessonId),
        promptAr: 'اختبر أثر تغيير المعاملات الميدانية المرتبطة بهذا السؤال داخل المحاكي.',
        promptEn: 'Test how altering the governing field parameter affects inspection behavior in the simulator.',
      };
    }
    if (lessonId in KNOWLEDGE_LESSON_SIMULATOR_MAP) {
      return {
        experimentId: getKnowledgeLessonExperimentId(lessonId),
        topicFocus: getKnowledgeLessonTopicFocus(lessonId),
        promptAr: 'جرّب تغيير المتغيرات الحاكمة لهذا المفهوم عملياً في المحاكي.',
        promptEn: 'Explore the governing variables behind this question interactively in the simulator.',
      };
    }
  }

  const hay = `${disciplineId ?? ''} ${codeReference} ${question}`.toLowerCase();

  if (/\bpaut\b|\bfmc\b|\btfm\b|focal law|sector scan|phased array|iso 13588/.test(hay)) {
    return {
      experimentId: 'exp-paut-beam-steering',
      topicFocus: /\bfmc\b|\btfm\b/.test(hay) ? 'fmc_tfm' : 'focal_laws',
      preset: { angleDeg: 58 },
      promptAr: 'قارن زاوية توجيه الحزمة وتغطية منطقة التأثر الحراري HAZ في محاكي المصفوفة المرحلية.',
      promptEn: 'Compare focal-law steering angles and HAZ coverage inside the PAUT simulator.',
    };
  }
  if (/\btofd\b|diffraction|lateral wave|iso 10863/.test(hay)) {
    return {
      experimentId: 'exp-tofd-diffraction-lab',
      topicFocus: /dead|surface|ميتة/.test(hay) ? 'tofd_deadzone' : 'tofd_sizing',
      promptAr: 'راقب الموجة الجانبية وانعكاس الجدار الخلفي وإشارات الانعراج عند أطراف الشق.',
      promptEn: 'Observe lateral wave, backwall echo, and crack-tip diffraction timing in the TOFD lab.',
    };
  }
  if (/\but\b|ultrasonic|snell|critical angle|dac|tcg|skip|6-db|6 db|art\.\s*4|art\s*4/.test(hay)) {
    return {
      experimentId: 'exp-ut-snell-beam',
      topicFocus: /skip|مسار|قفزة/.test(hay) ? 'skip_distance' : 'critical_angles',
      preset: { utIncidentAngle: 25, utPlateThickness: 20 },
      promptAr: 'جرّب النزول تحت الزاوية الحرجة الأولى وشاهد ظهور تحول النمط (Mode Conversion).',
      promptEn: 'Drop below the first critical angle to observe dual-mode conversion noise in UT.',
    };
  }
  if (/\brt\b|radiograph|ug|unsharpness|iqi|hvl|alara|sfd|gamma|ir-192|co-60|uw-51/.test(hay)) {
    return {
      experimentId: 'exp-rt-shielding-lab',
      topicFocus: /\bug\b|iqi|unsharpness|sfd|عدم وضوح|مؤشر/.test(hay) ? 'ug_iqi' : 'alara',
      preset: { rtSfd: 350, rtThickness: 25 },
      promptAr: 'اختبر أثر تقليص مسافة المصدر إلى الفيلم (SFD) على عدم الوضوح الهندسي Ug.',
      promptEn: 'Test how shortening Source-to-Film Distance (SFD) degrades geometric unsharpness Ug.',
    };
  }
  if (/\bmt\b|magnetic|yoke|prod|head shot|coil|flux|demagnet|art\.\s*7/.test(hay)) {
    return {
      experimentId: 'exp-mt-flux-leakage',
      topicFocus: /ac|dc|yoke|متردد|مستمر/.test(hay) ? 'ac_dc_yoke' : 'flux_angle',
      preset: { flawAngle: 10 },
      promptAr: 'اضبط زاوية الشق قريباً من التوازي مع خطوط الفيض وشاهد اختفاء التسرب المغناطيسي.',
      promptEn: 'Align a crack nearly parallel to the flux lines to see leakage collapse.',
    };
  }
  if (/\bpt\b|penetrant|capillary|developer|emulsifier|dwell|over-wash|art\.\s*6/.test(hay)) {
    return {
      experimentId: 'exp-pt-capillary-lab',
      topicFocus: /wash|emulsif|غسل|مظهر/.test(hay) ? 'process_cycle' : 'capillary',
      preset: { overWash: true },
      promptAr: 'فعّل الغسيل الجائر أو اختبر زمن التغلغل لملاحظة طمس مؤشرات الشقوق الضيقة.',
      promptEn: 'Trigger over-washing or insufficient dwell in the capillary lab to watch indications wash out.',
    };
  }
  if (/\bet\b|eddy|lift-off|skin depth|impedance|phase|bobbin|pec|rft/.test(hay)) {
    return {
      experimentId: 'exp-et-impedance-phase',
      topicFocus: 'phase_liftoff',
      promptAr: 'راقب انزياح زاوية الطور وفصل إشارة الرفع (Lift-Off) عن إشارة الشق في مستوى الممانعة.',
      promptEn: 'Watch lift-off phase separation versus flaw phase lag on the impedance plane.',
    };
  }
  if (/\bpwht\b|martensite|p91|heat treatment|thermocouple|bakeout/.test(hay)) {
    return {
      experimentId: 'exp-pwht-thermal-lab',
      topicFocus: /p91|martensite|مارتنسيت/.test(hay) ? 'p91_martensite' : 'soak_curve',
      promptAr: 'تتبع أثر تجاوز معدل التسخين أو غياب المعالجة على صلادة HAZ ومخاطر التصدع الهيدروجيني.',
      promptEn: 'Explore soak uniformity, HAZ tempering, and hydrogen outgassing inside the PWHT thermal lab.',
    };
  }
  if (/\bweld\b|wps|pqr|aws d1\.1|heat input|preheat|ix|sec\.\s*ix|fillet|undercut|hi-lo/.test(hay)) {
    return {
      experimentId: /fillet|undercut|hi-lo|geometry|ثقب|حز/.test(hay)
        ? 'exp-vt-weld-geometry'
        : 'exp-welding-heat-wps',
      topicFocus: /fillet|throat|حنجرة/.test(hay)
        ? 'fillet_throat'
        : /undercut|hi-lo/.test(hay)
          ? 'hi_lo_undercut'
          : undefined,
      promptAr: 'عدّل متغيرات مدخل الحرارة أو أبعاد درز اللحام وتحقق من الحدود الكودية مباشرة.',
      promptEn: 'Adjust heat input or weld profile measurements and check code compliance directly.',
    };
  }
  if (/\bapi\b|corrosion|tmin|remaining life|rbi|ffs|579|571|510|570|653/.test(hay)) {
    const isRbi = /rbi|580|579|ffs|rsf|tank|653/.test(hay);
    return {
      experimentId: isRbi ? 'exp-rbi-ffs-lab' : 'exp-corrosion-remaining-life',
      topicFocus: isRbi ? (/579|ffs|rsf/.test(hay) ? 'ffs_rsf' : 'rbi_matrix') : 'remaining_life',
      promptAr: 'اختبر تأثير تسارع معدل التآكل أو ارتفاع احتمال الفشل على العمر المتبقي وفئة الخطر.',
      promptEn: 'Observe how elevated corrosion rate or PoF shifts remaining life and RBI risk class.',
    };
  }
  if (/\bcoat\b|dew|sspc|nace|holiday|dft|wft|galvanic|blasting/.test(hay)) {
    return {
      experimentId: 'exp-coating-dewpoint-lab',
      topicFocus: /holiday|جهد/.test(hay) ? 'holiday' : /cell|galvanic|جلفاني/.test(hay) ? 'corrosion_cell' : 'dewpoint',
      promptAr: 'جرّب الاقتراب من هامش نقطة الندى (+3°C) أو رفع جهد كاشف الثقوب فوق حد التفحم.',
      promptEn: 'Test dropping near the +3°C dew-point margin or over-volting a holiday detector.',
    };
  }
  if (/\bae\b|kaiser|felicity|tdoa|emission/.test(hay)) {
    return {
      experimentId: 'exp-ae-kaiser-felicity',
      topicFocus: /tdoa|موقع/.test(hay) ? 'tdoa_location' : 'kaiser_felicity',
      promptAr: 'اختبر نسبة فليسيتي وتغير زمن الوصول TDOA في محاكي الانبعاث الصوتي.',
      promptEn: 'Explore Felicity ratio drop and TDOA triangulation in the acoustic emission lab.',
    };
  }
  if (/\blt\b|vacuum|helium|bubble|leak|sniffer/.test(hay)) {
    return {
      experimentId: 'exp-lt-vacuum-leak',
      promptAr: 'جرّب فرق الضغط وحجم الخلل في محاكي اختبار التسرب.',
      promptEn: 'Explore differential pressure and flow regime detection limits in the leak testing lab.',
    };
  }
  if (/\birt\b|thermal|emissivity|wien|guided|lrut/.test(hay)) {
    return {
      experimentId: 'exp-irt-blackbody-emissivity',
      topicFocus: /emissivity|انبعاثية|wien/.test(hay) ? 'emissivity_wien' : 'irt_hotspot',
      promptAr: 'اضبط قيمة الانبعاثية على معدن لامع وشاهد خطأ قراءة الكاميرا الحرارية.',
      promptEn: 'Set incorrect emissivity on a shiny metal target to see thermal temperature error.',
    };
  }
  if (/\bvt\b|lux|optics|visual|eye|near vision|jaeger/.test(hay)) {
    return {
      experimentId: 'exp-vt-optics-lab',
      topicFocus: /lux|إضاءة|1000/.test(hay) ? 'lighting_lux' : 'optics_distance_angle',
      preset: { angleDeg: 20, lux: 350 },
      promptAr: 'اختبر هبوط الإضاءة دون 1000 لوكس أو ضيق زاوية الرؤية عن 30° في الفحص البصري.',
      promptEn: 'Test dropping below 1000 lux or viewing shallower than 30° in the VT optics lab.',
    };
  }

  return {
    experimentId: 'exp-measurement-uncertainty',
    topicFocus: 'accuracy_repeatability',
    promptAr: 'اختبر انحياز المعايرة وعدم اليقين وقاعدة القرار حول حد التسامح الهندسي.',
    promptEn: 'Test calibration bias, repeatability scatter, and tolerance guard-bands in the metrology lab.',
  };
}

export const QuizDistractorDiscussion: React.FC<QuizDistractorDiscussionProps> = ({
  language,
  question,
  options,
  selectedIndex,
  correctIndex,
  explanation,
  optionFeedback,
  codeReference,
  mistakeSim,
  disciplineId,
  lessonId,
  compact = false,
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();
  const [simOpen, setSimOpen] = useState(false);

  const activeSim = useMemo(
    () =>
      mistakeSim ??
      inferFallbackMistakeSim({
        disciplineId,
        lessonId,
        codeReference,
        question,
      }),
    [mistakeSim, disciplineId, lessonId, codeReference, question]
  );

  const optionLetters = isAr ? ['أ', 'ب', 'ج', 'د', 'هـ'] : ['A', 'B', 'C', 'D', 'E'];

  const containerCls = isLight
    ? 'border-slate-200 bg-slate-50/85 text-slate-900'
    : 'border-[#252e5c] bg-[#090c1d] text-slate-100';

  const cardDefaultCls = isLight
    ? 'border-slate-200 bg-white text-slate-700'
    : 'border-[#1f2650] bg-[#10142e] text-slate-300';

  const cardCorrectCls = isLight
    ? 'border-emerald-300 bg-emerald-50/80 text-emerald-950'
    : 'border-emerald-500/40 bg-emerald-950/25 text-emerald-100';

  const cardWrongPickCls = isLight
    ? 'border-rose-300 bg-rose-50/80 text-rose-950'
    : 'border-rose-500/40 bg-rose-950/25 text-rose-100';

  const buildFallbackFeedback = (optIdx: number): string => {
    const isCorrect = optIdx === correctIndex;
    const isPickedWrong = selectedIndex !== undefined && selectedIndex !== correctIndex && optIdx === selectedIndex;

    if (isCorrect) {
      return explanation;
    }

    const correctOptionLabel = options[correctIndex] ?? '';
    const refNote = codeReference
      ? isAr
        ? `وفقاً لمتطلب (${codeReference})`
        : `Per (${codeReference})`
      : isAr
        ? 'وفق القاعدة الهندسية الحاكمة'
        : 'Per the governing engineering criterion';

    if (isPickedWrong) {
      return isAr
        ? `مشتّت شائع: اختيارك يتعارض مع المعيار المعتمد؛ حيث يفرض ${refNote} أن الصواب هو: «${correctOptionLabel}».`
        : `Common trap: this choice conflicts with ${refNote} — the verified requirement is "${correctOptionLabel}".`;
    }

    return isAr
      ? `خيار غير دقيق ${refNote}؛ لأنه يغفل الشرط الفيزيائي أو الحد الكودي المطلوب مقارنة بالإجابة الصحيحة.`
      : `Distractor conflict ${refNote}: overlooks the governing physical law or code threshold established in the explanation.`;
  };

  return (
    <div
      data-testid="quiz-distractor-discussion"
      dir={isAr ? 'rtl' : 'ltr'}
      className={`rounded-xl border p-3.5 sm:p-4 space-y-3 ${containerCls}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/70 dark:border-[#1e254d]">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-300">
          <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? 'ركن مناقشة الخيارات وتفادي الأخطاء'
              : 'Option Discussion & Field Mistake Lab'}
          </span>
        </div>

        <button
          type="button"
          data-testid="try-mistake-sim-btn"
          onClick={() => setSimOpen((prev) => !prev)}
          aria-expanded={simOpen}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            simOpen
              ? 'bg-amber-500 text-slate-950'
              : isLight
                ? 'border border-amber-400 bg-amber-50 text-amber-900 hover:bg-amber-100'
                : 'border border-amber-400/50 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
          }`}
        >
          <FlaskConical className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {simOpen
              ? isAr
                ? 'إخفاء محاكي الخطأ'
                : 'Hide mistake simulator'
              : isAr
                ? 'جرّب هذا الخطأ في المحاكي'
                : 'Try this mistake in simulator'}
          </span>
        </button>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 gap-2">
          {options.map((optText, idx) => {
            const isCorrect = idx === correctIndex;
            const isUserWrong =
              selectedIndex !== undefined && selectedIndex !== correctIndex && idx === selectedIndex;
            const customFeedback = optionFeedback?.[idx]?.trim();
            const rationale = customFeedback || buildFallbackFeedback(idx);
            const letter = optionLetters[idx] ?? String.fromCharCode(65 + idx);

            return (
              <div
                key={idx}
                data-testid={`distractor-item-${idx}`}
                className={`rounded-lg border px-3 py-2.5 text-xs space-y-1 ${
                  isCorrect ? cardCorrectCls : isUserWrong ? cardWrongPickCls : cardDefaultCls
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold">
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-300 me-1.5">
                      {letter}.
                    </span>
                    {optText}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-bold shrink-0 ${
                      isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : isUserWrong
                          ? 'text-rose-700 dark:text-rose-300'
                          : isLight
                            ? 'text-slate-500'
                            : 'text-slate-400'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{isAr ? 'الصواب المعتمد' : 'Verified Choice'}</span>
                      </>
                    ) : isUserWrong ? (
                      <>
                        <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{isAr ? 'اختيارك (فخ شائع)' : 'Your Pick (Trap)'}</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{isAr ? 'مُشتّت غير صحيح' : 'Distractor'}</span>
                      </>
                    )}
                  </span>
                </div>

                <p className="leading-relaxed opacity-95">{rationale}</p>
              </div>
            );
          })}
        </div>
      )}

      {simOpen && (() => {
        const resolvedPromptAr =
          activeSim.promptAr ||
          activeSim.mistakeLabel?.ar ||
          'اختبر أثر هذا المتغير الميداني داخل المحاكي التفاعلي.';
        const resolvedPromptEn =
          activeSim.promptEn ||
          activeSim.mistakeLabel?.en ||
          'Explore the governing field parameters for this concept inside the interactive simulator.';

        return (
          <div
            data-testid="mistake-simulator-panel"
            className="pt-2 space-y-2 border-t border-slate-200/70 dark:border-[#1e254d]"
          >
            <p className="text-xs font-medium text-amber-700 dark:text-amber-200">
              {isAr ? resolvedPromptAr : resolvedPromptEn}
            </p>
            <InteractiveBookExperiment
              experimentId={activeSim.experimentId}
              language={language}
              scope="lesson"
              topicFocus={activeSim.topicFocus}
              initialPreset={activeSim.preset}
              lessonTitleAr={resolvedPromptAr}
              lessonTitleEn={resolvedPromptEn}
            />
          </div>
        );
      })()}
    </div>
  );
};
