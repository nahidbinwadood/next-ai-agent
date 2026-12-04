'use client';

import { useEffect, useRef, useState } from 'react';

import { getAnswer, type ChatTurn } from '@/app/actions';
import { ChatComposer } from '@/components/chat/chat-composer';
import { EmptyState, ErrorBanner } from '@/components/chat/chat-states';
import { MessageBubble, TypingIndicator } from '@/components/chat/message';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockSuggestions, type ChatMessage } from '@/lib/mock-chat';

/** Flattens a message to the plain-text turn the Server Action expects. */
function toTurn(message: ChatMessage): ChatTurn {
  const text = message.parts
    .flatMap((part) => (part.type === 'text' ? [part.text] : []))
    .join('\n');
  return { role: message.role, text };
}

/**
 * The interactive part of the chat: message list, loading/error states and
 * composer. It owns the conversation state and talks to the `getAnswer`
 * Server Action.
 */
export function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Empty element at the end of the list, scrolled into view on every update.
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, pending, error]);

  /** Asks the model to answer the given history and appends its reply. */
  async function requestAnswer(history: ChatMessage[]) {
    setPending(true);
    setError(null);
    try {
      const result = await getAnswer(history.map(toTurn));
      if (result.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: 'assistant',
            parts: [{ type: 'text', text: result.text }],
          },
        ]);
      } else {
        setError(result.error);
      }
    } catch {
      // The request itself failed (offline, server down), not the model.
      setError('Could not reach the server. Check your connection.');
    } finally {
      setPending(false);
    }
  }

  function handleSend(text: string) {
    if (pending) return;
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      parts: [{ type: 'text', text }],
    };
    const history = [...messages, userMessage];
    setMessages(history);
    void requestAnswer(history);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <ScrollArea className="min-h-0 flex-1">
        {messages.length === 0 ? (
          <EmptyState suggestions={mockSuggestions} onSelect={handleSend} />
        ) : (
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}

            {pending && (
              <div className="flex gap-3 pl-11">
                <TypingIndicator />
              </div>
            )}

            {error && (
              <ErrorBanner
                message={error}
                onRetry={() => void requestAnswer(messages)}
              />
            )}

            <div ref={endRef} />
          </div>
        )}
      </ScrollArea>

      <ChatComposer onSend={handleSend} pending={pending} />
    </div>
  );
}
