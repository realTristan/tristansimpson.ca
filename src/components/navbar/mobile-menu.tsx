import { AnimatePresence, motion } from "framer-motion";
import { File, Menu, X } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import { ContactIcons } from "./contact-icons";
import { mobileLinks, RESUME } from "./links";
import { ExternalMenuItems, MenuItem, ProjectMenuItems } from "./menu-item";

const MENU_ID = "mobile-menu";
const ICON_SIZE = 22;
const HIDDEN = { opacity: 0, y: 10 };
const VISIBLE = { opacity: 1, y: 0 };

interface MobileMenuButtonProps {
  ref: React.Ref<HTMLButtonElement>;
  open: boolean;
  onToggle: () => void;
}

export function MobileMenuButton({ ref, open, onToggle }: MobileMenuButtonProps) {
  const Icon = open ? X : Menu;
  const label = open ? "Close menu" : "Open menu";

  return (
    <Tooltip label={label}>
      <motion.button
        ref={ref}
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
        aria-label={label}
        aria-expanded={open}
        aria-controls={MENU_ID}
        className="flex size-11 items-center justify-center text-white md:hidden"
      >
        <Icon size={ICON_SIZE} />
      </motion.button>
    </Tooltip>
  );
}

function MenuPanel({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={HIDDEN}
      animate={VISIBLE}
      exit={HIDDEN}
      transition={{ duration: 0.18 }}
      id={MENU_ID}
      className="bg-background absolute top-full left-0 mt-2 max-h-[calc(100svh-7rem)] w-full overflow-y-auto rounded-xl border border-white/10 px-2 py-3 text-sm shadow-xl backdrop-blur-md md:hidden"
    >
      <div className="flex flex-col">
        {mobileLinks.map((link) => (
          <MenuItem key={link.href} {...link} onClick={onClose} />
        ))}
        <MenuItem href={RESUME} label="Resume" icon={File} onClick={onClose} external />
        <ProjectMenuItems onClick={onClose} />
        <ExternalMenuItems onClick={onClose} />
        <ContactIcons className="justify-center gap-4 pt-3" />
      </div>
    </motion.div>
  );
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return <AnimatePresence>{open && <MenuPanel onClose={onClose} />}</AnimatePresence>;
}
