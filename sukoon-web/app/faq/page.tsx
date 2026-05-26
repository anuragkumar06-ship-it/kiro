"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { faqs } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<Set<string>>(new Set([`${faqs[0].category}-0`]));

  const filtered = faqs
    .map((c) => ({
      ...c,
      items: c.items.filter(
        (i) =>
          i.q.toLowerCase().includes(query.toLowerCase()) ||
          i.a.toLowerCase().includes(query.toLowerCase()),
      ),
    }))
    .filter((c) => c.items.length > 0);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Frequently asked"
        title={
          <>
            Honest answers,{" "}
            <span className="italic text-saffron-500">no fine print</span>
          </>
        }
        description="If you can&rsquo;t find an answer here, write to us — a real human replies within a working day."
      >
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
          <input
            type="search"
            placeholder="Search the FAQ…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full border border-ink-100 bg-cream-50 py-3 pl-11 pr-4 text-sm text-ink-700 shadow-soft placeholder:text-ink-300 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/10"
          />
        </div>
      </PageHero>

      <section className="container py-16 space-y-16">
        {filtered.length === 0 && (
          <div className="mx-auto max-w-md text-center">
            <p className="font-display text-xl text-teal-700">
              No matches for &ldquo;{query}&rdquo;.
            </p>
            <p className="mt-2 text-ink-500">
              Try a different search, or{" "}
              <Link href="/contact" className="link">
                write to us directly
              </Link>
              .
            </p>
          </div>
        )}

        {filtered.map((cat) => (
          <div key={cat.category}>
            <h2 className="font-display text-display-md text-teal-700 mb-2">
              {cat.category}
            </h2>
            <div className="divider-ornament my-6 max-w-xs" />
            <div className="divide-y divide-ink-100">
              {cat.items.map((item, i) => {
                const id = `${cat.category}-${i}`;
                const isOpen = openIds.has(id);
                return (
                  <div key={item.q} className="py-2">
                    <button
                      onClick={() => toggle(id)}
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
                          isOpen && "rotate-180 text-teal-700",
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
        ))}

        <div className="mt-16 mx-auto max-w-2xl rounded-3xl border border-saffron-400/30 bg-saffron-50/60 p-10 text-center">
          <h3 className="font-display text-2xl text-teal-700">Still have a question?</h3>
          <p className="mt-2 text-ink-500">
            Our team replies to every email within one working day.
          </p>
          <Link href="/contact" className="btn-primary mt-6">
            Write to us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
