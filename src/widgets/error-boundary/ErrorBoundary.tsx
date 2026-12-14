import React, { Component } from 'react';
import type { ErrorBoundaryState } from './type';

type ErrorBoundaryProps = {
  children: React.ReactNode;
  fallback: React.FC<ErrorBoundaryState>;
};

const initialState = {
  isError: false,
  error: null,
  errorInfo: null,
};

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);

    this.state = initialState;
  }

  static getDerivedStateFromError(error: Error) {
    return { isError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    this.setState({
      isError: true,
      error,
      errorInfo,
    });
  }

  render() {
    if (this.state.isError) {
      return <this.props.fallback {...this.state} />;
    }

    return this.props.children;
  }
}
