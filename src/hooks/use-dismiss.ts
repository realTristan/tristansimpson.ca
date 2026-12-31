import { useEffect, type RefObject } from "react";

interface DismissOptions {
  /** The open menu, together with the button that opens it. */
  ref: RefObject<HTMLElement | null>;
  buttonRef: RefObject<HTMLElement | null>;
  open: boolean;
  onDismiss: () => void;
}

/** Closes a menu on Escape, on a press outside, or when the focus moves somewhere else. */
export function useDismiss({ ref, buttonRef, open, onDismiss }: DismissOptions) {
  useEffect(() => {
    if (!open) {
      return;
    }

    const isInside = (target: EventTarget | null) =>
      Boolean(ref.current?.contains(target as Node | null));

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      // The focused item is about to disappear
      if (isInside(document.activeElement)) {
        buttonRef.current?.focus();
      }

      onDismiss();
    };

    const handleOutside = (event: Event) => {
      if (!isInside(event.target)) {
        onDismiss();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("focusin", handleOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("focusin", handleOutside);
    };
  }, [ref, buttonRef, open, onDismiss]);
}
