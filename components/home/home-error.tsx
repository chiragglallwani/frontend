import { ErrorState } from "@/components/common";

type HomeErrorProps = {
  message: string;
  onRetry?: () => void;
};

export function HomeError({ message, onRetry }: HomeErrorProps) {
  return (
    <ErrorState
      title="Failed to load home"
      message={message}
      onRetry={onRetry}
    />
  );
}
