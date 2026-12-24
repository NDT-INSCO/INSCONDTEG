import React from 'react';
import { ArrowLeftRight, Layers } from 'lucide-react';
import { Language } from '../../../types';
import {
  GE_STRUCTURIX_FILMS,
  GeExposureResult,
  GeFilmId,
  GeFilmLoadingMode,
  GeWideLatitudeGoverning,
} from '../../../utils/geExposureTimeEngine';

export interface MultiFilmLoadingVisualizerProps {
  language: Language;
  filmLoadingMode: GeFilmLoadingMode;
  onSelectFilmLoadingMode: (mode: GeFilmLoadingMode) => void;
  primaryFilmId: GeFilmId;
  onChangePrimaryFilmId: (id: GeFilmId) => void;
  secondaryFilmId: GeFilmId;
  onChangeSecondaryFilmId: (id: GeFilmId) => void;
  hasLeadScreens: boolean;
  hasInterleafScreen: boolean;
  onToggleInterleafScreen: (checked: boolean) => void;
  wideLatitudeGov: GeWideLatitudeGoverning;
  onChangeWideLatitudeGov: (gov: GeWideLatitudeGoverning) => void;
  compositeTimeCorrectionFactor: number;
  onChangeCompositeTimeCorrectionFactor: (val: number) => void;
  targetOpticalDensity: number;
  calcResult: GeExposureResult;
  singleBaselineResult: GeExposureResult;
  sourceChemicalSymbol: string;
}

const FILM_KEYS = Object.keys(GE_STRUCTURIX_FILMS) as GeFilmId[];

export const MultiFilmLoadingVisualizer: React.FC<MultiFilmLoadingVisualizerProps> = ({
  language,
  filmLoadingMode,
  onSelectFilmLoadingMode,
  primaryFilmId,
  onChangePrimaryFilmId,
  secondaryFilmId,
  onChangeSecondaryFilmId,
  hasLeadScreens,
  hasInterleafScreen,
  onToggleInterleafScreen,
  wideLatitudeGov,
  onChangeWideLatitudeGov,
  compositeTimeCorrectionFactor,
  onChangeCompositeTimeCorrectionFactor,
  targetOpticalDensity,
  calcResult,
  singleBaselineResult,
  sourceChemicalSymbol,
}) => {
  const isAr = language === 'ar';
  const primarySpec = GE_STRUCTURIX_FILMS[primaryFilmId];
  const effectiveSecondaryId: GeFilmId =
    filmLoadingMode === 'dual_composite' ? primaryFilmId : secondaryFilmId;
  const secondarySpec = GE_STRUCTURIX_FILMS[effectiveSecondaryId];

  const isDual = filmLoadingMode !== 'single';
  const speedRatioF1OverF2 = Number(
    (primarySpec.relativeExposureFactor / secondarySpec.relativeExposureFactor).toFixed(2)
  );
  const speedRatioDisplay =
    filmLoadingMode === 'single'
      ? '1.00×'
      : filmLoadingMode === 'dual_composite'
      ? `1.00× (${primarySpec.code.replace('Structurix ', '')} + ${primarySpec.code.replace('Structurix ', '')})`
      : `${speedRatioF1OverF2.toFixed(2)}× (${primarySpec.code.replace('Structurix ', '')}/${secondarySpec.code.replace('Structurix ', '')})`;

  const baselineSeconds = Math.max(1, singleBaselineResult.calculatedTotalSeconds);
  const deltaSeconds = calcResult.calculatedTotalSeconds - baselineSeconds;
  const deltaPct = Math.round((deltaSeconds / baselineSeconds) * 100);
  const deltaLabel =
    deltaSeconds === 0
      ? isAr
        ? '0% (الخط الأساسي)'
        : '0% vs Single'
      : `${deltaPct > 0 ? `+${deltaPct}%` : `${deltaPct}%`} (${deltaSeconds > 0 ? `+${deltaSeconds}s` : `${deltaSeconds}s`})`;

  const film1Density = calcResult.film1PredictedDensity;
  const film2Density = calcResult.film2PredictedDensity;
  const compositeDensity = calcResult.compositeSuperimposedDensity ?? film1Density;

  // Cassette SVG layout coordinates
  const beamEndX = 96;
  const cassetteLeft = 104;
  const cassetteRight = 356;
  const stackCenterY = 110;
  const stackTop = 36;
  const stackHeight = 148;

  const frontPbW = hasLeadScreens ? 16 : 0;
  const film1W = 36;
  const interleafW = isDual ? (hasInterleafScreen ? 10 : 6) : 0;
  const film2W = isDual ? 36 : 0;
  const backPbW = hasLeadScreens ? 18 : 0;

  const totalStackWidth =
    frontPbW +
    (hasLeadScreens ? 6 : 0) +
    film1W +
    (isDual ? 8 + interleafW + 8 + film2W : 0) +
    (hasLeadScreens ? 6 + backPbW : 0);
  const stackStartX = cassetteLeft + (cassetteRight - cassetteLeft - totalStackWidth) / 2;

  const frontPbX = stackStartX;
  const film1X = frontPbX + (hasLeadScreens ? frontPbW + 6 : 0);
  const interleafX = film1X + film1W + 8;
  const film2X = interleafX + interleafW + 8;
  const backPbX = (isDual ? film2X + film2W : film1X + film1W) + 6;

  // H&D Meter scale (0.0 to 4.5 H&D)
  const hdMin = 0;
  const hdMax = 4.5;
  const hdX0 = 26;
  const hdWidth = 348;
  const hdToX = (d: number) =>
    hdX0 + (Math.max(hdMin, Math.min(hdMax, d)) / hdMax) * hdWidth;

  const densityBarFillHeight = (d: number) =>
    Math.max(12, Math.min(stackHeight - 24, (d / 4.5) * (stackHeight - 24)));

  const handleSwapFilms = () => {
    if (filmLoadingMode !== 'dual_different') return;
    const prevPrimary = primaryFilmId;
    const prevSecondary = secondaryFilmId;
    onChangePrimaryFilmId(prevSecondary);
    onChangeSecondaryFilmId(prevPrimary);
  };

  return (
    <section
      data-testid="ge-multi-film-loading-visualizer"
      aria-label={isAr ? 'عارض تحميل الأفلام المتعددة' : 'Multi-Film Loading Visualizer'}
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 sm:p-6 space-y-5"
    >
      {/* Header & Mode Toggle Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
            <Layers className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
            <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
              {isAr ? 'عارض تحميل الأفلام المتعددة (Multi-Film Loading)' : 'Multi-Film Loading Visualizer'}
            </span>
            <span aria-hidden="true">·</span>
            <span>ASME Sec V T-282.1</span>
            <span aria-hidden="true">·</span>
            <span>{sourceChemicalSymbol}</span>
            <span aria-hidden="true">·</span>
            <span>
              {isAr ? `الهدف ${targetOpticalDensity.toFixed(1)} H&D` : `Target ${targetOpticalDensity.toFixed(1)} H&D`}
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {isAr
              ? 'بدّل بين التحميل الأحادي، والمزدوج المتراكب، وواسع المدى مع تحديث زمن التعريض تلقائياً حسب نسب سرعة الأفلام.'
              : 'Toggle between single, dual-composite, and wide-latitude cassette loading to recalculate exposure duration from film speed ratios.'}
          </p>
        </div>

        <div
          role="group"
          data-testid="ge-mfl-visualizer-mode-group"
          aria-label={isAr ? 'أوضاع تحميل الأفلام' : 'Multi-film loading configurations'}
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0"
        >
          {(
            [
              {
                id: 'single' as const,
                testId: 'ge-mfl-vis-mode-single',
                labelEn: 'Single Film',
                labelAr: 'فيلم أحادي',
              },
              {
                id: 'dual_composite' as const,
                testId: 'ge-mfl-vis-mode-dual-composite',
                labelEn: 'Dual-Composite',
                labelAr: 'مزدوج متراكب',
              },
              {
                id: 'dual_different' as const,
                testId: 'ge-mfl-vis-mode-wide-latitude',
                labelEn: 'Wide-Latitude',
                labelAr: 'واسع المدى',
              },
            ] as const
          ).map((opt) => {
            const active = filmLoadingMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                data-testid={opt.testId}
                aria-pressed={active}
                onClick={() => onSelectFilmLoadingMode(opt.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? opt.id === 'dual_composite'
                      ? 'bg-amber-500 text-slate-950'
                      : opt.id === 'dual_different'
                      ? 'bg-sky-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {isAr ? opt.labelAr : opt.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT STAGE: Film Pair Toolbar + Cassette Cross-Section SVG */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          {/* Film Speed & Layering Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-5 space-y-1">
              <label
                htmlFor="ge-mfl-vis-primary-film"
                className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-400 block"
              >
                {isDual
                  ? isAr
                    ? 'الفيلم الأمامي F1 (Front)'
                    : 'Front Film F1 (Speed Factor)'
                  : isAr
                  ? 'طبقة الفيلم F1'
                  : 'Primary Film F1'}
              </label>
              <select
                id="ge-mfl-vis-primary-film"
                data-testid="ge-mfl-vis-primary-film"
                value={primaryFilmId}
                onChange={(e) => onChangePrimaryFilmId(e.target.value as GeFilmId)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs font-mono text-slate-900 dark:text-slate-100 cursor-pointer"
              >
                {FILM_KEYS.map((key) => {
                  const f = GE_STRUCTURIX_FILMS[key];
                  return (
                    <option key={key} value={key}>
                      {f.code} · {f.speedRating} (×{f.relativeExposureFactor})
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="sm:col-span-2 flex justify-center">
              <button
                type="button"
                data-testid="ge-mfl-vis-swap-films-btn"
                disabled={filmLoadingMode !== 'dual_different'}
                onClick={handleSwapFilms}
                title={
                  isAr
                    ? 'تبديل الفيلم الأمامي والخلفي في وضع واسع المدى'
                    : 'Swap Front F1 and Back F2 films in Wide-Latitude mode'
                }
                className="w-full sm:w-auto px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-mono font-bold text-slate-700 dark:text-slate-200 hover:border-sky-500 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'تبديل' : 'Swap'}</span>
              </button>
            </div>

            <div className="sm:col-span-5 space-y-1">
              <label
                htmlFor="ge-mfl-vis-secondary-film"
                className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-400 block"
              >
                {filmLoadingMode === 'single'
                  ? isAr
                    ? 'الفيلم الخلفي F2 (غير مستخدم)'
                    : 'Back Film F2 (Inactive in Single)'
                  : filmLoadingMode === 'dual_composite'
                  ? isAr
                    ? 'الفيلم الخلفي F2 (مطابق لـ F1)'
                    : 'Back Film F2 (Matched Pair)'
                  : isAr
                  ? 'الفيلم الخلفي F2 (السرعة الثانية)'
                  : 'Back Film F2 (Secondary Speed)'}
              </label>
              <select
                id="ge-mfl-vis-secondary-film"
                data-testid="ge-mfl-vis-secondary-film"
                value={effectiveSecondaryId}
                disabled={filmLoadingMode !== 'dual_different'}
                onChange={(e) => onChangeSecondaryFilmId(e.target.value as GeFilmId)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs font-mono text-slate-900 dark:text-slate-100 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
              >
                {FILM_KEYS.map((key) => {
                  const f = GE_STRUCTURIX_FILMS[key];
                  return (
                    <option key={key} value={key}>
                      {f.code} · {f.speedRating} (×{f.relativeExposureFactor})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* Mode-Specific Ratio / Interleaf Controls */}
          {filmLoadingMode === 'dual_composite' && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/5 px-3.5 py-2.5 text-xs font-mono">
              <div className="text-slate-700 dark:text-slate-300">
                <span className="font-bold text-amber-600 dark:text-amber-400">
                  {isAr ? 'معامل الزمن المتراكب:' : 'Composite Time Factor:'}
                </span>{' '}
                <span className="tabular-nums font-bold">
                  ×{compositeTimeCorrectionFactor.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {[0.45, 0.55, 0.7].map((presetVal) => (
                  <button
                    key={presetVal}
                    type="button"
                    data-testid={`ge-mfl-vis-comp-preset-${presetVal}`}
                    onClick={() => onChangeCompositeTimeCorrectionFactor(presetVal)}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                      Math.abs(compositeTimeCorrectionFactor - presetVal) < 0.015
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {presetVal.toFixed(2)}×{presetVal === 0.55 ? ' Std' : ''}
                  </button>
                ))}
              </div>
            </div>
          )}

          {filmLoadingMode === 'dual_different' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-xl border border-sky-500/35 bg-sky-500/5 px-3.5 py-2.5 text-xs font-mono items-center">
              <div className="space-y-1">
                <label
                  htmlFor="ge-mfl-vis-gov-select"
                  className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block"
                >
                  {isAr ? 'توجيه زمن التعريض:' : 'Governing Speed Strategy:'}
                </label>
                <select
                  id="ge-mfl-vis-gov-select"
                  data-testid="ge-mfl-vis-gov-select"
                  value={wideLatitudeGov}
                  onChange={(e) => onChangeWideLatitudeGov(e.target.value as GeWideLatitudeGoverning)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 cursor-pointer"
                >
                  <option value="balanced_latitude">
                    {isAr ? 'توازن المدى (Geometric Mean)' : 'Balanced Latitude (Geometric Mean)'}
                  </option>
                  <option value="primary_film">
                    {isAr ? 'حكم الفيلم الأمامي F1' : 'Primary Film F1 Governs'}
                  </option>
                  <option value="secondary_film">
                    {isAr ? 'حكم الفيلم الخلفي F2' : 'Secondary Film F2 Governs'}
                  </option>
                </select>
              </div>

              <label className="flex items-center justify-between gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 cursor-pointer">
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'رقاقة رصاص وسطى 0.025mm Pb' : 'Interleaf 0.025mm Pb Foil'}
                </span>
                <input
                  type="checkbox"
                  data-testid="ge-mfl-vis-interleaf-toggle"
                  checked={hasInterleafScreen}
                  onChange={(e) => onToggleInterleafScreen(e.target.checked)}
                  className="w-4 h-4 accent-sky-600 cursor-pointer"
                />
              </label>
            </div>
          )}

          {/* Interactive Cassette Cross-Section SVG */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-3 overflow-x-auto">
            <svg
              viewBox="0 0 560 220"
              data-testid="ge-mfl-cassette-svg"
              className="w-full h-auto min-w-[460px] select-none"
              role="img"
              aria-label={
                isAr
                  ? 'مقطع كاسيت تحميل الأفلام المتعددة ومستوى القراءة'
                  : 'Cross-section schematic of multi-film cassette loading and negatoscope readout'
              }
            >
              {/* Zone Labels */}
              <text x="48" y="18" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">
                RADIATION
              </text>
              <text x="230" y="18" fill="#e2e8f0" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                CASSETTE STACK ({filmLoadingMode === 'single' ? '1 FILM' : filmLoadingMode === 'dual_composite' ? '2× COMPOSITE' : '2× WIDE-LATITUDE'})
              </text>
              <text x="462" y="18" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">
                VIEWING OUTPUT
              </text>

              {/* Incident Attenuated Radiation Rays */}
              {[68, 96, 124, 152].map((ry) => (
                <g key={ry}>
                  <line
                    x1="14"
                    y1={ry}
                    x2={beamEndX}
                    y2={ry}
                    stroke="#f59e0b"
                    strokeWidth="1.6"
                    className="sim-dash-flow-fast sim-smooth-geom"
                  />
                  <polygon
                    points={`${beamEndX},${ry} ${beamEndX - 6},${ry - 3.5} ${beamEndX - 6},${ry + 3.5}`}
                    fill="#f59e0b"
                    className="sim-pulse-glow"
                  />
                </g>
              ))}
              <text x="52" y="48" fill="#fbbf24" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
                I_exit ({sourceChemicalSymbol})
              </text>

              {/* Light-Tight Cassette Frame */}
              <rect
                x={cassetteLeft}
                y={stackTop - 10}
                width={cassetteRight - cassetteLeft}
                height={stackHeight + 20}
                rx="6"
                fill="#0b1220"
                stroke="#334155"
                strokeWidth="1.5"
              />

              {/* Front Pb Screen */}
              {hasLeadScreens && (
                <g data-testid="ge-mfl-layer-front-pb">
                  <rect
                    x={frontPbX}
                    y={stackTop}
                    width={frontPbW}
                    height={stackHeight}
                    rx="2"
                    fill="#475569"
                    stroke="#94a3b8"
                    strokeWidth="1"
                  />
                  <text
                    x={frontPbX + frontPbW / 2}
                    y={stackCenterY}
                    fill="#f8fafc"
                    fontSize="8"
                    fontFamily="monospace"
                    textAnchor="middle"
                    transform={`rotate(-90 ${frontPbX + frontPbW / 2} ${stackCenterY})`}
                  >
                    Pb 0.125mm
                  </text>
                </g>
              )}

              {/* Primary Film F1 */}
              <g data-testid="ge-mfl-layer-f1">
                <rect
                  x={film1X}
                  y={stackTop}
                  width={film1W}
                  height={stackHeight}
                  rx="3"
                  fill="#064e3b"
                  fillOpacity="0.4"
                  stroke="#10b981"
                  strokeWidth="1.5"
                />
                {/* Optical Density Bar Fill inside F1 */}
                <rect
                  x={film1X + 4}
                  y={stackTop + stackHeight - 12 - densityBarFillHeight(film1Density)}
                  width={film1W - 8}
                  height={densityBarFillHeight(film1Density)}
                  rx="2"
                  fill="#10b981"
                  fillOpacity="0.55"
                />
                <text
                  x={film1X + film1W / 2}
                  y={stackTop + 14}
                  fill="#6ee7b7"
                  fontSize="8.5"
                  fontWeight="bold"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  F1:{primarySpec.code.replace('Structurix ', '')}
                </text>
                <text
                  x={film1X + film1W / 2}
                  y={stackTop + stackHeight - 4}
                  fill="#e2e8f0"
                  fontSize="8"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  {film1Density.toFixed(2)}D
                </text>
              </g>

              {/* Dual-Mode Interleaf & Secondary Film F2 */}
              {isDual && (
                <>
                  <g data-testid="ge-mfl-layer-interleaf">
                    {hasInterleafScreen ? (
                      <>
                        <rect
                          x={interleafX}
                          y={stackTop}
                          width={interleafW}
                          height={stackHeight}
                          rx="1.5"
                          fill="#64748b"
                          stroke="#cbd5e1"
                          strokeWidth="0.9"
                        />
                        <text
                          x={interleafX + interleafW / 2}
                          y={stackTop + stackHeight + 22}
                          fill="#94a3b8"
                          fontSize="7.5"
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          0.025 Pb
                        </text>
                      </>
                    ) : (
                      <line
                        x1={interleafX + interleafW / 2}
                        y1={stackTop + 4}
                        x2={interleafX + interleafW / 2}
                        y2={stackTop + stackHeight - 4}
                        stroke="#475569"
                        strokeDasharray="3 3"
                        strokeWidth="1"
                      />
                    )}
                  </g>

                  <g data-testid="ge-mfl-layer-f2">
                    <rect
                      x={film2X}
                      y={stackTop}
                      width={film2W}
                      height={stackHeight}
                      rx="3"
                      fill="#0c4a6e"
                      fillOpacity="0.42"
                      stroke="#38bdf8"
                      strokeWidth="1.5"
                    />
                    <rect
                      x={film2X + 4}
                      y={stackTop + stackHeight - 12 - densityBarFillHeight(film2Density ?? film1Density)}
                      width={film2W - 8}
                      height={densityBarFillHeight(film2Density ?? film1Density)}
                      rx="2"
                      fill="#38bdf8"
                      fillOpacity="0.55"
                    />
                    <text
                      x={film2X + film2W / 2}
                      y={stackTop + 14}
                      fill="#7dd3fc"
                      fontSize="8.5"
                      fontWeight="bold"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      F2:{secondarySpec.code.replace('Structurix ', '')}
                    </text>
                    <text
                      x={film2X + film2W / 2}
                      y={stackTop + stackHeight - 4}
                      fill="#e2e8f0"
                      fontSize="8"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {(film2Density ?? 0).toFixed(2)}D
                    </text>
                  </g>
                </>
              )}

              {/* Back Pb Screen */}
              {hasLeadScreens && (
                <g data-testid="ge-mfl-layer-back-pb">
                  <rect
                    x={backPbX}
                    y={stackTop}
                    width={backPbW}
                    height={stackHeight}
                    rx="2"
                    fill="#475569"
                    stroke="#94a3b8"
                    strokeWidth="1"
                  />
                  <text
                    x={backPbX + backPbW / 2}
                    y={stackCenterY}
                    fill="#f8fafc"
                    fontSize="8"
                    fontFamily="monospace"
                    textAnchor="middle"
                    transform={`rotate(-90 ${backPbX + backPbW / 2} ${stackCenterY})`}
                  >
                    Pb 0.25mm
                  </text>
                </g>
              )}

              {/* Viewing Negatoscope Readout Panel */}
              <rect
                x="374"
                y="34"
                width="174"
                height="152"
                rx="8"
                fill="#0f172a"
                stroke={
                  filmLoadingMode === 'dual_composite'
                    ? '#f59e0b'
                    : filmLoadingMode === 'dual_different'
                    ? '#38bdf8'
                    : '#334155'
                }
                strokeWidth="1.2"
              />
              <text x="461" y="54" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
                {filmLoadingMode === 'single'
                  ? 'SINGLE VIEWER'
                  : filmLoadingMode === 'dual_composite'
                  ? 'SUPERIMPOSED VIEWING'
                  : 'DUAL-LATITUDE VIEWING'}
              </text>
              <text
                x="461"
                y="82"
                fill={
                  filmLoadingMode === 'dual_composite'
                    ? '#fbbf24'
                    : filmLoadingMode === 'dual_different'
                    ? '#38bdf8'
                    : '#10b981'
                }
                fontSize="16"
                fontWeight="bold"
                fontFamily="monospace"
                textAnchor="middle"
              >
                {filmLoadingMode === 'dual_composite'
                  ? `${compositeDensity.toFixed(2)} H&D`
                  : filmLoadingMode === 'dual_different'
                  ? `${film1Density.toFixed(2)} / ${(film2Density ?? 0).toFixed(2)} D`
                  : `${film1Density.toFixed(2)} H&D`}
              </text>
              <line x1="390" y1="94" x2="532" y2="94" stroke="#1e293b" strokeWidth="1" />
              <text x="461" y="114" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
                {filmLoadingMode === 'single'
                  ? `1× ${primarySpec.code}`
                  : filmLoadingMode === 'dual_composite'
                  ? `D1 (${film1Density.toFixed(2)}) + D2 (${(film2Density ?? 0).toFixed(2)})`
                  : `Ratio F1/F2: ${speedRatioF1OverF2.toFixed(2)}×`}
              </text>
              <text x="461" y="134" fill="#94a3b8" fontSize="8" fontFamily="monospace" textAnchor="middle">
                {filmLoadingMode === 'single'
                  ? `Speed Factor: ×${primarySpec.relativeExposureFactor}`
                  : filmLoadingMode === 'dual_composite'
                  ? `Time Scaling: ×${calcResult.multiFilmTimeFactor.toFixed(2)}`
                  : primarySpec.relativeExposureFactor >= secondarySpec.relativeExposureFactor
                  ? `Thin: ${primarySpec.code.replace('Structurix ', '')} | Thick: ${secondarySpec.code.replace('Structurix ', '')}`
                  : `Thick: ${primarySpec.code.replace('Structurix ', '')} | Thin: ${secondarySpec.code.replace('Structurix ', '')}`}
              </text>
              <text x="461" y="164" fill="#34d399" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                EXP: {calcResult.formattedDuration} ({calcResult.calculatedTotalSeconds}s)
              </text>
            </svg>
          </div>
        </div>

        {/* RIGHT STAGE: Speed Ratio & Exposure Duration Comparison Telemetry */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
          {/* Metric 1: Active Duration vs Single Baseline */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isAr ? 'مدة التعريض المحسوبة مقابل الأحادي' : 'Exposure Duration vs Single-Film Baseline'}
            </div>
            <div className="flex items-baseline justify-between gap-2 font-mono tabular-nums">
              <strong
                data-testid="ge-mfl-active-duration"
                className="text-2xl font-bold text-slate-900 dark:text-white"
              >
                {calcResult.formattedDuration}
                <span className="text-xs font-normal text-slate-500 dark:text-slate-400 ms-1.5">
                  ({calcResult.calculatedTotalSeconds}s)
                </span>
              </strong>
              <span
                className={`text-xs font-bold ${
                  deltaSeconds < 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : deltaSeconds > 0
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {deltaLabel}
              </span>
            </div>
            <div
              data-testid="ge-mfl-baseline-duration"
              className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums"
            >
              {isAr ? 'الخط الأساسي لفيلم واحد' : 'Single-film baseline'} ({primarySpec.code}):{' '}
              <strong className="text-slate-700 dark:text-slate-200">
                {singleBaselineResult.formattedDuration} ({singleBaselineResult.calculatedTotalSeconds}s)
              </strong>
            </div>
          </div>

          {/* Metric 2: Film Speed Ratio & Time Multiplier */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <span>{isAr ? 'نسبة سرعة الأفلام ومعامل الزمن' : 'Film Speed Ratio & Time Multiplier'}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 font-mono tabular-nums">
              <div>
                <div className="text-[10px] text-slate-500">
                  {isAr ? 'نسبة السرعة (F1 / F2)' : 'Speed Ratio (F1 / F2)'}
                </div>
                <div
                  data-testid="ge-mfl-speed-ratio"
                  className="text-sm font-bold text-sky-600 dark:text-sky-400"
                >
                  {speedRatioDisplay}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500">
                  {isAr ? 'معامل زمن التعريض' : 'Exposure Multiplier'}
                </div>
                <div
                  data-testid="ge-mfl-time-multiplier"
                  className="text-sm font-bold text-amber-600 dark:text-amber-400"
                >
                  ×{calcResult.multiFilmTimeFactor.toFixed(2)}
                </div>
              </div>
            </div>
            <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-800">
              {calcResult.speedRatioDescription}
            </div>
          </div>

          {/* Metric 3: Optical Density & Wide-Latitude H&D Span Chart */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-300">
              <span className="font-bold">
                {isAr ? 'نطاق الكثافة البصرية (H&D Latitude)' : 'Optical Density Span (ASME 2.0–4.0 H&D)'}
              </span>
              <span className="text-slate-500 tabular-nums">0.0 – 4.5 H&D</span>
            </div>

            <svg
              viewBox="0 0 400 78"
              data-testid="ge-mfl-latitude-svg"
              className="w-full h-auto select-none"
              role="img"
              aria-label={isAr ? 'مقياس الكثافة البصرية H&D للأفلام' : 'Optical density H&D latitude scale'}
            >
              {/* Scale Bar */}
              <rect x={hdX0} y="24" width={hdWidth} height="16" rx="4" fill="#1e293b" />
              {/* Acceptable ASME Band 2.0 - 4.0 H&D */}
              <rect
                x={hdToX(2.0)}
                y="24"
                width={hdToX(4.0) - hdToX(2.0)}
                height="16"
                fill="#10b981"
                fillOpacity="0.22"
                stroke="#10b981"
                strokeWidth="0.9"
                className="sim-dash-flow"
              />

              {/* Axis ticks */}
              {[0, 1.0, 2.0, 3.0, 4.0, 4.5].map((tick) => {
                const tx = hdToX(tick);
                return (
                  <g key={tick}>
                    <line x1={tx} y1="40" x2={tx} y2="46" stroke="#64748b" strokeWidth="1" />
                    <text
                      x={tx}
                      y="58"
                      fill="#94a3b8"
                      fontSize="8.5"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {tick.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* F1 Marker */}
              <circle cx={hdToX(film1Density)} cy="32" r="9" fill="none" stroke="#10b981" strokeOpacity="0.6" strokeWidth="1.4" className="sim-heat-ripple sim-smooth-geom" />
              <circle cx={hdToX(film1Density)} cy="32" r="5" fill="#10b981" stroke="#ffffff" strokeWidth="1.2" className="sim-pulse-glow sim-smooth-geom" />
              <text
                x={hdToX(film1Density)}
                y="15"
                fill="#10b981"
                fontSize="8.5"
                fontWeight="bold"
                fontFamily="monospace"
                textAnchor="middle"
              >
                F1:{film1Density.toFixed(2)}
              </text>

              {/* F2 Marker */}
              {isDual && film2Density !== undefined && (
                <>
                  <circle cx={hdToX(film2Density)} cy="32" r="9" fill="none" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.4" className="sim-heat-ripple sim-smooth-geom" />
                  <circle cx={hdToX(film2Density)} cy="32" r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.2" className="sim-pulse-glow sim-smooth-geom" />
                  <text
                    x={hdToX(film2Density)}
                    y="72"
                    fill="#38bdf8"
                    fontSize="8.5"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    F2:{film2Density.toFixed(2)}
                  </text>
                </>
              )}

              {/* Superimposed Composite Marker */}
              {filmLoadingMode === 'dual_composite' && (
                <>
                  <circle cx={hdToX(compositeDensity)} cy="32" r="9.5" fill="none" stroke="#f59e0b" strokeOpacity="0.6" strokeWidth="1.4" className="sim-heat-ripple sim-smooth-geom" />
                  <circle cx={hdToX(compositeDensity)} cy="32" r="5.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.4" className="sim-pulse-glow sim-smooth-geom" />
                  <text
                    x={hdToX(compositeDensity)}
                    y="15"
                    fill="#f59e0b"
                    fontSize="8.5"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    Σ:{compositeDensity.toFixed(2)}
                  </text>
                </>
              )}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
