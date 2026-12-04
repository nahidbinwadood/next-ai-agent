'use client';

import { ArrowUp, LoaderCircle } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';

/**
 * Message input. Enter sends, Shift+Enter adds a new line.
 * While `pending`, typing still works but sending is blocked.
 */
export function ChatComposer({
  onSend,
  pending = false,
}: {
  onSend: (text: string) => void;
  pending?: boolean;
}) {
  const [text, setText] = useState('');
  const canSend = text.trim().length > 0 && !pending;

  function submit() {
    if (!canSend) return;
    onSend(text.trim());
    setText('');
  }

  return (
    <form
      className="mx-auto w-full max-w-3xl px-4 pb-4"
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <div className="flex items-end gap-2 rounded-2xl border bg-card p-2 shadow-sm focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
        <label htmlFor="chat-input" className="sr-only">
          Message
        </label>
        <textarea
          id="chat-input"
          rows={1}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            // Ignore Enter while an IME (e.g. Bangla/Japanese input) is composing.
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              submit();
            }
          }}
          placeholder="Ask Gemini anything…"
          className="max-h-40 min-h-9 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground"
        />
        <Button
          type="submit"
          size="icon-lg"
          disabled={!canSend}
          aria-label={pending ? 'Waiting for response' : 'Send message'}
        >
          {pending ? <LoaderCircle className="animate-spin motion-reduce:animate-none" /> : <ArrowUp />}
        </Button>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        AI can make mistakes. Check important information.
      </p>
    </form>
  );
}
