import { ArrowUp, Square } from "lucide-react";

import { Button } from "@/components/ui/button";

// Static design only: no handlers yet. `streaming` swaps Send for Stop.
export function ChatComposer({ streaming = false }: { streaming?: boolean }) {
  return (
    <form className="mx-auto w-full max-w-3xl px-4 pb-4">
      <div className="flex items-end gap-2 rounded-2xl border bg-card p-2 shadow-sm focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
        <label htmlFor="chat-input" className="sr-only">
          Message
        </label>
        <textarea
          id="chat-input"
          rows={1}
          placeholder="Ask Gemini anything…"
          className="max-h-40 min-h-9 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground"
        />
        {streaming ? (
          <Button type="button" size="icon-lg" variant="secondary" aria-label="Stop generating">
            <Square className="fill-current" />
          </Button>
        ) : (
          <Button type="submit" size="icon-lg" aria-label="Send message">
            <ArrowUp />
          </Button>
        )}
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        AI can make mistakes. Check important information.
      </p>
    </form>
  );
}
