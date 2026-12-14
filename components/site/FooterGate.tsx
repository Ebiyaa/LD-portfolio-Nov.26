"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Pages that end without the "Connect" footer. */
export const NO_FOOTER = new Set(["/playground"]);

/** Renders the site footer on every page except those in NO_FOOTER. */
export default function FooterGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return NO_FOOTER.has(pathname) ? null : children;
}
