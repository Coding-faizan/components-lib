import * as React from "react";
import { cn } from "@/utils/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "danger";
};

export function Button({
  variant = "default",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn("btn", variant === "danger" && "btn--danger", className)}
      {...props}
    >
      {children}
    </button>
  );
}
