"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  size?: "default" | "compact";
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  className,
  size = "default",
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden gradient-warm",
        size === "compact" ? "pt-14 pb-16 md:pt-20 md:pb-20" : "pt-20 pb-24 md:pt-28 md:pb-28",
        className,
      )}
    >
      <div className="absolute inset-0 -z-10 opacity-[0.05] bg-grain mix-blend-multiply" />
      <svg
        aria-hidden
        className="absolute -top-10 left-1/2 -z-10 h-[420px] w-[680px] -translate-x-1/2 opacity-[0.06]"
        viewBox="0 0 680 420"
        fill="none"
      >
        <path
          d="M40 400V230a300 300 0 0 1 600 0v170"
          stroke="#0E5C4E"
          strokeWidth="1.5"
        />
        <path
          d="M140 400V270a200 200 0 0 1 400 0v130"
          stroke="#0E5C4E"
          strokeWidth="1.5"
        />
      </svg>

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05, ease: "easeOut" }}
            className={cn(
              "text-balance text-teal-700 font-display",
              eyebrow && "mt-4",
              size === "compact" ? "text-display-md" : "text-display-lg",
            )}
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
              className="mt-6 text-lg leading-relaxed text-ink-500 text-pretty"
            >
              {description}
            </motion.p>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
