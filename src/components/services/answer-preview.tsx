import { Bot, FileText, MessageCircle } from "lucide-react";
import type { AnswerFlowContent } from "./answer-flow";

function Connector() {
  return <div aria-hidden className="mx-auto h-6 w-px bg-primary/40" />;
}

/** Compact, vertical version of AnswerFlow for narrow columns. */
export default function AnswerPreview({ sources, assistant, answer }: AnswerFlowContent) {
  return (
    <div className="mx-auto w-full max-w-lg lg:me-0">
      <h3 className="mb-3 font-semibold">{sources.title}</h3>
      <ul className="space-y-2">
        {sources.items.map((item) => (
          <li key={item} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm">
            <FileText className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
            {item}
          </li>
        ))}
      </ul>
      <Connector />
      <div className="flex gap-4 rounded-2xl bg-primary p-5 text-primary-foreground sm:p-6">
        <Bot className="size-6 shrink-0" strokeWidth={1.5} />
        <div>
          <h3 className="mb-1 font-bold">{assistant.title}</h3>
          <p className="text-sm leading-relaxed">{assistant.description}</p>
        </div>
      </div>
      <Connector />
      <div className="flex gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <MessageCircle className="size-6 shrink-0 text-primary" strokeWidth={1.5} />
        <div>
          <h3 className="mb-1 font-semibold">{answer.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{answer.description}</p>
        </div>
      </div>
    </div>
  );
}
