import * as Popover from "@radix-ui/react-popover";
import { File, Menu, X } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import { ContactIcons } from "./contact-icons";
import { mobileLinks, RESUME } from "./links";
import { ExternalMenuItems, MenuItem, ProjectMenuItems } from "./menu-item";

const ICON_SIZE = 22;
const GAP = 8;

function MenuItems() {
  return (
    <div className="flex flex-col">
      {mobileLinks.map((link) => (
        <MenuItem key={link.href} {...link} wrapper={Popover.Close} />
      ))}
      <MenuItem
        href={RESUME}
        label="Resume"
        icon={File}
        wrapper={Popover.Close}
        external
      />
      <ProjectMenuItems wrapper={Popover.Close} />
      <ExternalMenuItems wrapper={Popover.Close} />
      <ContactIcons className="justify-center gap-4 pt-3" />
    </div>
  );
}

export function MobileMenuButton({ open }: { open: boolean }) {
  const Icon = open ? X : Menu;
  const label = open ? "Close menu" : "Open menu";

  return (
    <Tooltip label={label}>
      <Popover.Trigger
        aria-label={label}
        className="flex size-11 items-center justify-center text-white transition-transform active:scale-95 md:hidden"
      >
        <Icon size={ICON_SIZE} />
      </Popover.Trigger>
    </Tooltip>
  );
}

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The bar it opens under, with a MobileMenuButton inside. */
  children: React.ReactElement;
}

/** The menu on phones, as wide as the bar. */
export function MobileMenu({ open, onOpenChange, children }: MobileMenuProps) {
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange}>
      <Popover.Anchor asChild>{children}</Popover.Anchor>

      <Popover.Portal>
        <Popover.Content
          aria-label="Menu"
          sideOffset={GAP}
          className="bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fade-in-0 fade-out-0 slide-in-from-bottom-2 slide-out-to-bottom-2 z-[100] max-h-(--radix-popover-content-available-height) w-(--radix-popover-trigger-width) overflow-y-auto rounded-xl border border-white/10 px-2 py-3 text-sm shadow-xl duration-200 md:hidden"
        >
          <MenuItems />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
