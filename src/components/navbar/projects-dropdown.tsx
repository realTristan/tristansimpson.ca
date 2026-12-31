"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MagneticButton } from "@/components/magnetic-button";
import { ExternalMenuItems, ProjectMenuItems } from "./menu-item";

const MENU_ID = "projects-menu";
const HIDDEN = { opacity: 0, y: 10, x: "-50%" };
const VISIBLE = { opacity: 1, y: 0, x: "-50%" };

const isMouse = (event: React.PointerEvent) => event.pointerType === "mouse";

/** Pressing Enter also fires a click, with a detail of 0. */
function isMouseClick({ nativeEvent, detail }: React.MouseEvent) {
  return (nativeEvent as PointerEvent).pointerType === "mouse" && detail > 0;
}

function DropdownPanel({ onSelect }: { onSelect: () => void }) {
  return (
    <motion.div
      id={MENU_ID}
      initial={HIDDEN}
      animate={VISIBLE}
      exit={HIDDEN}
      transition={{ duration: 0.18 }}
      className="absolute top-full left-1/2 z-[100] w-72 pt-6"
    >
      <div className="bg-background rounded-xl border border-white/10 px-2 py-3 shadow-xl">
        <ProjectMenuItems onClick={onSelect} />
        <div className="mx-2 my-1 border-t border-white/5" />
        <ExternalMenuItems onClick={onSelect} />
      </div>
    </motion.div>
  );
}

export function ProjectsDropdown() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = () => setOpen(false);

  const handlePointerEnter = (event: React.PointerEvent) => {
    if (isMouse(event)) {
      setOpen(true);
    }
  };

  const handlePointerLeave = (event: React.PointerEvent) => {
    if (isMouse(event)) {
      close();
    }
  };

  const handleBlur = (event: React.FocusEvent) => {
    const movedOutside = !event.currentTarget.contains(event.relatedTarget);

    if (movedOutside) {
      close();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape" && open) {
      close();
      buttonRef.current?.focus();
    }
  };

  // A mouse already opened it on hover. Keyboard and touch toggle it.
  const handleClick = (event: React.MouseEvent) => {
    setOpen(isMouseClick(event) || !open);
  };

  return (
    <div
      className="relative"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <MagneticButton>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={MENU_ID}
          onClick={handleClick}
          className="cursor-pointer font-medium text-white/90 transition-colors duration-200 ease-linear hover:text-blue-500"
        >
          Projects
        </button>
      </MagneticButton>

      <AnimatePresence>{open && <DropdownPanel onSelect={close} />}</AnimatePresence>
    </div>
  );
}
