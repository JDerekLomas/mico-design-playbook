/**
 * Notebook Card Component
 * A card with lined paper background like a notebook page
 */

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface NotebookCardProps {
  children: ReactNode;
  lineColor?: string;
  lineSpacing?: number;
  className?: string;
}

export function NotebookCard({
  children,
  lineColor = "#E8D9C0",
  lineSpacing = 24,
  className,
}: NotebookCardProps) {
  return (
    <div
      className={cn(
        "relative bg-paper-50 rounded-lg p-6 border border-earth-200/50 shadow-sm",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(${lineColor} 1px, transparent 1px)`,
        backgroundSize: `100% ${lineSpacing}px`,
        backgroundPosition: "0 16px",
      }}
    >
      {children}
    </div>
  );
}

// With margin line variant
export function NotebookCardWithMargin({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative bg-paper-50 rounded-lg border border-earth-200/50 shadow-sm overflow-hidden",
        className
      )}
    >
      {/* Red margin line */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-red-300/50" />

      {/* Lined background */}
      <div
        className="p-6 pl-16"
        style={{
          backgroundImage: "linear-gradient(#E8D9C0 1px, transparent 1px)",
          backgroundSize: "100% 24px",
          backgroundPosition: "0 16px",
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Usage:
// <NotebookCard>
//   <h3 className="font-display text-lg">Title</h3>
//   <p>Content on lined paper</p>
// </NotebookCard>
