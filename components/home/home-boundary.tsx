"use client";

import { AsyncBoundary } from "@/components/common";

import { HomeError } from "./home-error";
import { HomeLoading } from "./home-loading";

type HomeBoundaryProps = {
  children: React.ReactNode;
};

export function HomeBoundary({ children }: HomeBoundaryProps) {
  return (
    <AsyncBoundary
      loadingFallback={<HomeLoading />}
      errorFallback={({ error, reset }) => (
        <HomeError message={error.message} onRetry={reset} />
      )}
    >
      {children}
    </AsyncBoundary>
  );
}
