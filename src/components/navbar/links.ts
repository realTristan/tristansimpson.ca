import { Briefcase, Home, Mail, MessageCircle } from "lucide-react";
import { Linkedin, Twitter } from "@/components/brand-icons";

export const RESUME = "/Tristan_Simpson___Resume_2025.pdf";

export const projectLinks = [
  { href: "/projects/hermes", label: "Hermes" },
  { href: "/projects/versa", label: "Versa" },
  { href: "/projects/graphics", label: "Graphics & Physics" },
];

export const externalLinks = [
  { href: "https://simpsonresearch.ca", label: "Simpson Research (All)" },
  { href: "https://github.com/realtristan", label: "GitHub (@realtristan)" },
];

export const contactLinks = [
  { href: "mailto:tsimps01@uoguelph.ca", label: "Email", icon: Mail },
  {
    href: "https://www.linkedin.com/in/tristansimpsonn/",
    label: "LinkedIn",
    icon: Linkedin,
  },
  { href: "https://x.com/tristans121", label: "X (Twitter)", icon: Twitter },
];

export const mobileLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/experience", label: "Experience", icon: Briefcase },
  { href: "/journey", label: "Ask me", icon: MessageCircle },
];
