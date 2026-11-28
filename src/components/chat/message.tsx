import {
  CircleCheck,
  CircleUser,
  Code,
  Copy,
  LoaderCircle,
  RefreshCw,
  Sparkles,
  SquareFunction,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ChatMessage, MessagePart } from "@/lib/mock-chat";

function ToolCallCard({
  part,
}: {
  part: Extract<MessagePart, { type: "tool" }>;
}) {
  const running = part.status === "running";
  return (
    <div className="rounded-lg border bg-muted/40 text-sm">
      <div className="flex items-center gap-2 border-b px-3 py-2">
        <SquareFunction className="size-3.5 text-muted-foreground" aria-hidden />
        <span className="font-mono text-xs font-medium">{part.name}</span>
        <span
          className={cn(
            "ml-auto flex items-center gap-1 text-xs",
            running ? "text-muted-foreground" : "text-emerald-600 dark:text-emerald-400",
          )}
        >
          {running ? (
            <>
              <LoaderCircle className="size-3 animate-spin motion-reduce:animate-none" aria-hidden />
              Running
            </>
          ) : (
            <>
              <CircleCheck className="size-3" aria-hidden />
              Done
            </>
          )}
        </span>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 px-3 py-2 font-mono text-xs">
        <dt className="text-muted-foreground">input</dt>
        <dd className="min-w-0 wrap-break-word">{part.input}</dd>
        {part.output && (
          <>
            <dt className="text-muted-foreground">output</dt>
            <dd className="min-w-0 wrap-break-word">{part.output}</dd>
          </>
        )}
      </dl>
    </div>
  );
}

function CodeBlock({
  part,
}: {
  part: Extract<MessagePart, { type: "code" }>;
}) {
  return (
    <div className="overflow-hidden rounded-lg border bg-muted/40">
      <div className="flex items-center gap-2 border-b px-3 py-1.5 font-mono text-xs text-muted-foreground">
        <Code className="size-3.5" aria-hidden />
        {part.language}
        <Button variant="ghost" size="icon-xs" className="ml-auto" aria-label="Copy code">
          <Copy />
        </Button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed">
        <code>{part.code}</code>
      </pre>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div
      role="status"
      aria-label="Assistant is thinking"
      className="flex items-center gap-1 py-2"
    >
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 motion-reduce:animate-none"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  );
}

export function MessageBubble({
  message,
  streaming = false,
}: {
  message: ChatMessage;
  streaming?: boolean;
}) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <Avatar className="mt-0.5 shrink-0">
        <AvatarFallback
          className={cn(isUser ? "bg-primary text-primary-foreground" : "bg-muted")}
        >
          {isUser ? (
            <CircleUser className="size-4" aria-label="You" />
          ) : (
            <Sparkles className="size-4" aria-label="Assistant" />
          )}
        </AvatarFallback>
      </Avatar>

      <div
        className={cn(
          "flex min-w-0 max-w-[85%] flex-col gap-2 text-sm leading-relaxed",
          isUser && "items-end",
        )}
      >
        {message.parts.map((part, i) => {
          if (part.type === "tool") return <ToolCallCard key={i} part={part} />;
          if (part.type === "code") return <CodeBlock key={i} part={part} />;
          return (
            <p
              key={i}
              className={cn(
                "whitespace-pre-wrap wrap-break-word",
                isUser && "rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2 text-primary-foreground",
              )}
            >
              {part.text}
              {streaming && i === message.parts.length - 1 && (
                <span
                  aria-hidden
                  className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 animate-pulse bg-foreground/70 motion-reduce:animate-none"
                />
              )}
            </p>
          );
        })}

        {!isUser && !streaming && (
          <div className="-ml-1.5 flex items-center gap-0.5 text-muted-foreground">
            <Button variant="ghost" size="icon-sm" aria-label="Copy response">
              <Copy />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Good response">
              <ThumbsUp />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Bad response">
              <ThumbsDown />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Regenerate response">
              <RefreshCw />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
