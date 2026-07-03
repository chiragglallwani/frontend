import { Suspense, type ReactNode } from "react";

import { ErrorBoundary } from "./error-boundary";

type AsyncBoundaryProps = {
  children: ReactNode;
  loadingFallback: ReactNode;
  errorFallback: (props: { error: Error; reset: () => void }) => ReactNode;
};

export function AsyncBoundary({
  children,
  loadingFallback,
  errorFallback,
}: AsyncBoundaryProps) {
  return (
    <ErrorBoundary fallback={errorFallback}>
      <Suspense fallback={loadingFallback}>{children}</Suspense>
    </ErrorBoundary>
  );
}
