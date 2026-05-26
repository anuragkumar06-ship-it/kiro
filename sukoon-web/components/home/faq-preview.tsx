"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/lib/content";
import { cn } from "@/lib/utils";

export function FaqPreview() {
  const items = faqs[0].items.slice(0, 4);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Common questions"
              title={
                <>
                  Honest answers,
                  <br />
                  <span className="italic text-saffron-500">no fine print.</span>
                </>
              }
              description="Most of our family conversations start the same way. Here are the four questions we hear first."
            />
            <Link href="/faq" className="btn-ghost mt-6 group">
              See full FAQ
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-ink-100">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="py-2">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-start gap-4 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-sm text-saffron-500 mt-1 shrink-0 w-6">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-display text-lg text-teal-700">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 flex-none text-ink-400 transition-transform",
                        isOpen && "rotate-180 text-teal-700"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p
                          className="pb-6 pl-10 pr-2 text-ink-500 leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: item.a }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
