import { useEffect, useRef } from "react";

/** The mouse position, from -1 to 1 on both axes, without re-rendering. */
export function usePointer(start = { x: 0, y: 0 }) {
  const pointer = useRef({ ...start });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return pointer;
}
