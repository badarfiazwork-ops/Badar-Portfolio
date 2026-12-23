import type { ReactNode } from "react";
import { site } from "@/content/site";

/** Marks content that is still missing. Never rendered in production builds. */
export function Gap({ children }: { children: ReactNode }) {
  if (!site.showGaps) return null;
  return (
    <p className="gap">
      <strong>To add:</strong> {children}
    </p>
  );
}
