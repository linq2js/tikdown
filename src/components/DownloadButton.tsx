import React from "react";
import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface DownloadButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  icon?: React.ReactNode;
}

export function DownloadButton({
  className,
  children,
  href,
  variant = "primary",
  icon,
  ...props
}: DownloadButtonProps) {
  const variants = {
    primary:
      "bg-gradient-to-r from-pink-500 to-violet-600 text-white hover:opacity-90 shadow-lg hover:shadow-pink-500/25",
    secondary:
      "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border border-white/10",
    outline:
      "border-2 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50",
  };

  const content = (
    <>
      <span className="mr-2">{icon || <Download className="w-4 h-4" />}</span>
      {children}
    </>
  );

  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold font-heading transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(baseStyles, variants[variant], className)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={cn(baseStyles, variants[variant], className)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...(props as any)}
    >
      {content}
    </motion.button>
  );
}
