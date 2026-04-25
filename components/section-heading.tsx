import { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function SectionHeading({
  kicker,
  title,
  description,
  icon: Icon
}: {
  kicker: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <Badge className="mb-4 gap-2">
        {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
        {kicker}
      </Badge>
      <h2 className="text-3xl font-semibold tracking-normal text-white md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-300">{description}</p>
      ) : null}
    </div>
  );
}
