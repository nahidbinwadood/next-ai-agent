import { RotateCcw, Sparkles, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Suggestion } from "@/lib/mock-chat";

/** Shown before the first message. One starter prompt kicks off the learning path. */
export function EmptyState({
  suggestions,
  onSelect,
}: {
  suggestions: Suggestion[];
  onSelect: (text: string) => void;
}) {
  // Homepage learning path: intentionally one starter, not a grid of options.
  const starter = suggestions[0];
  const Icon = starter?.icon;

  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center gap-6 px-4 py-12 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
        <Sparkles className="size-6" aria-hidden />
      </span>
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          Start learning here
        </h1>
        <p className="text-sm text-muted-foreground">
          Send this to start exploring the Vercel AI SDK. Type your own
          questions anytime.
        </p>
      </div>
      {starter && Icon && (
        <button
          type="button"
          onClick={() => onSelect(starter.text)}
          className="flex w-full max-w-md items-start gap-3 rounded-xl border bg-card px-4 py-3 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Icon
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden
          />
          {starter.text}
        </button>
      )}
    </div>
  );
}



/** Inline error with a Retry button that re-sends the last request. */
export function ErrorBanner({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm"
    >
      <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="font-medium text-destructive">Something went wrong</p>
        <p className="text-muted-foreground">{message}</p>
      </div>
      <Button variant="outline" size="sm" onClick={onRetry}>
        <RotateCcw data-icon="inline-start" />
        Retry
      </Button>
    </div>
  );
}
