import { Component, type ErrorInfo, type ReactNode } from "react";
import Button from "../ui/Button";

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    private handleReset = () => {
        this.setState({ hasError: false, error: null });
        window.location.href = "/";
    };

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                    <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-gray-200 p-8 flex flex-col items-center text-center gap-6">
                        <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center">
                            <span className="text-4xl text-rose-600">⚠️</span>
                        </div>

                        <div className="flex flex-col gap-2">
                            <h1 className="text-2xl font-bold text-gray-900">Something went wrong</h1>
                            <p className="text-gray-600">
                                An unexpected error occurred. We've been notified and are looking into it.
                            </p>
                        </div>

                        {import.meta.env.DEV && this.state.error && (
                            <div className="w-full bg-gray-50 rounded-lg p-4 text-left overflow-auto max-h-40">
                                <p className="text-xs font-mono text-rose-600">
                                    {this.state.error.toString()}
                                </p>
                            </div>
                        )}

                        <Button
                            variant="primary"
                            onClick={this.handleReset}
                            className="w-full py-3"
                        >
                            Take Me Back Home
                        </Button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
