import { Sparkles } from "lucide-react";

import { ChatComposer } from "@/components/chat/chat-composer";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { EmptyState, ErrorBanner } from "@/components/chat/chat-states";
import { MessageBubble, TypingIndicator } from "@/components/chat/message";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  mockConversations,
  mockMessages,
  mockSuggestions,
  type ChatMessage,
} from "@/lib/mock-chat";

// Design preview only: /?state=empty | thinking | streaming | error switches the mock state.
// Replace with real `useChat` state when integrating.
const streamingReply: ChatMessage = {
  id: "m5",
  role: "assistant",
  parts: [
    {
      type: "text",
      text: "Streaming means the model sends its answer in small pieces as it writes, so you can start reading right away instead of waiting for the whole reply",
    },
  ],
};

/**
 * The full chat screen: sidebar, header, message list and composer.
 *
 * Async because it reads `searchParams` (runtime data). It must be rendered
 * inside a <Suspense> boundary; see `ChatPage`.
 */
export async function ChatView({
  searchParams,
}: {
  searchParams: PageProps<"/">["searchParams"];
}) {
  const { state } = await searchParams;
  const mode = typeof state === "string" ? state : "default";

  const messages = mode === "empty" ? [] : mockMessages;

  return (
    <div className="flex h-dvh bg-background">
      <ChatSidebar conversations={mockConversations} activeId="c1" />

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between border-b px-4">
          <h2 className="truncate text-sm font-medium">
            {mode === "empty" ? "New chat" : "Explain streamText"}
          </h2>
          <span className="flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">
            <Sparkles className="size-3" aria-hidden />
            Gemini
          </span>
        </header>

        <ScrollArea className="min-h-0 flex-1">
          {messages.length === 0 ? (
            <EmptyState suggestions={mockSuggestions} />
          ) : (
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6">
              {messages.map((m) => (
                <MessageBubble key={m.id} message={m} />
              ))}

              {mode === "streaming" && (
                <>
                  <MessageBubble
                    message={{
                      id: "m4b",
                      role: "user",
                      parts: [{ type: "text", text: "Explain streaming simply." }],
                    }}
                  />
                  <MessageBubble message={streamingReply} streaming />
                </>
              )}

              {mode === "thinking" && (
                <div className="flex gap-3 pl-11">
                  <TypingIndicator />
                </div>
              )}

              {mode === "error" && (
                <ErrorBanner message="The model request failed. Check your API key and try again." />
              )}
            </div>
          )}
        </ScrollArea>

        <ChatComposer streaming={mode === "streaming"} />
      </main>
    </div>
  );
}
