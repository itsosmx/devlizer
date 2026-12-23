import { Bot, FileText, MessageCircle, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TitledItem } from "./service-steps";

export interface AnswerFlowContent {
  sources: { title: string; items: string[] };
  assistant: TitledItem;
  answer: TitledItem;
  handoff: TitledItem;
}

function Connector() {
  return <div aria-hidden className="mx-auto h-8 w-px bg-primary/40 lg:h-px lg:w-full" />;
}

function Outcome({ icon: Icon, title, description }: TitledItem & { icon: LucideIcon }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-border bg-card p-6">
      <Icon className="size-6 shrink-0 text-primary" strokeWidth={1.5} />
      <div>
        <h3 className="font-semibold mb-1">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

/** Shows how an assistant turns a company's content into an answer or a handoff. */
export default function AnswerFlow({ sources, assistant, answer, handoff }: AnswerFlowContent) {
  return (
    <div className="grid items-center lg:grid-cols-[1fr_3rem_1fr_3rem_1.2fr]">
      <div>
        <h3 className="font-semibold mb-4">{sources.title}</h3>
        <ul className="space-y-3">
          {sources.items.map((item) => (
            <li key={item} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
              <FileText className="size-5 shrink-0 text-muted-foreground" strokeWidth={1.5} />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <Connector />
      <div className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
        <Bot className="size-8 mb-6" strokeWidth={1.5} />
        <h3 className="text-xl font-bold mb-2">{assistant.title}</h3>
        <p className="leading-relaxed">{assistant.description}</p>
      </div>
      <Connector />
      <div className="space-y-4">
        <Outcome icon={MessageCircle} {...answer} />
        <Outcome icon={UserRound} {...handoff} />
      </div>
    </div>
  );
}
