import * as React from "react";
import { cn } from "@/lib/utils";

export function Button({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "rounded-lg bg-slate-900 text-white px-3 py-1.5 text-sm hover:bg-slate-700 transition",
        className
      )}
      {...props}
    />
  );
}
