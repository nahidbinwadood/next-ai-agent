import { ChatPage } from '@/components/chat/chat-page';

// The route file only renders the parent component; all UI lives in components/chat.
export default function Home({ searchParams }: PageProps<'/'>) {
  return <ChatPage searchParams={searchParams} />;
}
