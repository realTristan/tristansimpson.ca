"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useDismiss } from "@/hooks/use-dismiss";
import { DesktopNav } from "./desktop-nav";
import { FadeIn } from "./fade-in";
import { MobileMenu, MobileMenuButton } from "./mobile-menu";

function HomeLink() {
  return (
    <Link
      href="/"
      className="text-sm font-semibold tracking-wide drop-shadow transition-colors duration-200 ease-linear hover:text-blue-500"
    >
      <span className="text-blue-500">@</span> realtristan
    </Link>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setIsOpen(false), []);
  const toggle = () => setIsOpen(!isOpen);

  useDismiss({ ref: navRef, buttonRef, open: isOpen, onDismiss: close });

  return (
    <>
      <div className="h-20" />

      <nav
        ref={navRef}
        aria-label="Main"
        className="fixed top-4 left-1/2 z-[100] w-full max-w-4xl -translate-x-1/2 px-4 sm:px-12 md:top-6"
      >
        <motion.div
          className="bg-background/70 flex items-center justify-between rounded-2xl border border-white/10 py-2 pr-3 pl-5 shadow-xl backdrop-blur-md md:py-3 md:pr-6 md:pl-6"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <FadeIn order={0} className="flex-shrink-0">
            <HomeLink />
          </FadeIn>

          <DesktopNav />
          <MobileMenuButton ref={buttonRef} open={isOpen} onToggle={toggle} />
          <MobileMenu open={isOpen} onClose={close} />
        </motion.div>
      </nav>
    </>
  );
}
