"use client";

import { motion } from "framer-motion";
import { ShieldCheck, GraduationCap, BadgeCheck, Heart } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "Police verified", body: "Every CM cleared & checked" },
  { icon: GraduationCap, title: "2-week academy", body: "Trained at our Patna centre" },
  { icon: BadgeCheck, title: "Re-certified", body: "Refreshed every six months" },
  { icon: Heart, title: "Same face, always", body: "Up to 12 families per CM" },
];

export function TrustBand() {
  return (
    <section className="border-y border-ink-100/60 bg-cream-50">
      <div className="container py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <div className="font-medium text-ink-700">{it.title}</div>
                  <div className="text-sm text-ink-400">{it.body}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
