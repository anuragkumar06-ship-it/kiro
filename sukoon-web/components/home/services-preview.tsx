"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Home,
  Stethoscope,
  Pill,
  Siren,
  FileText,
  Gift,
  Users,
  Phone,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/content";

const ICONS: Record<string, LucideIcon> = {
  Home,
  Stethoscope,
  Pill,
  Siren,
  FileText,
  Gift,
  Users,
  Phone,
};

export function ServicesPreview() {
  return (
    <section className="section bg-paper relative">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What your CM does"
            title={
              <>
                Eight things, done with{" "}
                <span className="italic text-saffron-500">consistency &amp; care</span>
              </>
            }
            description="Not a checklist. A relationship. Each of these is built into the monthly cadence — never an upsell, never a surprise."
          />
          <Link
            href="/services"
            className="btn-ghost shrink-0 group"
          >
            See all services
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Home;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.06, ease: "easeOut" }}
                className="group relative rounded-2xl border border-ink-100/70 bg-cream-50 p-6 transition hover:border-teal-600/30 hover:shadow-card"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-cream-50">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg text-teal-700">{s.title}</h3>
                <p
                  className="mt-2 text-sm leading-relaxed text-ink-500"
                  dangerouslySetInnerHTML={{ __html: s.body }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
