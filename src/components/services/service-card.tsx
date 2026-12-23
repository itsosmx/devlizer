import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import TrackedLink from "@/components/blocks/tracked-link";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Landing page for the service. Cards without one are not clickable. */
  href?: string;
  location: string;
}

export default function ServiceCard({ icon: Icon, title, description, href, location }: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group relative h-full p-6 sm:p-8 rounded-2xl bg-card border border-border",
        href && "hover:border-primary/30 hover:-translate-y-1 transition-[border-color,translate] duration-300",
      )}
    >
      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
        <Icon className="size-6 text-primary" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        {href ? (
          <TrackedLink
            href={href}
            eventName="cta_click"
            eventParams={{ cta_name: "service_card", cta_location: location, destination: href }}
            className="inline-flex items-center gap-2 outline-none group-hover:text-primary transition-colors duration-300 after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {title}
            <ArrowRight className="size-4 text-primary rtl:rotate-180" />
          </TrackedLink>
        ) : (
          title
        )}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
