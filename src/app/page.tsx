import { ChatPage } from '@/components/chat/chat-page';

// Route segment config: the `getAnswer` Server Action runs under the page's
// limit, so this caps how long one model call may take (seconds).
export const maxDuration = 30;

// The route file only renders the parent component; all UI lives in components/chat.
export default function Home() {
  return <ChatPage />;
}
