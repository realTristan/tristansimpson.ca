import type { CSSProperties } from "react";

/** For things with the `rise` or `fade` class. Higher ones show up later. */
export function order(place: number) {
  return { "--order": place } as CSSProperties;
}
