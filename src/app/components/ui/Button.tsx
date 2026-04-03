import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#050505] disabled:opacity-50 disabled:pointer-events-none active:scale-95 cursor-pointer relative overflow-hidden",
          {
            "bg-[#CCFF00] text-black hover:bg-[#b3e600] hover:shadow-[0_0_25px_rgba(204,255,0,0.4)] focus:ring-[#CCFF00]":
              variant === "primary",
            "bg-zinc-800 text-white hover:bg-zinc-700 hover:shadow-lg focus:ring-zinc-700":
              variant === "secondary",
            "border border-zinc-700 text-white hover:bg-zinc-800/50 hover:border-[#CCFF00] hover:text-[#CCFF00] hover:shadow-[0_0_15px_rgba(204,255,0,0.15)]":
              variant === "outline",
            "bg-transparent text-zinc-300 hover:text-white hover:bg-zinc-800/30": variant === "ghost",
            "h-10 px-5 text-sm": size === "sm",
            "h-12 px-7 text-base": size === "md",
            "h-14 px-8 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
