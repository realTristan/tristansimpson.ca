"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Menu,
  X,
  Mail,
  File,
  Home,
  Code,
  Briefcase,
  MessageCircle,
} from "lucide-react";
import { Linkedin, Twitter } from "@/components/brand-icons";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/magnetic-button";

const RESUME = "/Tristan_Simpson___Resume_2025.pdf";

const projectLinks = [
  { href: "/projects/hermes", label: "Hermes" },
  { href: "/projects/versa", label: "Versa" },
  { href: "/projects/graphics", label: "Graphics & Physics" },
];

const externalLinks = [
  { href: "https://simpsonresearch.ca", label: "Simpson Research (All)" },
  { href: "https://github.com/realtristan", label: "GitHub (@realtristan)" },
];

const contactLinks = [
  { href: "mailto:tsimps01@uoguelph.ca", label: "Email", icon: Mail },
  {
    href: "https://www.linkedin.com/in/tristansimpsonn/",
    label: "LinkedIn",
    icon: Linkedin,
  },
  { href: "https://x.com/tristans121", label: "X (Twitter)", icon: Twitter },
];

const mobileLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/experience", label: "Experience", icon: Briefcase },
  { href: "/journey", label: "Ask me", icon: MessageCircle },
];

const menuItem =
  "flex min-h-11 flex-row items-center gap-2 rounded-lg px-4 py-2 text-white/90 transition-colors hover:bg-white/5 hover:text-blue-400";

function ProjectsDropdown() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <MagneticButton>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="projects-menu"
          // A mouse already opened it on hover. Keyboard and touch toggle it.
          onClick={(e) => {
            const byMouse =
              (e.nativeEvent as PointerEvent).pointerType === "mouse" && e.detail > 0;
            setOpen(byMouse ? true : !open);
          }}
          className="cursor-pointer font-medium text-white/90 transition-colors duration-200 ease-linear hover:text-blue-500"
        >
          Projects
        </button>
      </MagneticButton>
      <AnimatePresence>
        {open && (
          <motion.div
            id="projects-menu"
            initial={{ opacity: 0, y: 10, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 10, x: "-50%" }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-1/2 z-[100] w-72 pt-6"
          >
            <div className="bg-background rounded-xl border border-white/10 px-2 py-3 shadow-xl">
              {projectLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={menuItem}
                >
                  <Code aria-hidden="true" className="size-4" />
                  {label}
                </Link>
              ))}
              <div className="mx-2 my-1 border-t border-white/5" />
              {externalLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={menuItem}
                >
                  <ExternalLink aria-hidden="true" className="size-4" />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const cls =
    "font-medium text-white/90 drop-shadow transition-colors duration-200 ease-linear hover:text-blue-500";

  if (external) {
    return (
      <MagneticButton className="transition-colors duration-200 ease-linear hover:text-blue-500">
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {children}
        </a>
      </MagneticButton>
    );
  }

  return (
    <MagneticButton className="transition-colors duration-200 ease-linear hover:text-blue-500">
      <Link href={href} className={cls}>
        {children}
      </Link>
    </MagneticButton>
  );
}

function ContactIcons({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center", className)}>
      {contactLinks.map(({ href, label, icon: Icon }) => (
        <a
          key={href}
          href={href}
          {...(href.startsWith("http") && {
            target: "_blank",
            rel: "noopener noreferrer",
          })}
          aria-label={label}
          className="flex size-11 items-center justify-center text-white/70 transition-colors duration-200 hover:text-blue-500 md:size-7"
        >
          <Icon aria-hidden="true" className="size-5 md:size-4" />
        </a>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setIsOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: (i: number) => ({
      opacity: 1,
      transition: { delay: i * 0.12, duration: 0.6 },
    }),
  };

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
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            custom={0}
            className="flex-shrink-0"
          >
            <Link
              href="/"
              className="text-sm font-semibold tracking-wide drop-shadow transition-colors duration-200 ease-linear hover:text-blue-500"
            >
              <span className="text-blue-500">@</span> realtristan
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 text-sm md:flex">
            <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={0}>
              <NavLink href="/experience">Experience</NavLink>
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={1}>
              <ProjectsDropdown />
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={2}>
              <NavLink href="/journey">Ask me</NavLink>
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={3}>
              <NavLink href={RESUME} external>
                Resume
              </NavLink>
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={4}>
              <div className="ml-2 border-l border-white/10 pl-4">
                <ContactIcons />
              </div>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="flex size-11 items-center justify-center text-white md:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.18 }}
                id="mobile-menu"
                className="bg-background absolute top-full left-0 mt-2 max-h-[calc(100svh-7rem)] w-full overflow-y-auto rounded-xl border border-white/10 px-2 py-3 text-sm shadow-xl backdrop-blur-md md:hidden"
              >
                <div className="flex flex-col">
                  {mobileLinks.map(({ href, label, icon: Icon }) => (
                    <Link key={href} href={href} onClick={close} className={menuItem}>
                      <Icon aria-hidden="true" className="size-4" />
                      {label}
                    </Link>
                  ))}
                  <a
                    href={RESUME}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                    className={menuItem}
                  >
                    <File aria-hidden="true" className="size-4" />
                    Resume
                  </a>

                  <div className="mx-2 my-2 border-t border-white/10" />

                  {projectLinks.map(({ href, label }) => (
                    <Link key={href} href={href} onClick={close} className={menuItem}>
                      <Code aria-hidden="true" className="size-4" />
                      {label}
                    </Link>
                  ))}
                  {externalLinks.map(({ href, label }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={close}
                      className={menuItem}
                    >
                      <ExternalLink aria-hidden="true" className="size-4" />
                      {label}
                    </a>
                  ))}

                  <div className="mx-2 my-2 border-t border-white/10" />

                  <ContactIcons className="justify-center gap-4" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </nav>
    </>
  );
}
