import React, { useMemo, useState, useCallback, useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { Activity, Calendar, Check, Crosshair, ImageDown, Layers, Pause, Play, RotateCcw } from 'lucide-react';
import {
  GE_ISOTOPES,
  GeIsotopeSpec,
  GeSourceType,
  calculateIsotopeDecay
} from '../../../utils/geExposureTimeEngine';
import { exportDossierChartPng } from '../../../utils/dossierChartExport';

export interface DecayCurvePoint {
  dayOffset: number;
  date: Date;
  isoDate: string;
  activityCi: number;
  fractionRemaining: number;
  percentRemaining: number;
}

export interface IsotopeDecayCurveChartProps {
  isotope: GeIsotopeSpec;
  initialActivityCi: number;
  initialCalibrationDate: string;
  measurementDate: string;
  onChangeMeasurementDate?: (newDate: string) => void;
  language: 'en' | 'ar';
  horizonHalfLives?: 2 | 3 | 5;
  onChangeHorizonHalfLives?: (mult: 2 | 3 | 5) => void;
  isPlaybackActive?: boolean;
  onTogglePlayback?: () => void;
  playbackSpeed?: 0.5 | 1 | 2;
  onChangePlaybackSpeed?: (speed: 0.5 | 1 | 2) => void;
  onSelectSourceType?: (source: GeSourceType) => void;
}

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function parseIsoDateUtc(dateStr: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec((dateStr || '').trim());
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    return new Date(Date.UTC(year, month, day));
  }
  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) {
    return new Date(Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate()));
  }
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

export function formatUtcDateIso(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addUtcDays(baseDate: Date, days: number): Date {
  return new Date(baseDate.getTime() + Math.round(days) * MS_PER_DAY);
}

const COMPARISON_COLORS: Record<string, string> = {
  ir192: '#f59e0b',
  se75: '#06b6d4',
  co60: '#8b5cf6',
  yb169: '#10b981'
};

export const IsotopeDecayCurveChart: React.FC<IsotopeDecayCurveChartProps> = ({
  isotope,
  initialActivityCi,
  initialCalibrationDate,
  measurementDate,
  onChangeMeasurementDate,
  language,
  horizonHalfLives: controlledHorizonHalfLives,
  onChangeHorizonHalfLives,
  isPlaybackActive = false,
  onTogglePlayback,
  playbackSpeed = 1,
  onChangePlaybackSpeed,
  onSelectSourceType
}) => {
  const isAr = language === 'ar';
  const [uncontrolledHorizonHalfLives, setUncontrolledHorizonHalfLives] = useState<2 | 3 | 5>(3);
  const horizonHalfLives = controlledHorizonHalfLives ?? uncontrolledHorizonHalfLives;
  const setHorizonHalfLives = (mult: 2 | 3 | 5) => {
    setUncontrolledHorizonHalfLives(mult);
    onChangeHorizonHalfLives?.(mult);
  };
  const [showCompareIsotopes, setShowCompareIsotopes] = useState<boolean>(false);
  const [hoverDayOffset, setHoverDayOffset] = useState<number | null>(null);
  const [isScrubberHovered, setIsScrubberHovered] = useState<boolean>(false);
  const [isScrubberFocused, setIsScrubberFocused] = useState<boolean>(false);
  const [isScrubberDragging, setIsScrubberDragging] = useState<boolean>(false);
  const [chartSavedConfirmed, setChartSavedConfirmed] = useState<boolean>(false);
  const isScrubberDraggingRef = useRef<boolean>(false);
  const decaySvgRef = useRef<SVGSVGElement | null>(null);
  const linePathRef = useRef<SVGPathElement | null>(null);
  const haloPathRef = useRef<SVGPathElement | null>(null);
  const areaPathRef = useRef<SVGPathElement | null>(null);
  const a0LineRef = useRef<SVGLineElement | null>(null);
  const gradStopTopRef = useRef<SVGStopElement | null>(null);
  const gradStopBottomRef = useRef<SVGStopElement | null>(null);
  const compareGroupRef = useRef<SVGGElement | null>(null);
  const milestonesGroupRef = useRef<SVGGElement | null>(null);
  const shotLineRef = useRef<SVGLineElement | null>(null);
  const shotHLineRef = useRef<SVGLineElement | null>(null);
  const shotDotRef = useRef<SVGCircleElement | null>(null);
  const shotLabelRef = useRef<SVGTextElement | null>(null);
  const initialLinePathRef = useRef<string | null>(null);
  const initialAreaPathRef = useRef<string | null>(null);
  const initialStrokeColorRef = useRef<string | null>(null);
  const initialA0YRef = useRef<number | null>(null);
  const renderedScreenPointsRef = useRef<Array<{ x: number; y: number }>>([]);
  const renderedShotRef = useRef<{ x: number; y: number } | null>(null);
  const renderedMilestonesRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const renderedComparePointsRef = useRef<Record<string, Array<{ x: number; y: number }>>>({});
  const renderedComparePathsRef = useRef<Record<string, string>>({});
  const prevHeaderIsotopeIdRef = useRef<string>(isotope.id);
  const [hasSwitchedSource, setHasSwitchedSource] = useState<boolean>(false);
  const prevCurveMetaRef = useRef<{
    initialCi: number;
    isotopeId: string;
    isGamma: boolean;
    domainMaxDays: number;
    initialCalibrationDate: string;
    activeColor: string;
  } | null>(null);
  const prevMilestoneMetaRef = useRef<{
    initialCi: number;
    isotopeId: string;
    isGamma: boolean;
    domainMaxDays: number;
    initialCalibrationDate: string;
  } | null>(null);
  const prevShotMetaRef = useRef<{
    initialCi: number;
    isotopeId: string;
    isGamma: boolean;
    domainMaxDays: number;
    initialCalibrationDate: string;
    clampedShotDays: number;
  } | null>(null);
  const saveChartTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (saveChartTimeoutRef.current) {
        clearTimeout(saveChartTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isScrubberDragging) return;
    const handlePointerEnd = () => {
      isScrubberDraggingRef.current = false;
      setIsScrubberDragging(false);
    };
    window.addEventListener('pointerup', handlePointerEnd);
    window.addEventListener('pointercancel', handlePointerEnd);
    return () => {
      window.removeEventListener('pointerup', handlePointerEnd);
      window.removeEventListener('pointercancel', handlePointerEnd);
    };
  }, [isScrubberDragging]);

  const safeInitialCi = Math.max(1, Number.isFinite(initialActivityCi) ? initialActivityCi : 45);
  const isGamma = isotope.category === 'gamma' && isotope.halfLifeDays > 0;
  const yAxisMax = useMemo(() => {
    if (!isGamma) return safeInitialCi;
    return Math.max(200, Math.ceil(safeInitialCi / 50) * 50);
  }, [isGamma, safeInitialCi]);

  const calibDateUtc = useMemo(
    () => parseIsoDateUtc(initialCalibrationDate),
    [initialCalibrationDate]
  );
  const shotDateUtc = useMemo(
    () => parseIsoDateUtc(measurementDate),
    [measurementDate]
  );

  const rawSignedDays = useMemo(
    () => Math.round((shotDateUtc.getTime() - calibDateUtc.getTime()) / MS_PER_DAY),
    [calibDateUtc, shotDateUtc]
  );

  const liveDecay = useMemo(
    () =>
      calculateIsotopeDecay(
        safeInitialCi,
        initialCalibrationDate,
        measurementDate,
        isotope.halfLifeDays
      ),
    [safeInitialCi, initialCalibrationDate, measurementDate, isotope.halfLifeDays]
  );

  // SVG Layout Geometry
  const svgWidth = 760;
  const svgHeight = 300;
  const margin = { top: 32, right: 56, bottom: 48, left: 58 };
  const plotWidth = svgWidth - margin.left - margin.right;
  const plotHeight = svgHeight - margin.top - margin.bottom;

  // Dynamic X-domain spanning chosen half-life multiples & always enclosing current shot date
  const domainMaxDays = useMemo(() => {
    if (!isGamma) return 180;
    const baseSpan = Math.ceil(isotope.halfLifeDays * horizonHalfLives);
    const shotBound = Math.max(0, liveDecay.daysElapsed);
    if (shotBound > baseSpan * 0.92) {
      return Math.ceil(Math.max(shotBound * 1.15, shotBound + isotope.halfLifeDays * 0.25));
    }
    return Math.max(30, baseSpan);
  }, [isGamma, isotope.halfLifeDays, horizonHalfLives, liveDecay.daysElapsed]);

  const domainEndDate = useMemo(
    () => addUtcDays(calibDateUtc, domainMaxDays),
    [calibDateUtc, domainMaxDays]
  );

  // D3 Scales
  const xTimeScale = useMemo(
    () =>
      d3
        .scaleUtc()
        .domain([calibDateUtc, domainEndDate])
        .range([margin.left, svgWidth - margin.right]),
    [calibDateUtc, domainEndDate, margin.left, margin.right, svgWidth]
  );

  const xDayScale = useMemo(
    () =>
      d3
        .scaleLinear()
        .domain([0, domainMaxDays])
        .range([margin.left, svgWidth - margin.right])
        .clamp(true),
    [domainMaxDays, margin.left, margin.right, svgWidth]
  );

  const yScale = useMemo(
    () =>
      d3
        .scaleLinear()
        .domain([0, yAxisMax])
        .range([svgHeight - margin.bottom, margin.top]),
    [yAxisMax, svgHeight, margin.bottom, margin.top]
  );

  // Sample points along the exponential decay curve
  const curvePoints = useMemo<DecayCurvePoint[]>(() => {
    const sampleCount = 120;
    const pts: DecayCurvePoint[] = [];
    for (let i = 0; i <= sampleCount; i++) {
      const dayOffset = (i / sampleCount) * domainMaxDays;
      const date = new Date(calibDateUtc.getTime() + dayOffset * MS_PER_DAY);
      const fraction = isGamma ? Math.pow(0.5, dayOffset / isotope.halfLifeDays) : 1;
      const activityCi = safeInitialCi * fraction;
      pts.push({
        dayOffset,
        date,
        isoDate: formatUtcDateIso(date),
        activityCi,
        fractionRemaining: fraction,
        percentRemaining: fraction * 100
      });
    }
    return pts;
  }, [calibDateUtc, domainMaxDays, isGamma, isotope.halfLifeDays, safeInitialCi]);

  const targetScreenPoints = useMemo(
    () =>
      curvePoints.map((pt) => ({
        x: xDayScale(pt.dayOffset),
        y: yScale(pt.activityCi)
      })),
    [curvePoints, xDayScale, yScale]
  );

  const baselineY = yScale(0);

  // D3 Line & Area generators
  const linePath = useMemo(() => {
    const generator = d3
      .line<{ x: number; y: number }>()
      .x((d) => d.x)
      .y((d) => d.y)
      .curve(d3.curveMonotoneX);
    return generator(targetScreenPoints) || '';
  }, [targetScreenPoints]);

  const areaPath = useMemo(() => {
    const generator = d3
      .area<{ x: number; y: number }>()
      .x((d) => d.x)
      .y0(baselineY)
      .y1((d) => d.y)
      .curve(d3.curveMonotoneX);
    return generator(targetScreenPoints) || '';
  }, [targetScreenPoints, baselineY]);

  const activeColor = isGamma ? COMPARISON_COLORS[isotope.id] || '#f59e0b' : '#06b6d4';
  const a0Y = yScale(safeInitialCi);

  // Half-life milestone coordinates (1 T1/2 = 50%, 2 T1/2 = 25%, etc.)
  const halfLifeMilestones = useMemo(() => {
    if (!isGamma) return [];
    const milestones: Array<{
      index: number;
      dayOffset: number;
      x: number;
      y: number;
      activityCi: number;
      percent: number;
      isoDate: string;
    }> = [];
    const maxN = Math.floor(domainMaxDays / isotope.halfLifeDays);
    for (let n = 1; n <= Math.min(maxN, 5); n++) {
      const dayOffset = n * isotope.halfLifeDays;
      const fraction = Math.pow(0.5, n);
      const activityCi = safeInitialCi * fraction;
      milestones.push({
        index: n,
        dayOffset,
        x: xDayScale(dayOffset),
        y: yScale(activityCi),
        activityCi,
        percent: fraction * 100,
        isoDate: formatUtcDateIso(addUtcDays(calibDateUtc, dayOffset))
      });
    }
    return milestones;
  }, [isGamma, domainMaxDays, isotope.halfLifeDays, safeInitialCi, xDayScale, yScale, calibDateUtc]);

  // Vertical Shot Date Coordinates
  const clampedShotDays = Math.max(0, liveDecay.daysElapsed);
  const shotX = xDayScale(clampedShotDays);
  const shotY = yScale(isGamma ? liveDecay.currentCi : safeInitialCi);
  const shotPercentRemaining = isGamma
    ? Number((liveDecay.fractionRemaining * 100).toFixed(1))
    : 100;
  const shotLabelAnchor =
    shotX > svgWidth - margin.right - 135
      ? 'end'
      : shotX < margin.left + 115
      ? 'start'
      : 'middle';

  // Optional comparison curves for the other gamma isotopes on the same day domain
  const comparisonCurves = useMemo(() => {
    if (!isGamma || !showCompareIsotopes) return [];
    const gammaKeys: GeSourceType[] = ['ir192', 'se75', 'co60', 'yb169'];
    const generator = d3
      .line<{ x: number; y: number }>()
      .x((d) => d.x)
      .y((d) => d.y)
      .curve(d3.curveMonotoneX);
    return gammaKeys
      .filter((k) => k !== isotope.id)
      .map((k) => {
        const spec = GE_ISOTOPES[k];
        const screenPoints: Array<{ x: number; y: number }> = [];
        const steps = 80;
        for (let i = 0; i <= steps; i++) {
          const dayOffset = (i / steps) * domainMaxDays;
          const frac = Math.pow(0.5, dayOffset / spec.halfLifeDays);
          screenPoints.push({
            x: xDayScale(dayOffset),
            y: yScale(safeInitialCi * frac)
          });
        }
        const path = generator(screenPoints) || '';
        return {
          spec,
          color: COMPARISON_COLORS[k] || '#94a3b8',
          screenPoints,
          path
        };
      });
  }, [isGamma, showCompareIsotopes, isotope.id, domainMaxDays, safeInitialCi, xDayScale, yScale]);

  if (initialLinePathRef.current === null) {
    initialLinePathRef.current = linePath;
  }
  if (initialAreaPathRef.current === null) {
    initialAreaPathRef.current = areaPath;
  }
  if (initialStrokeColorRef.current === null) {
    initialStrokeColorRef.current = activeColor;
  }
  if (initialA0YRef.current === null) {
    initialA0YRef.current = a0Y;
  }
  if (renderedShotRef.current === null) {
    renderedShotRef.current = { x: shotX, y: shotY };
  }

  useEffect(() => {
    if (prevHeaderIsotopeIdRef.current !== isotope.id) {
      prevHeaderIsotopeIdRef.current = isotope.id;
      setHasSwitchedSource(true);
    }
  }, [isotope.id]);

  // Smoothly animate D3 decay curve path, phosphor halo, shaded area, gradient stops, and A0 reference line
  useEffect(() => {
    const lineEl = linePathRef.current;
    const haloEl = haloPathRef.current;
    const areaEl = areaPathRef.current;
    const a0El = a0LineRef.current;
    const stopTopEl = gradStopTopRef.current;
    const stopBottomEl = gradStopBottomRef.current;
    if (!lineEl) return;

    const nextMeta = {
      initialCi: safeInitialCi,
      isotopeId: isotope.id,
      isGamma,
      domainMaxDays,
      initialCalibrationDate,
      activeColor
    };
    const prevMeta = prevCurveMetaRef.current;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isIsotopeSwitch =
      prevMeta !== null &&
      (prevMeta.isotopeId !== nextMeta.isotopeId || prevMeta.isGamma !== nextMeta.isGamma);

    const isHorizonOrCalibUpdate =
      prevMeta !== null &&
      (prevMeta.domainMaxDays !== nextMeta.domainMaxDays ||
        prevMeta.initialCalibrationDate !== nextMeta.initialCalibrationDate);

    const isInitialCiUpdate = prevMeta !== null && prevMeta.initialCi !== nextMeta.initialCi;

    const shouldAnimateCurve = isIsotopeSwitch || isHorizonOrCalibUpdate || isInitialCiUpdate;

    d3.select(lineEl).interrupt('decay-ci-transition');
    if (haloEl) {
      d3.select(haloEl).interrupt('decay-ci-transition');
    }
    if (areaEl) {
      d3.select(areaEl).interrupt('decay-ci-transition');
    }
    if (a0El) {
      d3.select(a0El).interrupt('decay-ci-transition');
    }
    if (stopTopEl) {
      d3.select(stopTopEl).interrupt('decay-ci-transition');
    }
    if (stopBottomEl) {
      d3.select(stopBottomEl).interrupt('decay-ci-transition');
    }

    if (
      !shouldAnimateCurve ||
      prefersReducedMotion ||
      renderedScreenPointsRef.current.length !== targetScreenPoints.length
    ) {
      lineEl.setAttribute('d', linePath);
      lineEl.setAttribute('stroke', activeColor);
      lineEl.setAttribute('stroke-width', '2.5');
      lineEl.setAttribute('data-transitioning', 'false');
      if (haloEl) {
        haloEl.setAttribute('d', linePath);
        haloEl.setAttribute('stroke', activeColor);
        haloEl.setAttribute('stroke-opacity', '0');
        haloEl.setAttribute('stroke-width', '4');
        haloEl.setAttribute('data-transitioning', 'false');
      }
      if (areaEl) {
        areaEl.setAttribute('d', areaPath);
      }
      if (a0El) {
        a0El.setAttribute('y1', String(a0Y));
        a0El.setAttribute('y2', String(a0Y));
        a0El.setAttribute('stroke', activeColor);
      }
      if (stopTopEl) {
        stopTopEl.setAttribute('stop-color', activeColor);
      }
      if (stopBottomEl) {
        stopBottomEl.setAttribute('stop-color', activeColor);
      }
      renderedScreenPointsRef.current = targetScreenPoints;
      prevCurveMetaRef.current = nextMeta;
      return;
    }

    const fromPoints = renderedScreenPointsRef.current;
    const fromColor = prevMeta?.activeColor || lineEl.getAttribute('stroke') || activeColor;
    const fromA0Y = a0El ? Number(a0El.getAttribute('y1')) || a0Y : a0Y;
    prevCurveMetaRef.current = nextMeta;

    const lineGenerator = d3
      .line<{ x: number; y: number }>()
      .x((d) => d.x)
      .y((d) => d.y)
      .curve(d3.curveMonotoneX);
    const areaGenerator = d3
      .area<{ x: number; y: number }>()
      .x((d) => d.x)
      .y0(baselineY)
      .y1((d) => d.y)
      .curve(d3.curveMonotoneX);

    const colorInterp = d3.interpolateRgb(fromColor, activeColor);
    const interpolatePoints = (progress: number) =>
      targetScreenPoints.map((toPt, idx) => {
        const fromPt = fromPoints[idx] ?? toPt;
        return {
          x: fromPt.x + (toPt.x - fromPt.x) * progress,
          y: fromPt.y + (toPt.y - fromPt.y) * progress
        };
      });

    // Apply an immediate initial morph step so switching curves starts gliding on the first frame
    const initialProgress = 0.04;
    const initialStepPts = interpolatePoints(initialProgress);
    const initialStepPath = lineGenerator(initialStepPts) || linePath;
    const initialStepColor = colorInterp(initialProgress);
    renderedScreenPointsRef.current = initialStepPts;
    lineEl.setAttribute('d', initialStepPath);
    lineEl.setAttribute('stroke', initialStepColor);
    lineEl.setAttribute('data-transitioning', 'true');
    if (haloEl) {
      haloEl.setAttribute('d', initialStepPath);
      haloEl.setAttribute('stroke', initialStepColor);
      haloEl.setAttribute('stroke-opacity', isIsotopeSwitch ? '0.26' : '0.12');
      haloEl.setAttribute('stroke-width', isIsotopeSwitch ? '7.5' : '5.5');
      haloEl.setAttribute('data-transitioning', 'true');
    }
    if (areaEl) {
      areaEl.setAttribute('d', areaGenerator(initialStepPts) || areaPath);
    }

    const durationMs = isIsotopeSwitch ? 560 : 460;

    d3.select(lineEl)
      .transition('decay-ci-transition')
      .duration(durationMs)
      .ease(d3.easeCubicInOut)
      .attrTween('d', () => {
        return (t: number) => {
          const progress = initialProgress + (1 - initialProgress) * t;
          const interpolated = interpolatePoints(progress);
          renderedScreenPointsRef.current = interpolated;
          return lineGenerator(interpolated) || '';
        };
      })
      .attrTween('stroke', () => (t: number) => colorInterp(initialProgress + (1 - initialProgress) * t))
      .attrTween('stroke-width', () =>
        isIsotopeSwitch
          ? (t: number) => String((2.5 + 0.7 * Math.sin(Math.PI * t)).toFixed(2))
          : () => '2.5'
      )
      .on('end', () => {
        renderedScreenPointsRef.current = targetScreenPoints;
        lineEl.setAttribute('d', linePath);
        lineEl.setAttribute('stroke', activeColor);
        lineEl.setAttribute('stroke-width', '2.5');
        lineEl.setAttribute('data-transitioning', 'false');
      })
      .on('interrupt', () => {
        lineEl.setAttribute('data-transitioning', 'false');
      });

    if (haloEl) {
      const peakHaloOpacity = isIsotopeSwitch ? 0.28 : 0.14;
      const peakHaloSpread = isIsotopeSwitch ? 6.5 : 3.5;
      d3.select(haloEl)
        .transition('decay-ci-transition')
        .duration(durationMs)
        .ease(d3.easeCubicInOut)
        .attrTween('d', () => {
          return (t: number) => {
            const progress = initialProgress + (1 - initialProgress) * t;
            return lineGenerator(interpolatePoints(progress)) || '';
          };
        })
        .attrTween('stroke', () => (t: number) => colorInterp(initialProgress + (1 - initialProgress) * t))
        .attrTween('stroke-opacity', () => (t: number) =>
          String((peakHaloOpacity * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.08))).toFixed(3))
        )
        .attrTween('stroke-width', () => (t: number) =>
          String((4 + peakHaloSpread * Math.sin(Math.PI * t)).toFixed(2))
        )
        .on('end', () => {
          haloEl.setAttribute('d', linePath);
          haloEl.setAttribute('stroke', activeColor);
          haloEl.setAttribute('stroke-opacity', '0');
          haloEl.setAttribute('stroke-width', '4');
          haloEl.setAttribute('data-transitioning', 'false');
        })
        .on('interrupt', () => {
          haloEl.setAttribute('stroke-opacity', '0');
          haloEl.setAttribute('data-transitioning', 'false');
        });
    }

    if (areaEl) {
      d3.select(areaEl)
        .transition('decay-ci-transition')
        .duration(durationMs)
        .ease(d3.easeCubicInOut)
        .attrTween('d', () => {
          return (t: number) => {
            const progress = initialProgress + (1 - initialProgress) * t;
            const interpolated = interpolatePoints(progress);
            return areaGenerator(interpolated) || '';
          };
        })
        .on('end', () => {
          areaEl.setAttribute('d', areaPath);
        });
    }

    if (a0El) {
      d3.select(a0El)
        .transition('decay-ci-transition')
        .duration(durationMs)
        .ease(d3.easeCubicInOut)
        .attrTween('y1', () => (t: number) => {
          const progress = initialProgress + (1 - initialProgress) * t;
          return String(fromA0Y + (a0Y - fromA0Y) * progress);
        })
        .attrTween('y2', () => (t: number) => {
          const progress = initialProgress + (1 - initialProgress) * t;
          return String(fromA0Y + (a0Y - fromA0Y) * progress);
        })
        .attrTween('stroke', () => (t: number) => colorInterp(initialProgress + (1 - initialProgress) * t))
        .on('end', () => {
          a0El.setAttribute('y1', String(a0Y));
          a0El.setAttribute('y2', String(a0Y));
          a0El.setAttribute('stroke', activeColor);
        });
    }

    if (stopTopEl) {
      d3.select(stopTopEl)
        .transition('decay-ci-transition')
        .duration(durationMs)
        .ease(d3.easeCubicInOut)
        .attrTween('stop-color', () => (t: number) => colorInterp(initialProgress + (1 - initialProgress) * t))
        .on('end', () => {
          stopTopEl.setAttribute('stop-color', activeColor);
        });
    }

    if (stopBottomEl) {
      d3.select(stopBottomEl)
        .transition('decay-ci-transition')
        .duration(durationMs)
        .ease(d3.easeCubicInOut)
        .attrTween('stop-color', () => (t: number) => colorInterp(initialProgress + (1 - initialProgress) * t))
        .on('end', () => {
          stopBottomEl.setAttribute('stop-color', activeColor);
        });
    }

    return () => {
      if (linePathRef.current) {
        d3.select(linePathRef.current).interrupt('decay-ci-transition');
      }
      if (haloPathRef.current) {
        d3.select(haloPathRef.current).interrupt('decay-ci-transition');
      }
      if (areaPathRef.current) {
        d3.select(areaPathRef.current).interrupt('decay-ci-transition');
      }
      if (a0LineRef.current) {
        d3.select(a0LineRef.current).interrupt('decay-ci-transition');
      }
      if (gradStopTopRef.current) {
        d3.select(gradStopTopRef.current).interrupt('decay-ci-transition');
      }
      if (gradStopBottomRef.current) {
        d3.select(gradStopBottomRef.current).interrupt('decay-ci-transition');
      }
    };
  }, [
    targetScreenPoints,
    linePath,
    areaPath,
    baselineY,
    a0Y,
    safeInitialCi,
    isotope.id,
    isGamma,
    domainMaxDays,
    initialCalibrationDate,
    activeColor
  ]);

  // Synchronize Half-Life Milestone guides, dots, and labels with curve morphing
  useEffect(() => {
    const groupEl = milestonesGroupRef.current;
    const nextMeta = {
      initialCi: safeInitialCi,
      isotopeId: isotope.id,
      isGamma,
      domainMaxDays,
      initialCalibrationDate
    };
    const prevMeta = prevMilestoneMetaRef.current;
    prevMilestoneMetaRef.current = nextMeta;

    if (!groupEl) {
      const resetMap = new Map<number, { x: number; y: number }>();
      for (const m of halfLifeMilestones) {
        resetMap.set(m.index, { x: m.x, y: m.y });
      }
      renderedMilestonesRef.current = resetMap;
      return;
    }

    d3.select(groupEl).interrupt('decay-milestone-transition');

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isIsotopeSwitch =
      prevMeta !== null &&
      (prevMeta.isotopeId !== nextMeta.isotopeId || prevMeta.isGamma !== nextMeta.isGamma);

    const isHorizonOrCalibUpdate =
      prevMeta !== null &&
      (prevMeta.domainMaxDays !== nextMeta.domainMaxDays ||
        prevMeta.initialCalibrationDate !== nextMeta.initialCalibrationDate);

    const isInitialCiUpdate = prevMeta !== null && prevMeta.initialCi !== nextMeta.initialCi;
    const shouldAnimate = isIsotopeSwitch || isHorizonOrCalibUpdate || isInitialCiUpdate;

    const applySnapshot = (progress: number, fromMap: Map<number, { x: number; y: number }>) => {
      const nextRendered = new Map<number, { x: number; y: number }>();
      for (const m of halfLifeMilestones) {
        const milestoneGroup = groupEl.querySelector<SVGGElement>(
          `[data-milestone-index="${m.index}"]`
        );
        const prevPt = fromMap.get(m.index);
        const startX = prevPt ? prevPt.x : m.x;
        const startY = prevPt ? prevPt.y : Math.max(margin.top, m.y - 10);
        const curX = startX + (m.x - startX) * progress;
        const curY = startY + (m.y - startY) * progress;
        nextRendered.set(m.index, { x: curX, y: curY });

        if (!milestoneGroup) continue;
        const line = milestoneGroup.querySelector('line');
        const circle = milestoneGroup.querySelector('circle');
        const text = milestoneGroup.querySelector('text');
        if (line) {
          line.setAttribute('x1', String(curX));
          line.setAttribute('x2', String(curX));
          line.setAttribute('y1', String(curY));
          line.setAttribute('y2', String(svgHeight - margin.bottom));
        }
        if (circle) {
          circle.setAttribute('cx', String(curX));
          circle.setAttribute('cy', String(curY));
        }
        if (text) {
          text.setAttribute('x', String(curX));
          text.setAttribute('y', String(curY - 8));
        }
        if (!prevPt && progress < 1) {
          milestoneGroup.setAttribute('opacity', String((0.18 + 0.82 * progress).toFixed(3)));
        } else {
          milestoneGroup.setAttribute('opacity', '1');
        }
      }
      renderedMilestonesRef.current = nextRendered;
    };

    if (!shouldAnimate || prefersReducedMotion || !isGamma || halfLifeMilestones.length === 0) {
      applySnapshot(1, new Map());
      groupEl.setAttribute('data-transitioning', 'false');
      return;
    }

    const fromMap = new Map(renderedMilestonesRef.current);
    const initialProgress = 0.04;
    const durationMs = isIsotopeSwitch ? 560 : 460;
    groupEl.setAttribute('data-transitioning', 'true');
    applySnapshot(initialProgress, fromMap);

    d3.select(groupEl)
      .transition('decay-milestone-transition')
      .duration(durationMs)
      .ease(d3.easeCubicInOut)
      .tween('milestones', () => (t: number) => {
        const progress = initialProgress + (1 - initialProgress) * t;
        applySnapshot(progress, fromMap);
      })
      .on('end', () => {
        applySnapshot(1, fromMap);
        groupEl.setAttribute('data-transitioning', 'false');
      })
      .on('interrupt', () => {
        groupEl.setAttribute('data-transitioning', 'false');
      });

    return () => {
      if (milestonesGroupRef.current) {
        d3.select(milestonesGroupRef.current).interrupt('decay-milestone-transition');
      }
    };
  }, [
    halfLifeMilestones,
    isotope.id,
    isGamma,
    domainMaxDays,
    safeInitialCi,
    initialCalibrationDate,
    margin.top,
    margin.bottom,
    svgHeight
  ]);

  // Synchronize Shot Date vertical marker, horizontal guide, dot, and label with curve morphing
  useEffect(() => {
    const shotLineEl = shotLineRef.current;
    const shotHLineEl = shotHLineRef.current;
    const shotDotEl = shotDotRef.current;
    const shotLabelEl = shotLabelRef.current;

    const nextMeta = {
      initialCi: safeInitialCi,
      isotopeId: isotope.id,
      isGamma,
      domainMaxDays,
      initialCalibrationDate,
      clampedShotDays
    };
    const prevMeta = prevShotMetaRef.current;
    prevShotMetaRef.current = nextMeta;

    if (!shotLineEl) {
      renderedShotRef.current = { x: shotX, y: shotY };
      return;
    }

    d3.select(shotLineEl).interrupt('decay-shot-transition');

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isIsotopeSwitch =
      prevMeta !== null &&
      (prevMeta.isotopeId !== nextMeta.isotopeId || prevMeta.isGamma !== nextMeta.isGamma);

    const isHorizonOrCalibUpdate =
      prevMeta !== null &&
      (prevMeta.domainMaxDays !== nextMeta.domainMaxDays ||
        prevMeta.initialCalibrationDate !== nextMeta.initialCalibrationDate);

    const isInitialCiUpdate = prevMeta !== null && prevMeta.initialCi !== nextMeta.initialCi;
    const isShotDateJump =
      prevMeta !== null &&
      !isIsotopeSwitch &&
      !isHorizonOrCalibUpdate &&
      !isInitialCiUpdate &&
      prevMeta.clampedShotDays !== nextMeta.clampedShotDays;

    const shouldAnimateShot =
      (isIsotopeSwitch || isHorizonOrCalibUpdate || isInitialCiUpdate || isShotDateJump) &&
      !isPlaybackActive &&
      !(isShotDateJump && isScrubberDraggingRef.current) &&
      !prefersReducedMotion;

    const applyShotCoords = (curX: number, curY: number, dotRadius = 5.5) => {
      renderedShotRef.current = { x: curX, y: curY };
      shotLineEl.setAttribute('x1', String(curX));
      shotLineEl.setAttribute('x2', String(curX));
      if (shotHLineEl) {
        shotHLineEl.setAttribute('x2', String(curX));
        shotHLineEl.setAttribute('y1', String(curY));
        shotHLineEl.setAttribute('y2', String(curY));
      }
      if (shotDotEl) {
        shotDotEl.setAttribute('cx', String(curX));
        shotDotEl.setAttribute('cy', String(curY));
        shotDotEl.setAttribute('r', String(dotRadius));
      }
      if (shotLabelEl) {
        shotLabelEl.setAttribute('x', String(curX));
        const dynamicAnchor =
          curX > svgWidth - margin.right - 135
            ? 'end'
            : curX < margin.left + 115
            ? 'start'
            : 'middle';
        shotLabelEl.setAttribute('text-anchor', dynamicAnchor);
      }
    };

    if (!shouldAnimateShot || !renderedShotRef.current) {
      applyShotCoords(shotX, shotY, 5.5);
      if (shotLabelEl) {
        shotLabelEl.setAttribute('text-anchor', shotLabelAnchor);
      }
      shotLineEl.setAttribute('data-transitioning', 'false');
      return;
    }

    const fromShot = renderedShotRef.current;
    const fromDay = isShotDateJump
      ? Math.max(0, Math.min(domainMaxDays, xDayScale.invert(fromShot.x)))
      : clampedShotDays;
    const resolvePointAtProgress = (progress: number) => {
      if (isShotDateJump && isGamma && isotope.halfLifeDays > 0) {
        const curDay = fromDay + (clampedShotDays - fromDay) * progress;
        const curActivity = safeInitialCi * Math.pow(0.5, curDay / isotope.halfLifeDays);
        return {
          x: xDayScale(curDay),
          y: yScale(curActivity)
        };
      }
      return {
        x: fromShot.x + (shotX - fromShot.x) * progress,
        y: fromShot.y + (shotY - fromShot.y) * progress
      };
    };

    const initialProgress = 0.04;
    const durationMs = isIsotopeSwitch ? 560 : isShotDateJump ? 420 : 460;
    const firstPt = resolvePointAtProgress(initialProgress);
    shotLineEl.setAttribute('data-transitioning', 'true');
    applyShotCoords(
      firstPt.x,
      firstPt.y,
      isIsotopeSwitch ? 5.7 : isShotDateJump ? 5.65 : 5.5
    );

    d3.select(shotLineEl)
      .transition('decay-shot-transition')
      .duration(durationMs)
      .ease(d3.easeCubicInOut)
      .tween('shot-marker', () => (t: number) => {
        const progress = initialProgress + (1 - initialProgress) * t;
        const pt = resolvePointAtProgress(progress);
        const dotRadius = isIsotopeSwitch
          ? Number((5.5 + 1.4 * Math.sin(Math.PI * t)).toFixed(2))
          : isShotDateJump
          ? Number((5.5 + 1.0 * Math.sin(Math.PI * t)).toFixed(2))
          : 5.5;
        applyShotCoords(pt.x, pt.y, dotRadius);
      })
      .on('end', () => {
        applyShotCoords(shotX, shotY, 5.5);
        if (shotLabelEl) {
          shotLabelEl.setAttribute('text-anchor', shotLabelAnchor);
        }
        shotLineEl.setAttribute('data-transitioning', 'false');
      })
      .on('interrupt', () => {
        shotLineEl.setAttribute('data-transitioning', 'false');
      });

    return () => {
      if (shotLineRef.current) {
        d3.select(shotLineRef.current).interrupt('decay-shot-transition');
      }
    };
  }, [
    shotX,
    shotY,
    shotLabelAnchor,
    clampedShotDays,
    isotope.id,
    isotope.halfLifeDays,
    isGamma,
    domainMaxDays,
    safeInitialCi,
    initialCalibrationDate,
    isPlaybackActive,
    xDayScale,
    yScale,
    svgWidth,
    margin.left,
    margin.right
  ]);

  // Smoothly morph & crossfade comparison overlay curves when isotope, horizon, or compare mode updates
  useEffect(() => {
    const groupEl = compareGroupRef.current;
    if (!groupEl || !isGamma || !showCompareIsotopes) {
      renderedComparePointsRef.current = {};
      renderedComparePathsRef.current = {};
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    d3.select(groupEl).interrupt('decay-compare-transition');

    const generator = d3
      .line<{ x: number; y: number }>()
      .x((d) => d.x)
      .y((d) => d.y)
      .curve(d3.curveMonotoneX);

    if (prefersReducedMotion) {
      groupEl.setAttribute('opacity', '1');
      const nextPtsMap: Record<string, Array<{ x: number; y: number }>> = {};
      const nextPathsMap: Record<string, string> = {};
      for (const cmp of comparisonCurves) {
        const pathEl = groupEl.querySelector<SVGPathElement>(`[data-compare-id="${cmp.spec.id}"]`);
        const cmpGroup = groupEl.querySelector<SVGGElement>(`[data-compare-group="${cmp.spec.id}"]`);
        if (pathEl) {
          d3.select(pathEl).interrupt('decay-compare-path');
          pathEl.setAttribute('d', cmp.path);
        }
        if (cmpGroup) {
          d3.select(cmpGroup).interrupt('decay-compare-fade');
          cmpGroup.setAttribute('opacity', '0.55');
        }
        nextPtsMap[cmp.spec.id] = cmp.screenPoints;
        nextPathsMap[cmp.spec.id] = cmp.path;
      }
      renderedComparePointsRef.current = nextPtsMap;
      renderedComparePathsRef.current = nextPathsMap;
      return;
    }

    const prevPtsMap = renderedComparePointsRef.current;
    const hadPreviousCompareCurves = Object.keys(prevPtsMap).length > 0;
    const initialProgress = 0.04;

    if (!hadPreviousCompareCurves) {
      groupEl.setAttribute('opacity', '0.18');
      d3.select(groupEl)
        .transition('decay-compare-transition')
        .duration(420)
        .ease(d3.easeCubicInOut)
        .attr('opacity', 1);
    } else {
      groupEl.setAttribute('opacity', '1');
    }

    const activePathEls: SVGPathElement[] = [];
    const activeGroupEls: SVGGElement[] = [];

    for (const cmp of comparisonCurves) {
      const pathEl = groupEl.querySelector<SVGPathElement>(`[data-compare-id="${cmp.spec.id}"]`);
      const cmpGroup = groupEl.querySelector<SVGGElement>(`[data-compare-group="${cmp.spec.id}"]`);
      const prevPts = prevPtsMap[cmp.spec.id];

      if (pathEl && prevPts && prevPts.length === cmp.screenPoints.length) {
        activePathEls.push(pathEl);
        d3.select(pathEl).interrupt('decay-compare-path');
        const interpolateCmp = (progress: number) =>
          cmp.screenPoints.map((toPt, idx) => {
            const fromPt = prevPts[idx] ?? toPt;
            return {
              x: fromPt.x + (toPt.x - fromPt.x) * progress,
              y: fromPt.y + (toPt.y - fromPt.y) * progress
            };
          });
        const firstPts = interpolateCmp(initialProgress);
        const firstPath = generator(firstPts) || cmp.path;
        renderedComparePointsRef.current[cmp.spec.id] = firstPts;
        renderedComparePathsRef.current[cmp.spec.id] = firstPath;
        pathEl.setAttribute('d', firstPath);

        d3.select(pathEl)
          .transition('decay-compare-path')
          .duration(560)
          .ease(d3.easeCubicInOut)
          .attrTween('d', () => (t: number) => {
            const progress = initialProgress + (1 - initialProgress) * t;
            const pts = interpolateCmp(progress);
            const pathStr = generator(pts) || cmp.path;
            renderedComparePointsRef.current[cmp.spec.id] = pts;
            renderedComparePathsRef.current[cmp.spec.id] = pathStr;
            return pathStr;
          })
          .on('end', () => {
            renderedComparePointsRef.current[cmp.spec.id] = cmp.screenPoints;
            renderedComparePathsRef.current[cmp.spec.id] = cmp.path;
            pathEl.setAttribute('d', cmp.path);
          });
      } else {
        if (pathEl) {
          pathEl.setAttribute('d', cmp.path);
        }
        renderedComparePointsRef.current[cmp.spec.id] = cmp.screenPoints;
        renderedComparePathsRef.current[cmp.spec.id] = cmp.path;
        if (cmpGroup && hadPreviousCompareCurves) {
          activeGroupEls.push(cmpGroup);
          d3.select(cmpGroup).interrupt('decay-compare-fade');
          cmpGroup.setAttribute('opacity', '0.08');
          d3.select(cmpGroup)
            .transition('decay-compare-fade')
            .duration(460)
            .ease(d3.easeCubicInOut)
            .attr('opacity', 0.55);
        }
      }
    }

    return () => {
      d3.select(groupEl).interrupt('decay-compare-transition');
      for (const p of activePathEls) {
        d3.select(p).interrupt('decay-compare-path');
      }
      for (const g of activeGroupEls) {
        d3.select(g).interrupt('decay-compare-fade');
      }
    };
  }, [isGamma, showCompareIsotopes, isotope.id, horizonHalfLives, comparisonCurves]);

  // Axis Ticks via D3
  const yTicks = useMemo(() => yScale.ticks(5), [yScale]);
  const xTicks = useMemo(() => {
    const ticks = xTimeScale.ticks(6);
    const fmt = domainMaxDays > 500 ? d3.utcFormat('%b %Y') : d3.utcFormat('%b %d');
    return ticks.map((date) => ({
      date,
      x: xTimeScale(date),
      label: fmt(date)
    }));
  }, [xTimeScale, domainMaxDays]);

  // Hover point telemetry
  const hoverTelemetry = useMemo(() => {
    if (hoverDayOffset === null) return null;
    const clampedDay = Math.max(0, Math.min(domainMaxDays, Math.round(hoverDayOffset)));
    const date = addUtcDays(calibDateUtc, clampedDay);
    const isoDate = formatUtcDateIso(date);
    const fraction = isGamma ? Math.pow(0.5, clampedDay / isotope.halfLifeDays) : 1;
    const activityCi = Number((safeInitialCi * fraction).toFixed(2));
    const percentRemaining = Number((fraction * 100).toFixed(1));
    const halfLivesElapsed =
      isGamma && isotope.halfLifeDays > 0
        ? Number((clampedDay / isotope.halfLifeDays).toFixed(2))
        : 0;
    const nearestMilestone = isGamma
      ? halfLifeMilestones.find(
          (m) =>
            Math.abs(m.dayOffset - clampedDay) <=
            Math.max(1, Math.round(domainMaxDays * 0.015))
        ) ?? null
      : null;
    const comparisonPoints =
      isGamma && showCompareIsotopes
        ? (['ir192', 'se75', 'co60', 'yb169'] as GeSourceType[])
            .filter((k) => k !== isotope.id)
            .map((k) => {
              const spec = GE_ISOTOPES[k];
              const cmpFrac = Math.pow(0.5, clampedDay / spec.halfLifeDays);
              const cmpCi = Number((safeInitialCi * cmpFrac).toFixed(2));
              const cmpPct = Number((cmpFrac * 100).toFixed(1));
              return {
                id: spec.id,
                label: spec.id.toUpperCase(),
                color: COMPARISON_COLORS[k] || '#94a3b8',
                activityCi: cmpCi,
                percentRemaining: cmpPct,
                y: yScale(cmpCi)
              };
            })
        : [];
    return {
      dayOffset: clampedDay,
      isoDate,
      activityCi,
      percentRemaining,
      halfLivesElapsed,
      nearestMilestone,
      comparisonPoints,
      x: xDayScale(clampedDay),
      y: yScale(activityCi),
      deltaFromShotDays: clampedDay - clampedShotDays
    };
  }, [
    hoverDayOffset,
    domainMaxDays,
    calibDateUtc,
    isGamma,
    isotope.id,
    isotope.halfLifeDays,
    safeInitialCi,
    halfLifeMilestones,
    showCompareIsotopes,
    xDayScale,
    yScale,
    clampedShotDays
  ]);

  // Interactive date scrubber tooltip telemetry (thumb-anchored above range slider)
  const isScrubberTooltipVisible =
    isGamma && (isScrubberHovered || isScrubberFocused || isScrubberDragging || isPlaybackActive);
  const scrubberTelemetry = useMemo(() => {
    const sliderDay = Math.min(domainMaxDays, clampedShotDays);
    const thumbPercent = domainMaxDays > 0 ? Math.max(0, Math.min(100, (sliderDay / domainMaxDays) * 100)) : 0;
    const isoDate =
      rawSignedDays >= 0 ? formatUtcDateIso(shotDateUtc) : formatUtcDateIso(calibDateUtc);
    const halfLivesElapsed =
      isGamma && isotope.halfLifeDays > 0
        ? Number((clampedShotDays / isotope.halfLifeDays).toFixed(2))
        : 0;
    const nearestMilestone = isGamma
      ? halfLifeMilestones.find(
          (m) =>
            Math.abs(m.dayOffset - clampedShotDays) <=
            Math.max(1, Math.round(domainMaxDays * 0.02))
        ) ?? null
      : null;
    return {
      sliderDay,
      thumbPercent,
      isoDate,
      activityCi: liveDecay.currentCi,
      percentRemaining: shotPercentRemaining,
      halfLivesElapsed,
      nearestMilestone
    };
  }, [
    domainMaxDays,
    clampedShotDays,
    rawSignedDays,
    shotDateUtc,
    calibDateUtc,
    isGamma,
    isotope.halfLifeDays,
    halfLifeMilestones,
    liveDecay.currentCi,
    shotPercentRemaining
  ]);

  // Compute day offset from pointer X event (supports both live browser rects and JSDOM fallback)
  const resolveDayFromPointerEvent = useCallback(
    (e: React.MouseEvent<SVGRectElement>) => {
      const svgEl = e.currentTarget.ownerSVGElement;
      let svgX = margin.left;
      if (svgEl) {
        const rect = svgEl.getBoundingClientRect();
        if (rect.width > 0) {
          svgX = ((e.clientX - rect.left) / rect.width) * svgWidth;
        } else if (typeof e.nativeEvent.offsetX === 'number' && e.nativeEvent.offsetX > 0) {
          svgX = e.nativeEvent.offsetX;
        } else if (e.clientX > 0) {
          svgX = e.clientX;
        }
      }
      const clampedSvgX = Math.max(margin.left, Math.min(svgWidth - margin.right, svgX));
      return Math.round(xDayScale.invert(clampedSvgX));
    },
    [margin.left, margin.right, svgWidth, xDayScale]
  );

  const handlePointerMove = useCallback(
    (e: React.MouseEvent<SVGRectElement>) => {
      setHoverDayOffset(resolveDayFromPointerEvent(e));
    },
    [resolveDayFromPointerEvent]
  );

  const handlePlotClick = useCallback(
    (e: React.MouseEvent<SVGRectElement>) => {
      if (!isGamma || !onChangeMeasurementDate) return;
      const dayOffset = resolveDayFromPointerEvent(e);
      const nextIso = formatUtcDateIso(addUtcDays(calibDateUtc, dayOffset));
      onChangeMeasurementDate(nextIso);
    },
    [isGamma, onChangeMeasurementDate, resolveDayFromPointerEvent, calibDateUtc]
  );

  const jumpToDaysOffset = useCallback(
    (days: number) => {
      if (!onChangeMeasurementDate) return;
      onChangeMeasurementDate(formatUtcDateIso(addUtcDays(calibDateUtc, days)));
    },
    [calibDateUtc, onChangeMeasurementDate]
  );

  // activeColor & shotLabelAnchor resolved earlier for D3 curve & shot marker transitions

  const handleSaveDecayChartPng = async () => {
    const svgEl = decaySvgRef.current;
    if (!svgEl) return;
    const exportedDate = new Date().toISOString().slice(0, 10);
    const saved = await exportDossierChartPng(svgEl, {
      title: isAr
        ? `منحنى التحلل الإشعاعي — ${isotope.nameAr}`
        : `Radioactive Isotope Decay Curve — ${isotope.nameEn}`,
      subtitle: isGamma
        ? `T1/2 = ${isotope.halfLifeDays}d · A0 = ${safeInitialCi} Ci (${initialCalibrationDate})`
        : `${isotope.nameEn} · Constant Potential Output`,
      activeReadout: isGamma
        ? `${measurementDate} -> ${liveDecay.currentCi} Ci (${shotPercentRemaining}%)`
        : `${measurementDate} -> 100% Output`,
      scaleLabel: isGamma ? `${horizonHalfLives}×T1/2` : 'Constant',
      exportedDate,
      filename: `ge-isotope-decay-chart-${isotope.id}-${measurementDate || exportedDate}.png`,
      accentHex: isGamma ? '#b45309' : '#0e7490',
      sourceWidth: svgWidth,
      sourceHeight: svgHeight
    });

    if (saved) {
      setChartSavedConfirmed(true);
      if (saveChartTimeoutRef.current) {
        clearTimeout(saveChartTimeoutRef.current);
      }
      saveChartTimeoutRef.current = setTimeout(() => setChartSavedConfirmed(false), 2000);
    }
  };

  return (
    <div data-testid="ge-isotope-decay-d3-chart">
      <div
        data-testid="isotope-decay-curve-card"
        className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 sm:p-6 space-y-4"
      >
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div
          key={hasSwitchedSource ? `hdr-${isotope.id}` : 'hdr-initial'}
          className={`space-y-1 ${hasSwitchedSource ? 'ge-decay-source-enter' : ''}`}
        >
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">
            <Activity
              className="w-4 h-4 shrink-0 transition-colors duration-200"
              style={{ color: activeColor }}
            />
            <span>
              {isAr
                ? `منحنى التحلل الإشعاعي التفاعلي D3 — ${isotope.nameAr}`
                : `Interactive Isotope Decay Curve (D3) — ${isotope.nameEn}`}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span>
              {isGamma
                ? `T½ = ${isotope.halfLifeDays}d`
                : isAr
                ? 'مصدر كهربائي ثابت (بدون تحلل)'
                : 'Constant Potential Generator (Non-decaying)'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isGamma
                ? `A₀ = ${safeInitialCi} Ci (${initialCalibrationDate})`
                : `${isotope.nameEn}`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-600 dark:text-amber-400 font-semibold tabular-nums">
              {isGamma
                ? isAr
                  ? `تاريخ التصوير: ${measurementDate} (${liveDecay.currentCi} Ci / ${shotPercentRemaining}%)`
                  : `Shot: ${measurementDate} (${liveDecay.currentCi} Ci / ${shotPercentRemaining}%)`
                : isAr
                ? `تاريخ التصوير: ${measurementDate}`
                : `Shot: ${measurementDate}`}
            </span>
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {onSelectSourceType && (
            <div
              role="group"
              data-testid="isotope-decay-source-switcher"
              aria-label={isAr ? 'تبديل المصدر المشع' : 'Switch radioactive source'}
              className="inline-flex flex-wrap items-center gap-0.5 p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono"
            >
              {(
                [
                  { id: 'ir192', label: 'Ir-192', color: '#f59e0b' },
                  { id: 'se75', label: 'Se-75', color: '#06b6d4' },
                  { id: 'co60', label: 'Co-60', color: '#8b5cf6' },
                  { id: 'yb169', label: 'Yb-169', color: '#10b981' },
                  { id: 'xray_dir', label: 'X-Ray', color: '#06b6d4' }
                ] as Array<{ id: GeSourceType; label: string; color: string }>
              ).map((src) => {
                const isSelected =
                  isotope.id === src.id || (src.id === 'xray_dir' && !isGamma);
                return (
                  <button
                    key={src.id}
                    type="button"
                    data-testid={`isotope-decay-source-${src.id}`}
                    aria-pressed={isSelected}
                    onClick={() => onSelectSourceType(src.id)}
                    className={`px-2 py-1 rounded-md font-bold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-150"
                      style={{
                        backgroundColor: src.color,
                        opacity: isSelected ? 1 : 0.45,
                        transform: isSelected ? 'scale(1.15)' : 'scale(1)'
                      }}
                    />
                    <span>{src.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {isGamma && (
            <>
              <button
                type="button"
                data-testid="isotope-decay-compare-btn"
                onClick={() => setShowCompareIsotopes((prev) => !prev)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold border transition inline-flex items-center gap-1.5 cursor-pointer ${
                  showCompareIsotopes
                    ? 'bg-sky-500/15 border-sky-500/50 text-sky-600 dark:text-sky-400'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-400'
                }`}
              >
                <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'مقارنة النظائر' : 'Compare Isotopes'}</span>
              </button>

              <div
                role="group"
                aria-label={isAr ? 'نطاق أنصاف العمر' : 'Half-life range'}
                className="inline-flex items-center p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono"
              >
                {([2, 3, 5] as const).map((mult) => (
                  <button
                    key={mult}
                    type="button"
                    data-testid={`isotope-decay-horizon-${mult}`}
                    onClick={() => setHorizonHalfLives(mult)}
                    className={`px-2.5 py-1 rounded-md font-bold transition cursor-pointer ${
                      horizonHalfLives === mult
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {mult}×T½
                  </button>
                ))}
              </div>
            </>
          )}

          <button
            type="button"
            data-testid="isotope-decay-save-chart-btn"
            onClick={handleSaveDecayChartPng}
            title={
              isAr
                ? 'حفظ منحنى التحلل كصورة PNG لإرفاقها بملف الفحص'
                : 'Save isotope decay curve as a PNG image for inspection dossiers'
            }
            aria-label={
              isAr
                ? 'حفظ منحنى التحلل الإشعاعي كصورة PNG'
                : 'Save isotope decay chart as PNG'
            }
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold border transition inline-flex items-center gap-1.5 cursor-pointer ${
              chartSavedConfirmed
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400'
            }`}
          >
            {chartSavedConfirmed ? (
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <ImageDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {chartSavedConfirmed
                ? (isAr ? 'تم حفظ المخطط' : 'Chart Saved')
                : (isAr ? 'حفظ المخطط' : 'Save Chart')}
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Hover / Crosshair Telemetry Strip */}
      <div
        data-testid="isotope-decay-hover-readout"
        className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono tabular-nums"
      >
        {hoverTelemetry ? (
          <div className="flex flex-wrap items-center gap-3 text-slate-700 dark:text-slate-200">
            <span className="inline-flex items-center gap-1.5 text-cyan-600 dark:text-cyan-400 font-bold">
              <Crosshair className="w-3.5 h-3.5" />
              <span>{hoverTelemetry.isoDate}</span>
            </span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span>+{hoverTelemetry.dayOffset}d</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <strong className="text-amber-600 dark:text-amber-400">
              {hoverTelemetry.activityCi} Ci ({hoverTelemetry.percentRemaining}%)
            </strong>
            {onChangeMeasurementDate && isGamma && (
              <>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-slate-500 dark:text-slate-400">
                  {isAr ? 'اضغط لتحديد تاريخ التصوير' : 'Click curve to set shot date'}
                </span>
              </>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
            <Crosshair className="w-3.5 h-3.5 text-slate-400" />
            <span>
              {isGamma
                ? isAr
                  ? 'مرّر المؤشر على المنحنى لاستعراض النشاط المستقبلي أو اضغط لتغيير تاريخ التصوير الفعلي.'
                  : 'Hover across the curve to inspect decayed activity, or click anywhere to move the Shot Date marker.'
                : isAr
                ? 'أنبوبة الأشعة السينية تعمل بجهد مستمر ولا تخضع للتحلل الإشعاعي.'
                : 'X-Ray tubes maintain 100% output at constant kV/mA with zero radioactive decay.'}
            </span>
          </div>
        )}

        {rawSignedDays < 0 && isGamma && (
          <span className="text-rose-500 font-semibold">
            {isAr
              ? 'تاريخ التصوير يسبق تاريخ المعايرة (مقيد عند t₀)'
              : 'Shot date precedes calibration (clamped at t₀)'}
          </span>
        )}
      </div>

      {/* Main D3 SVG Canvas */}
      <div className="relative overflow-x-auto rounded-2xl bg-white dark:bg-slate-900 p-3 sm:p-4 border border-slate-200 dark:border-slate-800">
        <div className="relative min-w-[540px]">
          <svg
            ref={decaySvgRef}
            data-testid="isotope-decay-svg"
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            role="img"
            aria-label={
              isAr
                ? `منحنى التحلل الإشعاعي للنظير ${isotope.nameAr} مع خط تاريخ التصوير ${measurementDate}`
                : `Radioactive decay curve for ${isotope.nameEn} with vertical shot date line at ${measurementDate}`
            }
            className="w-full h-auto select-none block"
          >
          <defs>
            <linearGradient id="ge-decay-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop
                ref={gradStopTopRef}
                offset="0%"
                stopColor={initialStrokeColorRef.current || activeColor}
                stopOpacity={0.28}
              />
              <stop
                ref={gradStopBottomRef}
                offset="100%"
                stopColor={initialStrokeColorRef.current || activeColor}
                stopOpacity={0.02}
              />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines + Left Y-Axis (Ci or %) */}
          {yTicks.map((tickVal) => {
            const yPos = yScale(tickVal);
            const pct = Math.round((tickVal / safeInitialCi) * 100);
            return (
              <g key={`y-${tickVal}`}>
                <line
                  x1={margin.left}
                  x2={svgWidth - margin.right}
                  y1={yPos}
                  y2={yPos}
                  stroke="#334155"
                  strokeOpacity={0.2}
                  strokeDasharray="3 3"
                />
                <text
                  x={margin.left - 8}
                  y={yPos + 3}
                  textAnchor="end"
                  fontSize="10"
                  fontFamily="monospace"
                  fill="#94a3b8"
                >
                  {isGamma
                    ? Number.isInteger(tickVal)
                      ? tickVal
                      : tickVal.toFixed(1)
                    : `${pct}%`}
                </text>
                {!isGamma && (
                  <text
                    x={svgWidth - margin.right + 8}
                    y={yPos + 3}
                    textAnchor="start"
                    fontSize="10"
                    fontFamily="monospace"
                    fill="#64748b"
                  >
                    {pct}%
                  </text>
                )}
              </g>
            );
          })}

          {/* Right Y-Axis (Remaining % of A0 for Gamma) */}
          {isGamma && (() => {
            const pctLevels = [0, 0.25, 0.5, 0.75, 1];
            const acceptedLabels: Array<{ pct: number; yPos: number }> = [];
            for (const frac of [1, 0, 0.5, 0.25, 0.75]) {
              if (!pctLevels.includes(frac)) continue;
              const yPos = yScale(safeInitialCi * frac);
              const collides = acceptedLabels.some((item) => Math.abs(item.yPos - yPos) < 13);
              if (!collides) {
                acceptedLabels.push({ pct: Math.round(frac * 100), yPos });
              }
            }
            return (
              <g>
                {safeInitialCi < yAxisMax && (
                  <line
                    ref={a0LineRef}
                    data-testid="isotope-decay-a0-line"
                    x1={margin.left}
                    x2={svgWidth - margin.right}
                    y1={initialA0YRef.current ?? a0Y}
                    y2={initialA0YRef.current ?? a0Y}
                    stroke={initialStrokeColorRef.current || activeColor}
                    strokeOpacity={0.25}
                    strokeDasharray="4 4"
                  />
                )}
                {acceptedLabels.map((item) => (
                  <text
                    key={`pct-${item.pct}`}
                    x={svgWidth - margin.right + 8}
                    y={item.yPos + 3}
                    textAnchor="start"
                    fontSize="10"
                    fontFamily="monospace"
                    fill={item.pct === 100 ? activeColor : '#64748b'}
                  >
                    {item.pct}%
                  </text>
                ))}
              </g>
            );
          })()}

          {/* Vertical Gridlines & X-Axis Date Ticks */}
          {xTicks.map((tick, idx) => (
            <g key={`x-${idx}`}>
              <line
                x1={tick.x}
                x2={tick.x}
                y1={margin.top}
                y2={svgHeight - margin.bottom}
                stroke="#334155"
                strokeOpacity={0.14}
                strokeDasharray="2 4"
              />
              <text
                x={tick.x}
                y={svgHeight - margin.bottom + 16}
                textAnchor="middle"
                fontSize="10"
                fontFamily="monospace"
                fill="#94a3b8"
              >
                {tick.label}
              </text>
            </g>
          ))}

          {/* Axes Frame */}
          <line
            x1={margin.left}
            x2={svgWidth - margin.right}
            y1={svgHeight - margin.bottom}
            y2={svgHeight - margin.bottom}
            stroke="#475569"
            strokeWidth={1.25}
          />
          <line
            x1={margin.left}
            x2={margin.left}
            y1={margin.top}
            y2={svgHeight - margin.bottom}
            stroke="#475569"
            strokeWidth={1.25}
          />
          <line
            x1={svgWidth - margin.right}
            x2={svgWidth - margin.right}
            y1={margin.top}
            y2={svgHeight - margin.bottom}
            stroke="#475569"
            strokeWidth={1}
            strokeOpacity={0.45}
          />

          {/* Axis Titles */}
          <text
            x={margin.left}
            y={18}
            fontSize="10"
            fontFamily="monospace"
            fill="#94a3b8"
          >
            {isGamma ? 'Activity (Ci)' : 'Output (%)'}
          </text>
          <text
            x={svgWidth - margin.right}
            y={18}
            textAnchor="end"
            fontSize="10"
            fontFamily="monospace"
            fill="#94a3b8"
          >
            Remaining (%)
          </text>
          <text
            x={margin.left + plotWidth / 2}
            y={svgHeight - 8}
            textAnchor="middle"
            fontSize="10"
            fontFamily="monospace"
            fill="#64748b"
          >
            {isGamma
              ? `Timeline from Calibration (${initialCalibrationDate}) · Elapsed Days`
              : 'Constant Potential Operating Envelope'}
          </text>

          {/* Optional Comparison Isotope Curves */}
          <g ref={compareGroupRef}>
            {comparisonCurves.map((cmp) => (
              <g key={cmp.spec.id} data-compare-group={cmp.spec.id} opacity={0.55}>
                <path
                  data-testid={`isotope-decay-compare-${cmp.spec.id}`}
                  data-compare-id={cmp.spec.id}
                  d={renderedComparePathsRef.current[cmp.spec.id] ?? cmp.path}
                  fill="none"
                  stroke={cmp.color}
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                />
              </g>
            ))}
          </g>

          {/* Shaded Area under Primary Decay Curve (animated via D3 attrTween) */}
          <path
            ref={areaPathRef}
            d={initialAreaPathRef.current || ''}
            fill="url(#ge-decay-area-grad)"
          />

          {/* Luminous Transition Halo behind Primary Curve (illuminates during source switches) */}
          <path
            ref={haloPathRef}
            data-testid="isotope-decay-halo"
            data-transitioning="false"
            d={initialLinePathRef.current || ''}
            fill="none"
            stroke={initialStrokeColorRef.current || activeColor}
            strokeOpacity={0}
            strokeWidth={4}
            strokeLinecap="round"
            pointerEvents="none"
          />

          {/* Primary Isotope Decay Curve (animated via D3 attrTween) */}
          <path
            ref={linePathRef}
            data-testid="isotope-decay-path"
            data-isotope-id={isotope.id}
            d={initialLinePathRef.current || ''}
            fill="none"
            stroke={initialStrokeColorRef.current || activeColor}
            strokeWidth={2.5}
            strokeLinecap="round"
          />

          {/* Half-Life Guide Lines & Dots (synchronized with curve morphing) */}
          <g ref={milestonesGroupRef}>
            {halfLifeMilestones.map((m) => {
              const rendered = renderedMilestonesRef.current.get(m.index);
              const mx = rendered ? rendered.x : m.x;
              const my = rendered ? rendered.y : m.y;
              return (
                <g
                  key={`hl-${m.index}`}
                  data-testid={`isotope-decay-halflife-${m.index}`}
                  data-milestone-index={m.index}
                >
                  <line
                    x1={mx}
                    x2={mx}
                    y1={my}
                    y2={svgHeight - margin.bottom}
                    stroke="#64748b"
                    strokeOpacity={0.38}
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={mx}
                    cy={my}
                    r={3.5}
                    fill="#0f172a"
                    stroke="#94a3b8"
                    strokeWidth={1.5}
                  />
                  <text
                    x={mx}
                    y={my - 8}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fill="#94a3b8"
                  >
                    {m.index}T½ ({m.percent}%)
                  </text>
                </g>
              );
            })}
          </g>

          {/* Current Shot Date Vertical Marker Line (synchronized with curve morphing) */}
          <g>
            <line
              ref={shotLineRef}
              data-testid="isotope-decay-shot-line"
              x1={renderedShotRef.current.x}
              x2={renderedShotRef.current.x}
              y1={margin.top}
              y2={svgHeight - margin.bottom}
              stroke="#ef4444"
              strokeWidth={2}
              strokeDasharray="5 3"
              className={isPlaybackActive ? 'rt-beam-curve-transition-playback' : undefined}
            />
            {/* Horizontal dashed guide from Shot point to Y-axis */}
            <line
              ref={shotHLineRef}
              x1={margin.left}
              x2={renderedShotRef.current.x}
              y1={renderedShotRef.current.y}
              y2={renderedShotRef.current.y}
              stroke="#ef4444"
              strokeOpacity={0.4}
              strokeWidth={1}
              strokeDasharray="2 2"
              className={isPlaybackActive ? 'rt-beam-curve-transition-playback' : undefined}
            />
            <circle
              ref={shotDotRef}
              data-testid="isotope-decay-shot-dot"
              cx={renderedShotRef.current.x}
              cy={renderedShotRef.current.y}
              r={5.5}
              fill="#ef4444"
              stroke="#ffffff"
              strokeWidth={2}
              className={isPlaybackActive ? 'rt-beam-curve-transition-playback' : undefined}
            />
            <text
              ref={shotLabelRef}
              data-testid="isotope-decay-shot-label"
              x={renderedShotRef.current.x}
              y={margin.top - 7}
              textAnchor={shotLabelAnchor}
              fontSize="10.5"
              fontWeight="bold"
              fontFamily="monospace"
              fill="#ef4444"
            >
              {isGamma
                ? `SHOT ${measurementDate} · ${liveDecay.currentCi} Ci`
                : `SHOT ${measurementDate}`}
            </text>
          </g>

          {/* Interactive Hover Crosshair */}
          {hoverTelemetry && (
            <g pointerEvents="none">
              <line
                data-testid="isotope-decay-hover-line"
                x1={hoverTelemetry.x}
                x2={hoverTelemetry.x}
                y1={margin.top}
                y2={svgHeight - margin.bottom}
                stroke={activeColor}
                strokeOpacity={0.75}
                strokeWidth={1.25}
                strokeDasharray="3 3"
              />
              <line
                data-testid="isotope-decay-hover-hline"
                x1={margin.left}
                x2={svgWidth - margin.right}
                y1={hoverTelemetry.y}
                y2={hoverTelemetry.y}
                stroke={activeColor}
                strokeOpacity={0.35}
                strokeWidth={1}
                strokeDasharray="2 3"
              />
              {hoverTelemetry.comparisonPoints.map((cmp) => (
                <circle
                  key={`hover-cmp-${cmp.id}`}
                  data-testid={`isotope-decay-hover-compare-dot-${cmp.id}`}
                  cx={hoverTelemetry.x}
                  cy={cmp.y}
                  r={3.5}
                  fill={cmp.color}
                  stroke="#0f172a"
                  strokeWidth={1.25}
                />
              ))}
              <circle
                cx={hoverTelemetry.x}
                cy={hoverTelemetry.y}
                r={7.5}
                fill={activeColor}
                fillOpacity={0.18}
              />
              <circle
                data-testid="isotope-decay-hover-dot"
                cx={hoverTelemetry.x}
                cy={hoverTelemetry.y}
                r={4.5}
                fill={activeColor}
                stroke="#ffffff"
                strokeWidth={1.75}
              />
            </g>
          )}

          {/* Pointer Interaction Overlay */}
          <rect
            data-testid="isotope-decay-interaction-layer"
            x={margin.left}
            y={margin.top}
            width={plotWidth}
            height={plotHeight}
            fill="transparent"
            className="cursor-crosshair"
            onMouseMove={handlePointerMove}
            onMouseLeave={() => setHoverDayOffset(null)}
            onClick={handlePlotClick}
          />
        </svg>

        {/* Floating Interactive Data Point Tooltip */}
        {hoverTelemetry && (() => {
          const flipLeft = hoverTelemetry.x > svgWidth * 0.6;
          const flipTop = hoverTelemetry.y > svgHeight * 0.55;
          const leftPct = (hoverTelemetry.x / svgWidth) * 100;
          const topPct = (hoverTelemetry.y / svgHeight) * 100;
          const deltaLabel =
            hoverTelemetry.deltaFromShotDays === 0
              ? isAr
                ? 'نقطة التصوير'
                : 'At Shot Date'
              : hoverTelemetry.deltaFromShotDays > 0
              ? `+${hoverTelemetry.deltaFromShotDays}d`
              : `${hoverTelemetry.deltaFromShotDays}d`;

          return (
            <div
              data-testid="isotope-decay-tooltip"
              role="status"
              aria-live="polite"
              dir={isAr ? 'rtl' : 'ltr'}
              style={{
                left: `${leftPct.toFixed(2)}%`,
                top: `${topPct.toFixed(2)}%`,
                transform: `translate(${flipLeft ? 'calc(-100% - 14px)' : '14px'}, ${
                  flipTop ? 'calc(-100% - 10px)' : '10px'
                })`
              }}
              className="pointer-events-none absolute z-20 w-56 rounded-xl border border-slate-700/90 bg-slate-950/95 px-3 py-2.5 text-[11px] font-mono text-slate-100 shadow-lg tabular-nums"
            >
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-800">
                <span className="font-bold text-slate-100">{hoverTelemetry.isoDate}</span>
                <span className="text-slate-400">+{hoverTelemetry.dayOffset}d</span>
              </div>

              <div className="pt-1.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-slate-300">
                    <span
                      className="inline-block w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: activeColor }}
                    />
                    <span className="font-semibold">{isotope.id.toUpperCase()}</span>
                  </span>
                  <span className="font-bold text-white">
                    {isGamma
                      ? `${hoverTelemetry.activityCi} Ci · ${hoverTelemetry.percentRemaining}%`
                      : '100%'}
                  </span>
                </div>

                {isGamma && (
                  <div className="flex items-center justify-between gap-2 text-[10px] text-slate-400">
                    <span>
                      {isAr ? 'أنصاف العمر:' : 'Elapsed:'} {hoverTelemetry.halfLivesElapsed}×T½
                    </span>
                    <span>
                      {isAr ? 'عن التصوير:' : 'vs Shot:'} {deltaLabel}
                    </span>
                  </div>
                )}

                {hoverTelemetry.nearestMilestone && (
                  <div
                    data-testid="isotope-decay-tooltip-milestone"
                    className="text-[10px] text-amber-300 font-semibold pt-0.5"
                  >
                    {isAr
                      ? `معلم ${hoverTelemetry.nearestMilestone.index}×T½ (${hoverTelemetry.nearestMilestone.percent}%)`
                      : `${hoverTelemetry.nearestMilestone.index}×T½ Milestone (${hoverTelemetry.nearestMilestone.percent}%)`}
                  </div>
                )}

                {hoverTelemetry.comparisonPoints.length > 0 && (
                  <div
                    data-testid="isotope-decay-tooltip-comparisons"
                    className="pt-1.5 mt-1 border-t border-slate-800 space-y-0.5"
                  >
                    {hoverTelemetry.comparisonPoints.map((cmp) => (
                      <div
                        key={cmp.id}
                        className="flex items-center justify-between gap-2 text-[10px] text-slate-300"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: cmp.color }}
                          />
                          <span>{cmp.label}</span>
                        </span>
                        <span>
                          {cmp.activityCi} Ci · {cmp.percentRemaining}%
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {isGamma && onChangeMeasurementDate && (
                  <div className="pt-1 text-[10px] text-cyan-400/90">
                    {isAr ? 'انقر لتعيين تاريخ التصوير' : 'Click curve to set Shot Date'}
                  </div>
                )}
              </div>
            </div>
          );
        })()}
        </div>

        {/* Legend Strip when Comparison Mode is Enabled */}
        {isGamma && showCompareIsotopes && (
          <div className="flex flex-wrap items-center gap-4 pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300">
            <span className="font-bold text-slate-500">
              {isAr ? 'مقارنة منحنيات التحلل:' : 'Isotope Comparison:'}
            </span>
            {(['ir192', 'se75', 'co60', 'yb169'] as GeSourceType[]).map((key) => {
              const spec = GE_ISOTOPES[key];
              const isSelected = key === isotope.id;
              return (
                <span key={key} className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block w-3 h-0.5 rounded-full"
                    style={{ backgroundColor: isSelected ? activeColor : COMPARISON_COLORS[key] }}
                  />
                  <span className={isSelected ? 'font-bold text-slate-900 dark:text-white' : ''}>
                    {spec.id.toUpperCase()} ({spec.halfLifeDays}d)
                  </span>
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Interactive Day Scrubber & Quick Jump Controls */}
      {isGamma && onChangeMeasurementDate && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[220px]">
            {onTogglePlayback && (
              <button
                type="button"
                data-testid="isotope-decay-play-btn"
                onClick={onTogglePlayback}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
                  isPlaybackActive
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-500'
                }`}
              >
                {isPlaybackActive ? (
                  <Pause className="w-3 h-3 shrink-0" aria-hidden="true" />
                ) : (
                  <Play className="w-3 h-3 shrink-0" aria-hidden="true" />
                )}
                <span>{isPlaybackActive ? (isAr ? 'إيقاف 4D' : 'Pause') : (isAr ? 'تشغيل 4D' : 'Play 4D')}</span>
              </button>
            )}
            {onChangePlaybackSpeed && (
              <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden text-[10px]">
                {([0.5, 1, 2] as const).map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => onChangePlaybackSpeed(spd)}
                    className={`px-1.5 py-1 font-bold cursor-pointer transition-colors ${
                      playbackSpeed === spd
                        ? 'bg-amber-500/20 text-amber-600 dark:text-amber-300'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            )}
            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-[11px] text-slate-500">
              {isAr ? 'تحريك تاريخ التصوير:' : 'Scrub Shot Day:'}
            </span>
            <div
              dir="ltr"
              className="relative flex-1 min-w-[140px] flex items-center"
              onMouseEnter={() => setIsScrubberHovered(true)}
              onMouseLeave={() => {
                if (!isScrubberDraggingRef.current) {
                  setIsScrubberHovered(false);
                }
              }}
            >
              {isScrubberTooltipVisible && (
                <>
                  <div
                    id="isotope-decay-scrubber-tooltip"
                    data-testid="isotope-decay-scrubber-tooltip"
                    role="tooltip"
                    dir={isAr ? 'rtl' : 'ltr'}
                    style={{
                      left: `${scrubberTelemetry.thumbPercent.toFixed(2)}%`,
                      transform: `translateX(-${scrubberTelemetry.thumbPercent.toFixed(2)}%)`,
                      bottom: 'calc(100% + 12px)'
                    }}
                    className="pointer-events-none absolute z-30 w-52 rounded-xl border border-slate-700/90 bg-slate-950/95 px-3 py-2 text-[11px] font-mono text-slate-100 shadow-lg tabular-nums transition-[left,transform] duration-100 ease-out"
                  >
                    <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-800">
                      <span className="inline-flex items-center gap-1.5 font-bold text-slate-100">
                        {isPlaybackActive && (
                          <span
                            aria-hidden="true"
                            className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0"
                          />
                        )}
                        <span>{scrubberTelemetry.isoDate}</span>
                      </span>
                      <span className="text-slate-400">+{clampedShotDays}d</span>
                    </div>

                    <div className="pt-1.5 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-slate-300">
                          <span
                            aria-hidden="true"
                            className="inline-block w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: activeColor }}
                          />
                          <span className="font-semibold">{isotope.id.toUpperCase()}</span>
                        </span>
                        <span className="font-bold text-white">
                          {scrubberTelemetry.activityCi} Ci · {scrubberTelemetry.percentRemaining}%
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[10px] text-slate-400">
                        <span>{isAr ? 'أنصاف العمر:' : 'Elapsed:'}</span>
                        <span className="text-slate-200 font-semibold">
                          {scrubberTelemetry.halfLivesElapsed}×T½
                        </span>
                      </div>

                      <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            isScrubberDragging || isPlaybackActive
                              ? ''
                              : 'transition-[width] duration-150 ease-out'
                          }`}
                          style={{
                            width: `${Math.max(0, Math.min(100, scrubberTelemetry.percentRemaining))}%`,
                            backgroundColor: activeColor
                          }}
                        />
                      </div>

                      {scrubberTelemetry.nearestMilestone && (
                        <div
                          data-testid="isotope-decay-scrubber-milestone"
                          className="text-[10px] text-amber-300 font-semibold pt-0.5"
                        >
                          {isAr
                            ? `معلم ${scrubberTelemetry.nearestMilestone.index}×T½ (${scrubberTelemetry.nearestMilestone.percent}%)`
                            : `${scrubberTelemetry.nearestMilestone.index}×T½ Milestone (${scrubberTelemetry.nearestMilestone.percent}%)`}
                        </div>
                      )}
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    style={{
                      left: `${scrubberTelemetry.thumbPercent.toFixed(2)}%`,
                      bottom: 'calc(100% + 7px)'
                    }}
                    className="pointer-events-none absolute z-20 w-2.5 h-2.5 -translate-x-1/2 rotate-45 border-r border-b border-slate-700/90 bg-slate-950/95 transition-[left] duration-100 ease-out"
                  />
                </>
              )}
              <input
                type="range"
                data-testid="isotope-decay-day-scrubber"
                min={0}
                max={domainMaxDays}
                step={1}
                value={scrubberTelemetry.sliderDay}
                onChange={(e) => jumpToDaysOffset(Number(e.target.value))}
                onFocus={() => setIsScrubberFocused(true)}
                onBlur={() => {
                  setIsScrubberFocused(false);
                  if (!isScrubberDraggingRef.current) {
                    setIsScrubberHovered(false);
                  }
                }}
                onPointerDown={() => {
                  isScrubberDraggingRef.current = true;
                  setIsScrubberDragging(true);
                }}
                onPointerUp={() => {
                  isScrubberDraggingRef.current = false;
                  setIsScrubberDragging(false);
                }}
                aria-describedby={isScrubberTooltipVisible ? 'isotope-decay-scrubber-tooltip' : undefined}
                className="w-full accent-amber-500 cursor-pointer"
                aria-label={isAr ? 'شريط تحريك يوم التصوير' : 'Shot date day offset scrubber'}
              />
            </div>
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200 tabular-nums">
              +{clampedShotDays}d
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              data-testid="isotope-decay-jump-calib"
              onClick={() => jumpToDaysOffset(0)}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 hover:border-amber-500 transition cursor-pointer inline-flex items-center gap-1 whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3" />
              <span>t₀ (100%)</span>
            </button>
            <button
              type="button"
              data-testid="isotope-decay-jump-half1"
              onClick={() => jumpToDaysOffset(Math.round(isotope.halfLifeDays))}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 hover:border-amber-500 transition cursor-pointer whitespace-nowrap"
            >
              1×T½ ({Math.round(isotope.halfLifeDays)}d)
            </button>
            <button
              type="button"
              data-testid="isotope-decay-jump-half2"
              onClick={() => jumpToDaysOffset(Math.round(isotope.halfLifeDays * 2))}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 hover:border-amber-500 transition cursor-pointer whitespace-nowrap"
            >
              2×T½ ({Math.round(isotope.halfLifeDays * 2)}d)
            </button>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};
