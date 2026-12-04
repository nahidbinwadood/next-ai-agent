import { BookOpen, type LucideIcon } from "lucide-react";

// Static mock data for the UI design pass. Delete once real chat state is wired up.
// The shape mirrors the AI SDK idea of a message made of typed "parts".

export type MessagePart =
  | { type: "text"; text: string }
  | { type: "code"; language: string; code: string }
  | {
      type: "tool";
      name: string;
      status: "running" | "done";
      input: string;
      output?: string;
    };

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  parts: MessagePart[];
};

export type Suggestion = { text: string; icon: LucideIcon };

/** Single starter prompt — the homepage learning path begins here. */
export const mockSuggestions: Suggestion[] = [
  {
    text: "Tell me more about the Vercel AI SDK. I'm new and want to explore it.",
    icon: BookOpen,
  },
];
