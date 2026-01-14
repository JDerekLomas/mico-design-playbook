/**
 * Marker Highlight Component
 * Text with a highlighter marker effect behind it
 */

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface MarkerHighlightProps {
  children: ReactNode;
  color?: "yellow" | "green" | "pink" | "blue";
  className?: string;
}

const highlightColors = {
  yellow: "bg-yellow-200/70",
  green: "bg-green-200/70",
  pink: "bg-pink-200/70",
  blue: "bg-blue-200/70",
};

export function MarkerHighlight({
  children,
  color = "yellow",
  className,
}: MarkerHighlightProps) {
  return (
    <span className={cn("relative inline-block", className)}>
      <span
        className={cn(
          "absolute inset-0 -skew-y-1 -rotate-1",
          highlightColors[color]
        )}
        style={{
          left: "-4px",
          right: "-4px",
          top: "2px",
          bottom: "2px",
        }}
      />
      <span className="relative">{children}</span>
    </span>
  );
}

// CSS-only version for use in stylesheets:
/*
.marker-highlight {
  @apply relative;
}

.marker-highlight::before {
  content: '';
  @apply absolute inset-0 -skew-y-1 -rotate-1 bg-yellow-200/70;
  left: -4px;
  right: -4px;
  top: 2px;
  bottom: 2px;
  z-index: -1;
}
*/

// Usage:
// <p>
//   This is a <MarkerHighlight color="yellow">highlighted</MarkerHighlight> word.
// </p>
