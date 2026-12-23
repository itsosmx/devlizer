import { cn } from "@/lib/utils";

export interface TitledItem {
  title: string;
  description: string;
}

/** Ordered path, for services where each step depends on the one before it. */
export default function ServiceSteps({ items }: { items: TitledItem[] }) {
  return (
    <ol className={cn("grid gap-8 lg:gap-6", items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5")}>
      {items.map((item, index) => (
        <li key={item.title} className="relative ps-14 lg:ps-0 lg:pt-16">
          {index < items.length - 1 && (
            <span
              aria-hidden
              className="absolute bg-primary/30 start-5 top-10 -bottom-8 w-px lg:start-10 lg:top-5 lg:bottom-auto lg:-end-6 lg:w-auto lg:h-px"
            />
          )}
          <span className="absolute start-0 top-0 size-10 rounded-full border border-primary/40 bg-card text-primary font-bold tabular-nums flex items-center justify-center">
            {index + 1}
          </span>
          <h3 className="text-lg font-semibold mb-2 pt-1.5 lg:pt-0">{item.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
