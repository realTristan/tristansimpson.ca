import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { contactLinks } from "./links";

const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };

export function ContactIcons({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center", className)}>
      {contactLinks.map(({ href, label, icon: Icon }) => (
        <Tooltip key={href} label={label}>
          <a
            href={href}
            {...(href.startsWith("http") && NEW_TAB)}
            aria-label={label}
            className="flex size-11 items-center justify-center text-white/70 transition-colors duration-200 hover:text-blue-500 md:size-7"
          >
            <Icon aria-hidden="true" className="size-5 md:size-4" />
          </a>
        </Tooltip>
      ))}
    </div>
  );
}
