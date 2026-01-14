/**
 * Sticky Note Component
 * A card component that looks like a physical sticky note with tape
 */

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface StickyNoteProps {
  children: ReactNode;
  color?: "yellow" | "pink" | "green" | "blue";
  rotation?: number;
  withTape?: boolean;
  tapePosition?: "top-left" | "top-center" | "top-right";
  className?: string;
}

const colorClasses = {
  yellow: "bg-[#FFF9C4] text-[#5D4E00]",
  pink: "bg-[#FFCDD2] text-[#5D0000]",
  green: "bg-[#C8E6C9] text-[#1B5E20]",
  blue: "bg-[#BBDEFB] text-[#0D47A1]",
};

const tapePositions = {
  "top-left": "-top-2 left-4 rotate-[-8deg]",
  "top-center": "-top-2 left-1/2 -translate-x-1/2 rotate-3",
  "top-right": "-top-2 right-4 rotate-[8deg]",
};

export function StickyNote({
  children,
  color = "yellow",
  rotation = 0,
  withTape = true,
  tapePosition = "top-center",
  className,
}: StickyNoteProps) {
  return (
    <div
      className={cn(
        "relative p-5 shadow-lg font-handwriting",
        colorClasses[color],
        className
      )}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {withTape && (
        <div
          className={cn(
            "absolute w-16 h-5 bg-[#F5F5DC]/80 shadow-sm",
            tapePositions[tapePosition]
          )}
        />
      )}
      {children}
    </div>
  );
}

// Usage example:
// <StickyNote color="yellow" rotation={-2} tapePosition="top-left">
//   <p className="text-lg">Your note content here!</p>
// </StickyNote>
