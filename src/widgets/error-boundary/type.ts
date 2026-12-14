export type ErrorBoundaryState = {
  isError: boolean;
  error: unknown | null;
  errorInfo: React.ErrorInfo | null;
};
