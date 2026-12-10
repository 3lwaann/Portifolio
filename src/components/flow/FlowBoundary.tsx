import { Component, type ReactNode } from "react";

/**
 * If a diagram fails to load (for example a tab left open across a new
 * deploy), show the simple fallback instead of breaking the whole page.
 */
export class FlowBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
