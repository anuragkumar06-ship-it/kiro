"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone, ShieldCheck, Star } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background warmth */}
      <div className="absolute inset-0 -z-10 gradient-warm" />
      <div className="absolute inset-0 -z-10 opacity-[0.06] bg-grain mix-blend-multiply" />

      {/* Subtle decorative arches (a nod to traditional architecture) */}
      <svg
        aria-hidden
        className="absolute -top-20 left-1/2 -z-10 h-[640px] w-[820px] -translate-x-1/2 opacity-[0.07]"
        viewBox="0 0 820 640"
        fill="none"
      >
        <path
          d="M60 600V300a350 350 0 0 1 700 0v300"
          stroke="#0E5C4E"
          strokeWidth="1.5"
        />
        <path
          d="M160 600V340a250 250 0 0 1 500 0v260"
          stroke="#0E5C4E"
          strokeWidth="1.5"
        />
        <path
          d="M260 600V380a150 150 0 0 1 300 0v220"
          stroke="#0E5C4E"
          strokeWidth="1.5"
        />
      </svg>

      <div className="container pt-12 pb-24 md:pt-20 md:pb-32">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="chip"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-600" />
              </span>
              Now caring for 200+ families across Patna, Lucknow & Varanasi
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
              className="mt-6 font-display text-display-xl text-balance text-teal-700"
            >
              Care for your parents,{" "}
              <span className="relative inline-block">
                <span className="relative z-10 italic text-saffron-500">
                  even when you&rsquo;re far away.
                </span>
                <svg
                  aria-hidden
                  className="absolute -bottom-2 left-0 right-0 z-0 w-full"
                  viewBox="0 0 380 14"
                  fill="none"
                >
                  <path
                    d="M2 9 C 90 1, 200 1, 378 8"
                    stroke="#D58F1E"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
              className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-500 text-pretty"
            >
              Sukoon places a trained, dedicated{" "}
              <span className="font-medium text-ink-700">Care Manager</span>{" "}
              in your parents&rsquo; city — a real human who visits weekly,
              coordinates doctors, handles emergencies in under sixty minutes,
              and sends you a report every Saturday. So you can stop worrying,
              and start being a child again.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link href="/get-started" className="btn-primary btn-lg">
                Find a Care Manager
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="tel:+911800SUKOON" className="btn-secondary btn-lg">
                <Phone className="h-4 w-4" />
                Talk to us · 1800-SUKOON
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-500"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                Police-verified Care Managers
              </span>
              <span className="inline-flex items-center gap-2">
                <Star className="h-4 w-4 fill-saffron-400 text-saffron-400" />
                4.9 / 5 from 180+ families
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-600" />
                Cancel any time, no lock-in
              </span>
            </motion.div>
          </div>

          {/* Visual card stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <HeroCardStack />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HeroCardStack() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
      {/* Background card — Saturday report */}
      <motion.div
        initial={{ rotate: -4, y: 10 }}
        animate={{ rotate: -4, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.3 }}
        className="absolute inset-0 origin-bottom-left -translate-x-2 rotate-[-4deg]"
      >
        <div className="card h-full p-6">
          <div className="flex items-center justify-between text-xs text-ink-400">
            <span className="uppercase tracking-widest">Saturday report</span>
            <span>16 May, 2026</span>
          </div>
          <h3 className="mt-3 font-display text-2xl text-teal-700">
            Mausi had a good week.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">
            BP stable at 128/82. Walked twice in Eco Park with the new
            slip-on shoes you sent. Dr. Sinha&rsquo;s follow-up went well —
            no change in cholesterol meds.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-square rounded-lg bg-gradient-to-br from-cream-200 to-cream-300"
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Foreground — CM intro card */}
      <motion.div
        initial={{ rotate: 4, y: 30, opacity: 0 }}
        animate={{ rotate: 3, y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 110, damping: 14, delay: 0.45 }}
        className="absolute inset-0 origin-bottom-right translate-x-4 translate-y-6 rotate-[3deg]"
      >
        <div className="card h-full overflow-hidden">
          <div className="relative h-44 overflow-hidden bg-gradient-deep">
            <LogoMark
              accent="#D58F1E"
              primary="#FAF6EE"
              className="absolute -right-6 -top-4 h-44 w-44 opacity-20"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-5 text-cream-50">
              <p className="text-xs uppercase tracking-[0.2em] text-saffron-200">
                Your Care Manager
              </p>
              <h3 className="mt-1 font-display text-2xl">Priya Sinha</h3>
              <p className="text-xs text-cream-200/80">Patna · 6 years experience</p>
            </div>
          </div>
          <div className="p-5">
            <p className="text-sm text-ink-500">
              &ldquo;I grew up in Boring Road. I know the doctors here, the
              pharmacies here, and which gali floods in the monsoon. Aunty
              ji is in good hands.&rdquo;
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="chip">Verified · Police checked</span>
              <span className="text-xs text-ink-400">Visit no. 14</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating ping */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute -right-4 -top-4 rounded-2xl border border-teal-600/15 bg-cream-50 px-3 py-2 shadow-card"
      >
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500/60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-600" />
          </span>
          <span className="text-xs font-medium text-ink-700">
            Priya is at your home now
          </span>
        </div>
      </motion.div>
    </div>
  );
}
