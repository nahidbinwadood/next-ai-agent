import Link from 'next/link';
import { Sparkles, Wallet } from 'lucide-react';

import { ChatPanel } from '@/components/chat/chat-panel';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * Parent for the chat route: header + `ChatPanel` only.
 * Sidebar removed so the learning path is a single starter message.
 */
export function ChatPage() {
  return (
    <div className="flex h-dvh flex-col bg-background">
      <header className="flex h-14 shrink-0 items-center justify-between border-b px-4">
        <p className="truncate text-sm font-medium">Next AI Agent</p>
        <div className="flex items-center gap-2">
          <Link
            href="/expenses"
            aria-label="Voice expenses"
            className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}
          >
            <Wallet data-icon="inline-start" />
            <span className="hidden sm:inline">Voice expenses</span>
          </Link>
          <span className="flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">
            <Sparkles className="size-3" aria-hidden />
            Gemini
          </span>
          <ThemeToggle />
        </div>
      </header>

      <ChatPanel />
    </div>
  );
}

