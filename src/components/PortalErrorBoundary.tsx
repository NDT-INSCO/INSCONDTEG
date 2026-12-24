import React from 'react';
import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react';
import type { Language } from '../types';
import { isDynamicImportError } from '../utils/lazyWithRetry';

interface PortalErrorBoundaryProps {
  language: Language;
  children: React.ReactNode;
}

interface PortalErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

export class PortalErrorBoundary extends React.Component<
  PortalErrorBoundaryProps,
  PortalErrorBoundaryState
> {
  constructor(props: PortalErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, isChunkError: false };
  }

  static getDerivedStateFromError(error: Error): PortalErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isDynamicImportError(error),
    };
  }

  componentDidCatch(error: Error): void {
    console.error('PortalErrorBoundary caught:', error);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isAr = this.props.language === 'ar';
    return (
      <div
        role="alert"
        data-testid="portal-error-boundary"
        className="max-w-xl mx-auto my-10 rounded-xl border border-amber-500/40 bg-slate-900 p-6 space-y-4 text-slate-100"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">
              {this.state.isChunkError
                ? isAr
                  ? 'تعذّر تحميل هذا القسم مؤقتًا'
                  : 'This section could not be loaded'
                : isAr
                  ? 'حدث خطأ أثناء عرض هذا القسم'
                  : 'Something went wrong loading this section'}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              {this.state.isChunkError
                ? isAr
                  ? 'قد يكون التطبيق قد تم تحديثه للتو أو انقطع الاتصال لحظيًا. جرّب إعادة المحاولة أو تحديث الصفحة.'
                  : 'The app may have just updated or lost connection briefly. Try retrying or reloading the page.'
                : isAr
                  ? 'جرّب إعادة المحاولة، وإذا استمرت المشكلة حدّث الصفحة.'
                  : 'Try retrying, and if the issue persists reload the page.'}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {this.state.isChunkError ? (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'تحديث الصفحة' : 'Reload page'}</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, isChunkError: false })}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 hover:border-amber-400/60 px-4 py-2 text-xs font-bold text-slate-200 transition cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAr ? 'تحديث الصفحة' : 'Reload page'}</span>
              </button>
            </>
          )}
        </div>
      </div>
    );
  }
}
