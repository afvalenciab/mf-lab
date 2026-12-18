import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { name: string; children: ReactNode };
type State = { error: Error | null };

export class RemoteBoundary extends Component<Props, State> {
  override state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[remote:${this.props.name}]`, error, info.componentStack);
  }

  override render() {
    if (this.state.error) {
      return (
        <div role="alert">
          El módulo «{this.props.name}» no está disponible en este momento.
        </div>
      );
    }
    return this.props.children;
  }
}
