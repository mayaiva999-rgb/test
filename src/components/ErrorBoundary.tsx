import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'An unexpected error occurred.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('PlantCare AI ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#fafbf9] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#dce3da] rounded-xl p-8">
            <h1 className="font-display text-2xl font-semibold text-[#16221b] mb-3">
              Something went wrong
            </h1>
            <p className="text-sm text-[#4b5d52] leading-relaxed mb-6">
              PlantCare AI encountered an unexpected issue while displaying this view. Reloading the page usually resolves temporary errors.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#1f5b3f] hover:bg-[#174630] rounded-lg transition-colors cursor-pointer"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
