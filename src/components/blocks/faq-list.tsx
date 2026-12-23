import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/structured-data";

/** Native details keeps the answers in the HTML for crawlers. */
export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-foreground/10">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md text-lg font-semibold hover:text-primary transition-colors [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="mt-3 text-muted-foreground leading-relaxed">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
