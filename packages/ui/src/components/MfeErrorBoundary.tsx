import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Human-readable name shown in the error message */
  name?: string;
  /** Custom fallback UI; overrides the default error card */
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class MfeErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    const label = this.props.name ?? 'MfeErrorBoundary';
    console.error(`[${label}]`, error, info.componentStack);
  }

  private reset = () => this.setState({ hasError: false, error: null });

  render() {
    if (!this.state.hasError) return this.props.children;

    if (this.props.fallback) return this.props.fallback;

    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3">
          <p className="text-sm font-medium text-foreground">
            {this.props.name ? `${this.props.name} failed to load` : 'Something went wrong'}
          </p>
          {this.state.error?.message && (
            <p className="mt-1 text-xs text-muted-foreground">
              {this.state.error.message}
            </p>
          )}
        </div>
        <button
          type="button"
          className="text-xs text-cyber-cyan underline-offset-2 hover:underline"
          onClick={this.reset}
        >
          Try again
        </button>
      </div>
    );
  }
}
