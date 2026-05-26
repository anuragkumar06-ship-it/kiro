"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { plans } from "@/lib/content";
import { formatINR, cn } from "@/lib/utils";

export function PricingPreview() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Plans"
          align="center"
          title={
            <>
              Three plans. <span className="italic text-saffron-500">No lock-in.</span>{" "}
              No hidden costs.
            </>
          }
          description="Start with what feels right. Upgrade or downgrade at the end of any month. Annual pre-pay gets you 10% off."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((plan, i) => (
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
                  : "border-ink-100 bg-cream-50 hover:border-teal-600/30 hover:shadow-soft"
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
                  plan.recommended ? "text-cream-50" : "text-teal-700"
                )}
              >
                {plan.name}
              </h3>
              <p
                className={cn(
                  "mt-1 text-sm",
                  plan.recommended ? "text-cream-200/80" : "text-ink-400"
                )}
              >
                {plan.tagline}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className={cn("font-display text-5xl", plan.recommended ? "text-cream-50" : "text-teal-700")}>
                  {formatINR(plan.priceINR)}
                </span>
                <span className={cn("text-sm", plan.recommended ? "text-cream-200/70" : "text-ink-400")}>
                  {plan.priceLabel}
                </span>
              </div>
              {plan.priceUSD && (
                <p
                  className={cn(
                    "mt-1 text-xs",
                    plan.recommended ? "text-cream-200/70" : "text-ink-400"
                  )}
                >
                  or ${plan.priceUSD} / month for NRIs
                </p>
              )}

              <ul className="mt-6 space-y-3 text-sm">
                {plan.features.slice(0, 6).map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 flex-none",
                        plan.recommended ? "text-saffron-300" : "text-teal-600"
                      )}
                    />
                    <span
                      className={cn(
                        "leading-relaxed",
                        plan.recommended ? "text-cream-100/90" : "text-ink-500"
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
                    : "bg-teal-600 text-cream-50 hover:bg-teal-700"
                )}
              >
                {plan.cta.label}
              </Link>
              <p
                className={cn(
                  "mt-4 text-center text-xs",
                  plan.recommended ? "text-cream-200/70" : "text-ink-400"
                )}
              >
                {plan.buyer}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-ink-500">
          Compare every detail on our{" "}
          <Link href="/pricing" className="link">
            full pricing page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
