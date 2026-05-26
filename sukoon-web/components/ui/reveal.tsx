"use client";

import { motion, type Variants } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  as?: "div" | "section" | "li" | "span";
}

const variants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut", delay },
  }),
};

export function Reveal({ children, delay = 0, className, as = "div", y = 20 }: RevealProps) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      variants={{
        hidden: { opacity: 0, y },
        show: (d: number = 0) => ({
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: "easeOut", delay: d },
        }),
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      custom={delay}
      className={className}
    >
      {children}
    </Component>
  );
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const fadeUpItem: Variants = variants;
