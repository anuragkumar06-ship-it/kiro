"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cities } from "@/lib/content";
import { cn } from "@/lib/utils";

export function CitiesPreview() {
  return (
    <section className="section bg-paper">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Where we are"
            title={
              <>
                Care that&rsquo;s{" "}
                <span className="italic text-saffron-500">close to home —</span>{" "}
                literally.
              </>
            }
            description="We grow city by city, not state by state. Each new city begins with a city manager who&rsquo;s from there. The CMs come next."
          />
          <Link href="/cities" className="btn-ghost group shrink-0">
            See all cities
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              className="card flex h-full flex-col p-5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {c.state}
                </span>
                <StatusPill status={c.status} />
              </div>
              <h3 className="mt-3 font-display text-xl text-teal-700">
                {c.name}
              </h3>
              <p className="mt-1 text-sm text-ink-500 leading-relaxed">
                {c.blurb}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatusPill({ status }: { status: "Live" | "Launching" | "Soon" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
        status === "Live" && "bg-teal-100 text-teal-700",
        status === "Launching" && "bg-saffron-100 text-saffron-500",
        status === "Soon" && "bg-ink-100 text-ink-500"
      )}
    >
      {status === "Live" && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500/70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-600" />
        </span>
      )}
      {status}
    </span>
  );
}
