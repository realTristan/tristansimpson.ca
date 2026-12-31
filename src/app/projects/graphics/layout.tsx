import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Graphics & Physics",
  description:
    "Verlet, CGL and WinGL: rendering and physics engines written from scratch.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
