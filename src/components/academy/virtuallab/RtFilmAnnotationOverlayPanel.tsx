import React from 'react';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  MapPinPlus,
  Sparkles,
  Tag,
  Trash2,
} from 'lucide-react';
import { Language } from '../../../types';
import { useTheme } from '../../../utils/themeStore';
import {
  COMMON_WELD_DEFECT_LABELS,
  CommonWeldDefectKey,
  RtFilmAnalyzeSuggestion,
  RtFilmAnnotationItem,
} from '../../../ai/rtFilmAnalyzeClient';

export interface RtFilmAnnotationOverlayPanelProps {
  language: Language;
  annotations: RtFilmAnnotationItem[];
  showOverlay: boolean;
  isAnnotateModeActive: boolean;
  selectedAnnotationId: string | null;
  aiLoading: boolean;
  aiError: string | null;
  aiSuggestion: RtFilmAnalyzeSuggestion | null;
  onToggleShowOverlay: () => void;
  onToggleAnnotateMode: () => void;
  onAddAnnotationAtProbe: () => void;
  onSelectAnnotation: (id: string | null) => void;
  onUpdateAnnotation: (
    id: string,
    patch: Partial<Pick<RtFilmAnnotationItem, 'defectType' | 'label'>>
  ) => void;
  onDeleteAnnotation: (id: string) => void;
  onClearAnnotations: () => void;
  onRequestAiSuggestion: () => void;
  onPinAiSuggestion: (suggestion: RtFilmAnalyzeSuggestion) => void;
  onAdoptDefectClassification?: (defectType: CommonWeldDefectKey) => void;
}

const DEFECT_KEYS = Object.keys(COMMON_WELD_DEFECT_LABELS) as CommonWeldDefectKey[];

export const RtFilmAnnotationOverlayPanel: React.FC<RtFilmAnnotationOverlayPanelProps> = ({
  language,
  annotations,
  showOverlay,
  isAnnotateModeActive,
  selectedAnnotationId,
  aiLoading,
  aiError,
  aiSuggestion,
  onToggleShowOverlay,
  onToggleAnnotateMode,
  onAddAnnotationAtProbe,
  onSelectAnnotation,
  onUpdateAnnotation,
  onDeleteAnnotation,
  onClearAnnotations,
  onRequestAiSuggestion,
  onPinAiSuggestion,
  onAdoptDefectClassification,
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();

  const shellClass = isLight
    ? 'bg-slate-50 border-slate-200 text-slate-900'
    : 'bg-slate-950/90 border-slate-800 text-slate-100';
  const cardClass = isLight
    ? 'bg-white border-slate-200 text-slate-900'
    : 'bg-slate-900/90 border-slate-800 text-slate-100';
  const mutedText = isLight ? 'text-slate-600' : 'text-slate-400';

  return (
    <div
      data-testid="rt-annotation-overlay-panel"
      dir={isAr ? 'rtl' : 'ltr'}
      className={`rounded-2xl border p-3.5 sm:p-4 space-y-3.5 ${shellClass}`}
    >
      {/* Header & Primary Action Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div className="space-y-0.5 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono font-bold text-cyan-500">
            <Tag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'طبقة تعليقات وتصنيف عيوب اللحام التفاعلية + مساعد AI'
                : 'Interactive Weld Defect Annotation Overlay & AI Classification'}
            </span>
          </div>
          <p className={`text-[11.5px] leading-relaxed ${mutedText}`}>
            {isAnnotateModeActive
              ? isAr
                ? 'وضع التعليق نشط: انقر فوق أي نقطة على شاشة الفيلم لوضع علامة وتحديد نوع العيب.'
                : 'Annotate mode active: click any spot on the radiograph above to place & label a defect pin.'
              : isAr
              ? 'فعّل وضع التعليق للنقر على الفيلم، أو اطلب من الذكاء الاصطناعي تحليل العرض الحالي واقتراح التصنيف.'
              : 'Enable Annotate mode to pin defects directly on the radiograph, or ask AI to suggest a classification.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-testid="rt-panel-annotate-mode-btn"
            onClick={onToggleAnnotateMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
              isAnnotateModeActive
                ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black'
                : isLight
                ? 'bg-white border-slate-300 text-slate-800 hover:border-cyan-500'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-400'
            }`}
          >
            <MapPinPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {isAnnotateModeActive
                ? isAr
                  ? 'انقر على الفيلم للوضع (نشط)'
                  : 'Click Film to Place (ON)'
                : isAr
                ? 'وضع تعليق على الفيلم'
                : 'Place Annotation'}
            </span>
          </button>

          <button
            type="button"
            data-testid="rt-add-annotation-at-probe-btn"
            onClick={onAddAnnotationAtProbe}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
              isLight
                ? 'bg-white border-slate-300 text-slate-700 hover:border-amber-500'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-400'
            }`}
          >
            <Tag className="w-3.5 h-3.5 shrink-0 text-amber-500" aria-hidden="true" />
            <span>{isAr ? '+ تعليق عند المؤشر' : '+ Pin at Probe'}</span>
          </button>

          <button
            type="button"
            data-testid="rt-toggle-annotations-overlay"
            onClick={onToggleShowOverlay}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
              showOverlay
                ? 'bg-amber-500/15 text-amber-500 border-amber-500/40'
                : isLight
                ? 'bg-white border-slate-300 text-slate-600'
                : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            {showOverlay ? (
              <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span className="tabular-nums">
              {showOverlay
                ? isAr
                  ? `إظهار (${annotations.length})`
                  : `Overlay ON (${annotations.length})`
                : isAr
                ? `مخفي (${annotations.length})`
                : `Hidden (${annotations.length})`}
            </span>
          </button>

          <button
            type="button"
            data-testid="rt-ai-suggest-defect-btn"
            disabled={aiLoading}
            onClick={onRequestAiSuggestion}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-black transition cursor-pointer shadow-sm"
          >
            {aiLoading ? (
              <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin" aria-hidden="true" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {aiLoading
                ? isAr
                  ? 'جاري التحليل بالذكاء الاصطناعي...'
                  : 'Analyzing Film...'
                : isAr
                ? 'اقتراح التصنيف بالـ AI'
                : 'AI Suggest Defect'}
            </span>
          </button>

          {annotations.length > 0 && (
            <button
              type="button"
              data-testid="rt-clear-annotations-btn"
              onClick={onClearAnnotations}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                isLight
                  ? 'bg-white border-slate-300 text-rose-600 hover:bg-rose-50'
                  : 'bg-slate-900 border-slate-700 text-rose-400 hover:border-rose-500/50'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'مسح الكل' : 'Clear'}</span>
            </button>
          )}
        </div>
      </div>

      {/* AI Suggestion Error Notice (Honest failure propagation — never fake model outputs) */}
      {aiError && (
        <div
          data-testid="rt-ai-suggestion-error"
          className={`rounded-xl border p-3 flex items-start gap-2 text-xs ${
            isLight
              ? 'bg-amber-50 border-amber-300 text-amber-900'
              : 'bg-amber-500/10 border-amber-500/40 text-amber-200'
          }`}
        >
          <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" aria-hidden="true" />
          <div className="space-y-0.5 min-w-0">
            <div className="font-bold">{aiError}</div>
            <div className={`text-[11px] ${mutedText}`}>
              {isAr
                ? 'يمكنك الاستمرار في وضع وتسمية العلامات يدوياً فوق الفيلم واستخدام مختبر الفيزياء بالأسفل.'
                : 'You can continue placing and labeling defect annotations manually on the film overlay.'}
            </div>
          </div>
        </div>
      )}

      {/* AI Classification Suggestion Result Card */}
      {aiSuggestion && (
        <div
          data-testid="rt-ai-suggestion-card"
          className={`rounded-xl border p-3.5 space-y-2.5 ${
            isLight
              ? 'bg-indigo-50/80 border-indigo-300 text-slate-900'
              : 'bg-indigo-950/35 border-indigo-500/40 text-slate-100'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Bot className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
              <span className="text-xs font-black">
                {isAr ? 'التصنيف المقترح من الذكاء الاصطناعي:' : 'AI Suggested Classification:'}
              </span>
              <span
                className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${
                  COMMON_WELD_DEFECT_LABELS[aiSuggestion.suggestedDefectId].colorClass
                }`}
              >
                [{COMMON_WELD_DEFECT_LABELS[aiSuggestion.suggestedDefectId].code}]{' '}
                {COMMON_WELD_DEFECT_LABELS[aiSuggestion.suggestedDefectId][language]}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono tabular-nums">
              <span className="font-black text-emerald-500">
                {isAr ? `الثقة ${aiSuggestion.confidencePct}%` : `${aiSuggestion.confidencePct}% confidence`}
              </span>
              <span className={mutedText}>{aiSuggestion.model}</span>
            </div>
          </div>

          <p className="text-xs leading-relaxed">{aiSuggestion.visualEvidence}</p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className={`text-[11px] font-mono tabular-nums ${mutedText}`}>
              {`X ≈ ${aiSuggestion.suggestedCoordinates.xMm} mm · Y ≈ ${
                aiSuggestion.suggestedCoordinates.yOffsetMm > 0
                  ? `+${aiSuggestion.suggestedCoordinates.yOffsetMm}`
                  : aiSuggestion.suggestedCoordinates.yOffsetMm
              } mm · L ≈ ${aiSuggestion.suggestedCoordinates.estimatedLengthMm} mm`}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onAdoptDefectClassification && (
                <button
                  type="button"
                  data-testid="rt-adopt-ai-class-btn"
                  onClick={() => onAdoptDefectClassification(aiSuggestion.suggestedDefectId)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                    isLight
                      ? 'bg-white border-indigo-300 text-indigo-700 hover:bg-indigo-100'
                      : 'bg-slate-900 border-indigo-500/40 text-indigo-300 hover:bg-indigo-900/40'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'اعتماد التصنيف بالنموذج' : 'Apply to Form'}</span>
                </button>
              )}

              <button
                type="button"
                data-testid="rt-apply-ai-annotation-btn"
                onClick={() => onPinAiSuggestion(aiSuggestion)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-[11px] font-black cursor-pointer"
              >
                <MapPinPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {isAr ? 'تثبيت الاقتراح كتعليق على الفيلم' : 'Pin AI Suggestion to Film'}
                </span>
              </button>
            </div>
          </div>

          {aiSuggestion.alternativeCandidates.length > 0 && (
            <div className={`text-[11px] pt-1.5 border-t border-indigo-500/20 ${mutedText}`}>
              <span className="font-bold">
                {isAr ? 'احتمالات بديلة للمراجعة: ' : 'Differential Candidates: '}
              </span>
              {aiSuggestion.alternativeCandidates
                .map((c) => `${c.defectId} (${c.reason})`)
                .join(' · ')}
            </div>
          )}
        </div>
      )}

      {/* Placed Defect Annotations List */}
      {annotations.length > 0 && (
        <div data-testid="rt-annotations-list" className="space-y-2">
          <div className="text-xs font-bold flex items-center justify-between">
            <span>
              {isAr
                ? `التعليقات الموضوعة على الفيلم (${annotations.length}):`
                : `Film Defect Annotations (${annotations.length}):`}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {annotations.map((ann, idx) => {
              const isSelected = selectedAnnotationId === ann.id;
              const badgeMeta = COMMON_WELD_DEFECT_LABELS[ann.defectType];
              return (
                <div
                  key={ann.id}
                  data-testid={`rt-annotation-card-${idx}`}
                  className={`rounded-xl border p-2.5 space-y-2 transition ${
                    isSelected
                      ? isLight
                        ? 'border-cyan-500 bg-cyan-50/50'
                        : 'border-cyan-400 bg-cyan-500/10'
                      : cardClass
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectAnnotation(isSelected ? null : ann.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-black cursor-pointer min-w-0"
                    >
                      <span
                        className={`px-1.5 py-0.5 rounded border text-[10.5px] shrink-0 ${badgeMeta.colorClass}`}
                      >
                        A{idx + 1} · {badgeMeta.code}
                      </span>
                      <span className="tabular-nums truncate">
                        X={ann.xMm}mm · Y={ann.yOffsetMm > 0 ? `+${ann.yOffsetMm}` : ann.yOffsetMm}mm · D={ann.localDensityHd}
                      </span>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {ann.source === 'ai' && (
                        <span className="text-[10px] font-mono font-bold text-indigo-400">
                          AI
                        </span>
                      )}
                      <button
                        type="button"
                        aria-label={isAr ? `حذف التعليق A${idx + 1}` : `Delete annotation A${idx + 1}`}
                        data-testid={`rt-annotation-delete-${idx}`}
                        onClick={() => onDeleteAnnotation(ann.id)}
                        className="p-1 rounded-md text-rose-400 hover:bg-rose-500/15 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    <select
                      aria-label={isAr ? `تصنيف العيب للتعليق A${idx + 1}` : `Defect type for annotation A${idx + 1}`}
                      data-testid={`rt-annotation-type-${idx}`}
                      value={ann.defectType}
                      onChange={(e) =>
                        onUpdateAnnotation(ann.id, {
                          defectType: e.target.value as CommonWeldDefectKey,
                        })
                      }
                      className={`px-2 py-1 rounded-lg border text-[11px] font-bold ${
                        isLight
                          ? 'bg-white border-slate-300 text-slate-900'
                          : 'bg-slate-950 border-slate-700 text-slate-100'
                      }`}
                    >
                      {DEFECT_KEYS.map((key) => (
                        <option key={key} value={key}>
                          [{COMMON_WELD_DEFECT_LABELS[key].code}] {COMMON_WELD_DEFECT_LABELS[key][language]}
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      aria-label={isAr ? `وصف التعليق A${idx + 1}` : `Label note for annotation A${idx + 1}`}
                      data-testid={`rt-annotation-label-${idx}`}
                      value={ann.label}
                      placeholder={isAr ? 'ملاحظة المفتش على العيب...' : 'Inspector defect note...'}
                      onChange={(e) => onUpdateAnnotation(ann.id, { label: e.target.value })}
                      className={`px-2 py-1 rounded-lg border text-[11px] ${
                        isLight
                          ? 'bg-white border-slate-300 text-slate-900'
                          : 'bg-slate-950 border-slate-700 text-slate-100'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
