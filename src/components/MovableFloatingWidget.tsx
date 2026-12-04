import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, GripVertical } from 'lucide-react';

interface FloatingWidgetPosition {
  x: number;
  y: number;
}

interface FloatingWidgetPreferences {
  hidden: boolean;
  position: FloatingWidgetPosition | null;
}

interface MovableFloatingWidgetProps {
  id: string;
  isArabic: boolean;
  label: string;
  restoreLabel: string;
  defaultPlacement: string;
  className?: string;
  restoreEvents?: string[];
  onHide?: () => void;
  children: React.ReactNode;
}

const storageKey = (id: string) => `insco-floating-widget-v1:${id}`;
const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(Math.max(value, minimum), Math.max(minimum, maximum));

function readPreferences(id: string): FloatingWidgetPreferences {
  try {
    const raw = window.localStorage.getItem(storageKey(id));
    if (!raw) return { hidden: false, position: null };
    const parsed = JSON.parse(raw) as Partial<FloatingWidgetPreferences>;
    const position = parsed.position;
    return {
      hidden: parsed.hidden === true,
      position:
        position && Number.isFinite(position.x) && Number.isFinite(position.y)
          ? { x: position.x, y: position.y }
          : null,
    };
  } catch {
    return { hidden: false, position: null };
  }
}

/** A small, keyboard-accessible frame for moving or hiding a floating launcher. */
export const MovableFloatingWidget: React.FC<MovableFloatingWidgetProps> = ({
  id,
  isArabic,
  label,
  restoreLabel,
  defaultPlacement,
  className = '',
  restoreEvents = [],
  onHide,
  children,
}) => {
  const [preferences, setPreferences] = useState<FloatingWidgetPreferences>(() => readPreferences(id));
  const wrapperRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    left: number;
    top: number;
    nextX: number;
    nextY: number;
    moved: boolean;
  } | null>(null);

  const save = useCallback((next: FloatingWidgetPreferences) => {
    setPreferences(next);
    try {
      window.localStorage.setItem(storageKey(id), JSON.stringify(next));
    } catch {
      // The launcher still works when browser storage is unavailable.
    }
  }, [id]);

  const restore = useCallback(() => {
    save({ ...preferences, hidden: false });
  }, [preferences, save]);

  useEffect(() => {
    if (!preferences.position) return;
    const onResize = () => {
      const element = wrapperRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const nextPosition = {
        x: clamp(preferences.position!.x, 8, window.innerWidth - rect.width - 8),
        y: clamp(preferences.position!.y, 40, window.innerHeight - rect.height - 8),
      };
      if (nextPosition.x !== preferences.position!.x || nextPosition.y !== preferences.position!.y) {
        save({ ...preferences, position: nextPosition });
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [preferences, save]);

  useEffect(() => {
    if (restoreEvents.length === 0) return;
    const show = () => restore();
    restoreEvents.forEach(eventName => window.addEventListener(eventName, show));
    return () => restoreEvents.forEach(eventName => window.removeEventListener(eventName, show));
  }, [restore, restoreEvents]);

  const startDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: rect.left,
      top: rect.top,
      nextX: rect.left,
      nextY: rect.top,
      moved: false,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const moveDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (Math.abs(deltaX) + Math.abs(deltaY) > 3) drag.moved = true;
    const rect = wrapperRef.current?.getBoundingClientRect();
    const width = rect?.width ?? 48;
    const height = rect?.height ?? 48;
    const x = clamp(drag.left + deltaX, 8, window.innerWidth - width - 8);
    const y = clamp(drag.top + deltaY, 40, window.innerHeight - height - 8);
    drag.nextX = x;
    drag.nextY = y;
    setPreferences(previous => ({ ...previous, position: { x, y } }));
  };

  const finishDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (drag.moved) {
      const rect = wrapperRef.current?.getBoundingClientRect();
      const next = {
        ...preferences,
        position: {
          x: clamp(drag.nextX, 8, window.innerWidth - (rect?.width ?? 48) - 8),
          y: clamp(drag.nextY, 40, window.innerHeight - (rect?.height ?? 48) - 8),
        },
      };
      try {
        window.localStorage.setItem(storageKey(id), JSON.stringify(next));
      } catch {
        // In-memory position remains usable for this session.
      }
      setPreferences(next);
    }
  };

  const moveWithKeyboard = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!event.altKey || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const step = event.shiftKey ? 32 : 12;
    const delta = {
      x: event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0,
      y: event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0,
    };
    save({
      ...preferences,
      position: {
        x: clamp((preferences.position?.x ?? rect.left) + delta.x, 8, window.innerWidth - rect.width - 8),
        y: clamp((preferences.position?.y ?? rect.top) + delta.y, 40, window.innerHeight - rect.height - 8),
      },
    });
  };

  const positionStyle = preferences.position
    ? { left: preferences.position.x, top: preferences.position.y, right: 'auto', bottom: 'auto' }
    : undefined;

  if (preferences.hidden) {
    return (
      <div
        ref={wrapperRef}
        className={`fixed z-[80] ${className}`}
        style={positionStyle}
        data-floating-widget={id}
        data-floating-hidden="true"
      >
        <button
          type="button"
          data-testid={`${id}-restore-button`}
          onClick={restore}
          aria-label={restoreLabel}
          title={restoreLabel}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-slate-500/70 bg-slate-900/95 px-3 py-2 text-xs font-bold text-white shadow-xl backdrop-blur hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
        >
          <Eye className="h-4 w-4 text-sky-300" aria-hidden="true" />
          <span className="sr-only">{restoreLabel}</span>
        </button>
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      className={`${preferences.position ? 'fixed' : defaultPlacement} group ${className}`}
      style={positionStyle}
      data-floating-widget={id}
    >
      {children}
      <div className="pointer-events-none absolute -top-9 end-0 flex items-center gap-1">
        <button
          type="button"
          data-testid={`${id}-drag-handle`}
          aria-label={isArabic ? `حرّك ${label}` : `Move ${label}`}
          aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Alt+ArrowLeft Alt+ArrowRight"
          title={isArabic ? 'اسحب للتحريك · Alt + الأسهم للتحريك بلوحة المفاتيح' : 'Drag to move · Alt + arrow keys to move'}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onKeyDown={moveWithKeyboard}
          className="pointer-events-auto inline-flex h-7 w-7 touch-none items-center justify-center rounded-lg border border-slate-600 bg-slate-950/95 text-slate-200 shadow-lg hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300 cursor-grab active:cursor-grabbing"
        >
          <GripVertical className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          data-testid={`${id}-hide-button`}
          aria-label={isArabic ? `أخفِ ${label}` : `Hide ${label}`}
          title={isArabic ? `إخفاء ${label}` : `Hide ${label}`}
          onClick={() => {
            onHide?.();
            save({ ...preferences, hidden: true });
          }}
          className="pointer-events-auto inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-600 bg-slate-950/95 text-slate-200 shadow-lg hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
        >
          <EyeOff className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
