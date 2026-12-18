import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "accent",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: "accent" | "caramel" }) {
  const styles =
    variant === "caramel"
      ? "bg-caramel/25 text-[#4a3020]"
      : "bg-accent/10 text-accent";
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", styles, className)} {...props} />;
}