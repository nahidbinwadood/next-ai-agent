import { Braces, CloudSun, GitCompareArrows, Zap, type LucideIcon } from "lucide-react";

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

export type ConversationSummary = {
  id: string;
  title: string;
  when: string;
};

export const mockConversations: ConversationSummary[] = [
  { id: "c1", title: "Explain streamText", when: "Today" },
  { id: "c2", title: "Weather tool example", when: "Today" },
  { id: "c3", title: "Zod schema for recipes", when: "Yesterday" },
  { id: "c4", title: "Why is my route 500ing?", when: "Yesterday" },
  { id: "c5", title: "System prompt ideas", when: "Last week" },
];

export const mockMessages: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    parts: [{ type: "text", text: "What's the weather like in Dhaka right now?" }],
  },
  {
    id: "m2",
    role: "assistant",
    parts: [
      {
        type: "tool",
        name: "getWeather",
        status: "done",
        input: '{ "city": "Dhaka" }',
        output: '{ "tempC": 31, "condition": "Humid, partly cloudy" }',
      },
      {
        type: "text",
        text: "It's about 31°C in Dhaka, humid and partly cloudy. A light layer is plenty, and keep water close.",
      },
    ],
  },
  {
    id: "m3",
    role: "user",
    parts: [
      { type: "text", text: "Show me the smallest streamText route handler." },
    ],
  },
  {
    id: "m4",
    role: "assistant",
    parts: [
      {
        type: "text",
        text: "Here's a minimal version. It takes the chat messages, asks the model, and streams the reply back:",
      },
      {
        type: "code",
        language: "ts",
        code: `export async function POST(req: Request) {
  const { messages } = await req.json();
  const result = streamText({ model, messages });
  return result.toUIMessageStreamResponse();
}`,
      },
    ],
  },
];

export type Suggestion = { text: string; icon: LucideIcon };

export const mockSuggestions: Suggestion[] = [
  { text: "Explain how streaming works in simple terms", icon: Zap },
  { text: "Write a tool that returns the weather", icon: CloudSun },
  { text: "Extract tags and a summary from this text", icon: Braces },
  {
    text: "What's the difference between generateText and streamText?",
    icon: GitCompareArrows,
  },
];
