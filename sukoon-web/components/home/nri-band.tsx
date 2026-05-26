"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Globe2, Clock, Plane, HeartHandshake } from "lucide-react";

const features = [
  { icon: Globe2, label: "Pay in USD, GBP, AUD or CAD" },
  { icon: Clock, label: "Time-zone-friendly weekly calls" },
  { icon: Plane, label: "Travel coordination on your visits" },
  { icon: HeartHandshake, label: "Senior CM with 5+ years experience" },
];

export function NriBand() {
  return (
    <section className="relative py-24 md:py-28 overflow-hidden">
      <div className="absolute inset-0 -z-10 gradient-deep" />
      <div className="absolute inset-0 -z-10 opacity-[0.18] bg-grain mix-blend-overlay" />

      {/* Decorative arch */}
      <svg
        aria-hidden
        className="absolute -bottom-40 left-1/2 -z-10 h-[700px] w-[1100px] -translate-x-1/2 opacity-10"
        viewBox="0 0 1100 700"
        fill="none"
      >
        <path d="M50 700V340a500 500 0 0 1 1000 0v360" stroke="#FAF6EE" strokeWidth="1" />
        <path d="M200 700V400a350 350 0 0 1 700 0v300" stroke="#FAF6EE" strokeWidth="1" />
      </svg>

      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-saffron-300">For the diaspora</p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mt-4 font-display text-display-lg text-cream-50 text-balance"
            >
              When you&rsquo;re 12,000 km away,
              <br />
              <span className="italic text-saffron-300">
                we&rsquo;re ten minutes away.
              </span>
            </motion.h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream-200/80">
              Our NRI plan is built around the realities of distance — the
              awful 4 am phone call, the medical jargon you can&rsquo;t
              translate, the festivals you miss. We sit beside your parents
              for all of it.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.li
                    key={f.label}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="flex items-center gap-3 rounded-xl border border-cream-100/15 bg-teal-800/40 px-4 py-3 backdrop-blur"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-saffron-400/20 text-saffron-300">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="text-sm text-cream-100/90">{f.label}</span>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/nri"
                className="inline-flex items-center gap-2 rounded-full bg-saffron-400 px-7 py-3.5 font-medium text-ink-700 hover:bg-saffron-300 transition shadow-soft"
              >
                Read for NRIs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/get-started?plan=nri"
                className="inline-flex items-center gap-2 rounded-full border border-cream-100/20 px-7 py-3.5 text-cream-50 hover:bg-cream-50/5 transition"
              >
                Start in 5 minutes
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto aspect-square max-w-md rounded-3xl border border-cream-100/15 bg-teal-800/40 p-8 backdrop-blur">
              <div className="text-xs uppercase tracking-[0.22em] text-saffron-200">
                A Saturday morning, somewhere in the world
              </div>
              <div className="mt-4 space-y-4">
                {[
                  { time: "07:00 EDT", text: "Weekly report lands in your inbox" },
                  { time: "09:00 EDT", text: "Video call with the CM at Mausi&rsquo;s home" },
                  { time: "10:30 EDT", text: "Mausi waves goodbye on your screen" },
                  { time: "All week", text: "Quiet, because nothing is on fire" },
                ].map((item, i) => (
                  <motion.div
                    key={item.time}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                    className="flex items-start gap-4 rounded-xl bg-cream-50/5 p-4"
                  >
                    <span className="font-mono text-xs text-saffron-300 mt-0.5 w-20 shrink-0">
                      {item.time}
                    </span>
                    <span
                      className="text-cream-100/90 text-sm"
                      dangerouslySetInnerHTML={{ __html: item.text }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
