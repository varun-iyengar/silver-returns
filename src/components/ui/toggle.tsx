"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export function Toggle({
  pressed,
  onPressedChange,
  children,
}: {
  pressed: boolean;
  onPressedChange: (value: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={() => onPressedChange(!pressed)}
      className={cn(
        "rounded-full border px-3 py-1 text-sm",
        pressed ? "bg-slate-800 text-white" : "bg-white text-slate-700"
      )}
    >
      {children}
    </button>
  );
}
