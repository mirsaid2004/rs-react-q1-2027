import React, { Component } from 'react';
import Card from './Card';
import Badge from './Badge';
import { ExclamationIcon, ReloadIcon } from '@/helpers/icons';
import Button from './Button';

type ErrorBoundaryProps = {
  children: React.ReactNode;
  fallback: React.FC<ErrorBoundaryState>;
};
type ErrorBoundaryState = {
  isError: boolean;
  error: unknown | null;
  errorInfo: React.ErrorInfo | null;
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

export const FallbackComponent = ({ error, errorInfo }: ErrorBoundaryState) => {
  return (
    <section className="fallback">
      <Card bgColor="primary" size="big" className="fallback__card">
        <Badge status="error" className="fallback__card__badge--icon">
          <ExclamationIcon />
        </Badge>
        <Badge status="error" className="fallback__card__badge--name">
          {String(error)}
        </Badge>

        <h3>Something went wrong</h3>
        <p>
          MDEV Weather hit an unexpected error while rendering the forecast view. Your saved
          locations are preserved and you can safely reload.
        </p>

        <details>{errorInfo?.componentStack}</details>

        <Button size="big" onClick={() => location.reload()}>
          <ReloadIcon /> Try Again
        </Button>
      </Card>
    </section>
  );
};
