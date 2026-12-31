"use client";

import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { MagneticButton } from "@/components/magnetic-button";
import { ExternalMenuItems, ProjectMenuItems } from "./menu-item";

/** A mouse already opened it on hover, so a click shouldn't close it again. */
function ignoreMouseClick(event: React.MouseEvent) {
  const { pointerType } = event.nativeEvent as PointerEvent;

  // Pressing Enter also fires a click, with a detail of 0
  if (pointerType === "mouse" && event.detail > 0) {
    event.preventDefault();
  }
}

/** Opens on hover, or with a tap or the keyboard. */
export function ProjectsDropdown() {
  return (
    <NavigationMenu.Root delayDuration={0} aria-label="Projects">
      <NavigationMenu.List>
        <NavigationMenu.Item className="relative">
          <MagneticButton>
            <NavigationMenu.Trigger
              onClick={ignoreMouseClick}
              className="font-medium text-white/90 transition-colors duration-200 ease-linear hover:text-blue-500"
            >
              Projects
            </NavigationMenu.Trigger>
          </MagneticButton>

          <NavigationMenu.Content className="data-[state=open]:animate-in data-[state=closed]:animate-out fade-in-0 fade-out-0 slide-in-from-top-2 slide-out-to-top-2 absolute top-full left-1/2 z-[100] -ml-36 w-72 pt-6 duration-200">
            <div className="bg-background rounded-xl border border-white/10 px-2 py-3 shadow-xl">
              <ProjectMenuItems wrapper={NavigationMenu.Link} />
              <ExternalMenuItems wrapper={NavigationMenu.Link} />
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
