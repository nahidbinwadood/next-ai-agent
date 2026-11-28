import { MessageSquareText, Settings, SquarePen, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { ConversationSummary } from "@/lib/mock-chat";

export function ChatSidebar({
  conversations,
  activeId,
}: {
  conversations: ConversationSummary[];
  activeId?: string;
}) {
  // Group by the `when` label, keeping the original order.
  const groups = conversations.reduce<Record<string, ConversationSummary[]>>(
    (acc, c) => ({ ...acc, [c.when]: [...(acc[c.when] ?? []), c] }),
    {},
  );

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r bg-muted/30 md:flex">
      <div className="flex items-center gap-2 px-4 py-4">
        <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Sparkles className="size-4" aria-hidden />
        </span>
        <span className="text-sm font-semibold tracking-tight">Next AI Agent</span>
      </div>

      <div className="px-3 pb-3">
        <Button variant="outline" className="w-full justify-start">
          <SquarePen data-icon="inline-start" />
          New chat
        </Button>
      </div>

      <ScrollArea className="min-h-0 flex-1 px-3">
        <nav aria-label="Conversations" className="flex flex-col gap-4 pb-4">
          {Object.entries(groups).map(([label, items]) => (
            <div key={label}>
              <h2 className="px-2 pb-1 text-xs font-medium text-muted-foreground">
                {label}
              </h2>
              <ul className="flex flex-col gap-0.5">
                {items.map((c) => (
                  <li key={c.id}>
                    <a
                      href="#"
                      aria-current={c.id === activeId ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
                        c.id === activeId && "bg-muted font-medium",
                      )}
                    >
                      <MessageSquareText
                        className="size-3.5 shrink-0 text-muted-foreground"
                        aria-hidden
                      />
                      <span className="truncate">{c.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </ScrollArea>

      <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
        <span>
          Model: <span className="font-mono">gemini</span>
        </span>
        <Button variant="ghost" size="icon-sm" aria-label="Settings">
          <Settings />
        </Button>
      </div>
    </aside>
  );
}
