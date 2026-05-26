"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";

export function CtaBand() {
  return (
    <section className="container py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-3xl border border-saffron-400/30 bg-gradient-to-br from-saffron-50 to-cream-100 p-10 md:p-16 text-center"
      >
        <LogoMark
          accent="#D58F1E"
          primary="#0E5C4E"
          className="absolute -right-10 -bottom-10 h-72 w-72 opacity-[0.07]"
        />
        <div className="divider-ornament mb-6 mx-auto max-w-xs" />
        <h2 className="font-display text-display-lg text-teal-700 text-balance">
          Your parents won&rsquo;t ask.
          <br />
          <span className="italic text-saffron-500">You shouldn&rsquo;t wait until they do.</span>
        </h2>
        <p className="mt-5 mx-auto max-w-xl text-lg text-ink-500">
          Talk to a human at Sukoon. No script, no pressure. Just an honest
          conversation about what your family needs.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link href="/get-started" className="btn-primary btn-lg">
            Find a Care Manager
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a href="tel:+911800SUKOON" className="btn-secondary btn-lg">
            <Phone className="h-4 w-4" /> Talk to us
          </a>
        </div>
        <p className="mt-7 text-xs uppercase tracking-[0.22em] text-ink-400">
          No lock-in · Cancel any time · 30-day comfort guarantee
        </p>
      </motion.div>
    </section>
  );
}
