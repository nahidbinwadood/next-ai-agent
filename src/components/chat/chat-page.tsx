import { Suspense } from "react";

import { ChatView } from "@/components/chat/chat-view";

/**
 * Parent component for the chat route.
 *
 * `ChatView` reads `searchParams`, which is runtime data. With `cacheComponents`
 * enabled that must happen inside <Suspense>, otherwise Next reports a
 * "Blocking Route" error. The fallback keeps the page shell instant.
 */
export function ChatPage({
  searchParams,
}: {
  searchParams: PageProps<"/">["searchParams"];
}) {
  return (
    <Suspense fallback={<div className="h-dvh bg-background" />}>
      <ChatView searchParams={searchParams} />
    </Suspense>
  );
}
