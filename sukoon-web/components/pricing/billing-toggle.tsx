"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { plans } from "@/lib/content";
import { formatINR, cn } from "@/lib/utils";

type Cycle = "monthly" | "annual";

export function PlansWithToggle() {
  const [cycle, setCycle] = useState<Cycle>("monthly");

  return (
    <>
      {/* Toggle */}
      <div className="mt-2 flex justify-center">
        <div className="inline-flex rounded-full border border-ink-100 bg-cream-50 p-1 shadow-soft">
          {(["monthly", "annual"] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCycle(c)}
              className={cn(
                "relative rounded-full px-5 py-2 text-sm font-medium transition",
                cycle === c
                  ? "bg-teal-700 text-cream-50 shadow-soft"
                  : "text-ink-500 hover:text-teal-700",
              )}
            >
              {c === "monthly" ? "Monthly" : "Annual"}
              {c === "annual" && (
                <span className="ml-2 inline-block rounded-full bg-saffron-400/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-saffron-500">
                  Save 10%
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map((plan, i) => {
          const monthly = plan.priceINR;
          const display = cycle === "annual" ? Math.round(monthly * 0.9) : monthly;
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={cn(
                "relative flex flex-col rounded-3xl border p-8 transition",
                plan.recommended
                  ? "border-teal-700 bg-teal-700 text-cream-50 shadow-card md:-translate-y-3 md:scale-[1.02]"
                  : "border-ink-100 bg-cream-50 hover:border-teal-600/30 hover:shadow-soft",
              )}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-saffron-400 px-3.5 py-1 text-xs font-medium text-ink-700 shadow-soft">
                  <Star className="h-3 w-3 fill-current" />
                  Most chosen
                </span>
              )}
              <h3
                className={cn(
                  "font-display text-2xl",
                  plan.recommended ? "text-cream-50" : "text-teal-700",
                )}
              >
                {plan.name}
              </h3>
              <p
                className={cn(
                  "mt-1 text-sm",
                  plan.recommended ? "text-cream-200/80" : "text-ink-400",
                )}
              >
                {plan.tagline}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span
                  className={cn(
                    "font-display text-5xl",
                    plan.recommended ? "text-cream-50" : "text-teal-700",
                  )}
                >
                  {formatINR(display)}
                </span>
                <span
                  className={cn(
                    "text-sm",
                    plan.recommended ? "text-cream-200/70" : "text-ink-400",
                  )}
                >
                  /month
                </span>
              </div>
              {cycle === "annual" && (
                <p
                  className={cn(
                    "mt-1 text-xs",
                    plan.recommended ? "text-saffron-300" : "text-saffron-500",
                  )}
                >
                  Billed annually · {formatINR(display * 12)} / yr
                </p>
              )}
              {plan.priceUSD && (
                <p
                  className={cn(
                    "mt-1 text-xs",
                    plan.recommended ? "text-cream-200/70" : "text-ink-400",
                  )}
                >
                  or ${plan.priceUSD} / month for NRIs
                </p>
              )}

              <ul className="mt-6 space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 flex-none",
                        plan.recommended ? "text-saffron-300" : "text-teal-600",
                      )}
                    />
                    <span
                      className={cn(
                        "leading-relaxed",
                        plan.recommended ? "text-cream-100/90" : "text-ink-500",
                      )}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex-1" />

              <Link
                href={plan.cta.href}
                className={cn(
                  "btn mt-8 justify-center",
                  plan.recommended
                    ? "bg-saffron-400 text-ink-700 hover:bg-saffron-300"
                    : "bg-teal-600 text-cream-50 hover:bg-teal-700",
                )}
              >
                {plan.cta.label}
              </Link>
              <p
                className={cn(
                  "mt-4 text-center text-xs",
                  plan.recommended ? "text-cream-200/70" : "text-ink-400",
                )}
              >
                {plan.buyer}
              </p>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}
