import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-emerald-950 text-amber-100 p-6 text-center">
          <div className="max-w-md space-y-4 p-6 rounded-2xl border border-emerald-800 bg-emerald-900/50">
            <h2 className="text-lg font-bold">حدث خطأ غير متوقع في عرض الصفحة</h2>
            <p className="text-xs text-emerald-200/80">
              يمكنك إعادة تحميل الصفحة لاستئناف التصفح بأمان.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm hover:bg-amber-400 transition"
            >
              إعادة التحميل
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
