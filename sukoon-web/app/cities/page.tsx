"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, Users, Mail, Check } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { cities } from "@/lib/content";
import { cn } from "@/lib/utils";

const filters = ["All", "Live", "Launching", "Soon"] as const;
type Filter = (typeof filters)[number];

export default function CitiesPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [waitlist, setWaitlist] = useState({ email: "", city: "", submitted: false });

  const filtered = filter === "All" ? cities : cities.filter((c) => c.status === filter);

  return (
    <>
      <PageHero
        eyebrow="Cities"
        title={
          <>
            Care that&rsquo;s{" "}
            <span className="italic text-saffron-500">close to home —</span>{" "}
            literally.
          </>
        }
        description="We grow city by city, not state by state. Each new city begins with a city manager who&rsquo;s from there. Five cities by end of 2026, seven by 2028."
      />

      <section className="container -mt-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition",
                filter === f
                  ? "border-teal-700 bg-teal-700 text-cream-50"
                  : "border-ink-100 bg-cream-50 text-ink-500 hover:border-teal-600/40",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c, i) => (
            <motion.div
              key={c.name}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
              className="card group h-full overflow-hidden"
            >
              <div className="aspect-[16/9] gradient-deep relative">
                <div className="absolute inset-0 motif-border opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-devanagari text-cream-50/95 text-5xl">
                    {c.name === "Patna"
                      ? "पटना"
                      : c.name === "Lucknow"
                        ? "लखनऊ"
                        : c.name === "Varanasi"
                          ? "वाराणसी"
                          : c.name === "Bhopal"
                            ? "भोपाल"
                            : c.name === "Indore"
                              ? "इंदौर"
                              : c.name === "Kanpur"
                                ? "कानपुर"
                                : c.name === "Jaipur"
                                  ? "जयपुर"
                                  : c.name}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {c.state}
                  </span>
                  <StatusBadge status={c.status} />
                </div>
                <h3 className="mt-3 font-display text-2xl text-teal-700">{c.name}</h3>
                <p className="mt-1 text-sm text-ink-500 leading-relaxed">{c.blurb}</p>
                <div className="mt-5 flex items-center justify-between">
                  {c.status === "Live" ? (
                    <Link
                      href={`/get-started?city=${c.name.toLowerCase()}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-teal-700 group-hover:text-saffron-500 transition"
                    >
                      Start in {c.name} <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : c.status === "Launching" ? (
                    <Link
                      href={`/get-started?city=${c.name.toLowerCase()}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-saffron-500"
                    >
                      Be a founding family <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <a
                      href="#waitlist"
                      onClick={() => setWaitlist((w) => ({ ...w, city: c.name }))}
                      className="inline-flex items-center gap-1 text-sm font-medium text-ink-500 hover:text-teal-700"
                    >
                      Join waitlist <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                  {c.status === "Live" && (
                    <span className="inline-flex items-center gap-1 text-xs text-ink-400">
                      <Users className="h-3.5 w-3.5" />
                      {c.name === "Patna" ? "12 CMs" : c.name === "Lucknow" ? "8 CMs" : "5 CMs"}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Map placeholder + waitlist */}
      <section className="section bg-paper">
        <div className="container">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl border border-ink-100 bg-cream-50 p-8 relative overflow-hidden">
              <p className="eyebrow">Hindi belt focus</p>
              <h3 className="mt-3 font-display text-2xl text-teal-700">
                Why we&rsquo;re starting where we&rsquo;re starting
              </h3>
              <p className="mt-3 text-ink-500 leading-relaxed">
                Patna, Lucknow, Varanasi, Bhopal, Indore, Kanpur, Jaipur. Each
                of these cities sits at the intersection of two facts: a large
                ageing population that stayed behind, and a diaspora of
                children who left for Bengaluru, Hyderabad, the US.
              </p>
              <p className="mt-3 text-ink-500 leading-relaxed">
                We&rsquo;re refusing to grow into metros first. Anvayaa and
                Emoha already do that. We&rsquo;re here for the city your
                parents actually live in — the one with the gali, the kirana,
                the temple they walk to every Tuesday.
              </p>

              {/* Schematic map */}
              <svg
                viewBox="0 0 600 400"
                className="mt-8 w-full"
                aria-label="Sukoon city presence map"
              >
                <path
                  d="M120 80 L 460 80 L 510 120 L 510 290 L 460 350 L 130 350 L 90 300 L 90 120 Z"
                  fill="rgba(14,92,78,0.05)"
                  stroke="rgba(14,92,78,0.25)"
                  strokeDasharray="4 6"
                />
                {[
                  { x: 380, y: 170, label: "Patna", live: true },
                  { x: 280, y: 150, label: "Lucknow", live: true },
                  { x: 330, y: 200, label: "Varanasi", live: true },
                  { x: 240, y: 240, label: "Bhopal", launch: true },
                  { x: 200, y: 270, label: "Indore", launch: true },
                  { x: 260, y: 180, label: "Kanpur", soon: true },
                  { x: 160, y: 160, label: "Jaipur", soon: true },
                ].map((p) => {
                  const fill = p.live
                    ? "#0E5C4E"
                    : p.launch
                      ? "#D58F1E"
                      : "#9A9388";
                  return (
                    <g key={p.label}>
                      {p.live && (
                        <circle cx={p.x} cy={p.y} r="14" fill="#0E5C4E" opacity="0.18">
                          <animate attributeName="r" values="8;18;8" dur="2.5s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.3;0;0.3" dur="2.5s" repeatCount="indefinite" />
                        </circle>
                      )}
                      <circle cx={p.x} cy={p.y} r="6" fill={fill} />
                      <text x={p.x + 12} y={p.y + 4} fontSize="13" fill="#3D3934" fontFamily="Inter">
                        {p.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div id="waitlist" className="lg:col-span-5">
              <div className="card h-full p-8">
                <p className="eyebrow">Not yet in your parents&rsquo; city?</p>
                <h3 className="mt-3 font-display text-2xl text-teal-700">
                  Join the waitlist.
                </h3>
                <p className="mt-2 text-ink-500">
                  We open new cities based on family demand. Add your parents&rsquo; city below — we&rsquo;ll write to you the moment we&rsquo;re ready.
                </p>

                {waitlist.submitted ? (
                  <div className="mt-6 rounded-2xl bg-teal-50 p-6 text-center">
                    <Check className="mx-auto h-8 w-8 text-teal-700" />
                    <p className="mt-3 font-display text-lg text-teal-700">
                      You&rsquo;re on the list.
                    </p>
                    <p className="mt-1 text-sm text-ink-500">
                      We&rsquo;ll write to you the day we open in {waitlist.city || "your city"}.
                    </p>
                  </div>
                ) : (
                  <form
                    className="mt-6 space-y-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setWaitlist((w) => ({ ...w, submitted: true }));
                    }}
                  >
                    <div>
                      <label className="label" htmlFor="city">Parents&rsquo; city</label>
                      <input
                        id="city"
                        required
                        value={waitlist.city}
                        onChange={(e) => setWaitlist((w) => ({ ...w, city: e.target.value }))}
                        placeholder="e.g. Allahabad, Nagpur, Coimbatore"
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="label" htmlFor="email">Your email</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={waitlist.email}
                        onChange={(e) => setWaitlist((w) => ({ ...w, email: e.target.value }))}
                        placeholder="you@home.com"
                        className="input"
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full justify-center">
                      <Mail className="h-4 w-4" />
                      Tell me when you&rsquo;re here
                    </button>
                    <p className="text-xs text-ink-400">
                      We open new cities based on family demand. No spam.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function StatusBadge({ status }: { status: "Live" | "Launching" | "Soon" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
        status === "Live" && "bg-teal-100 text-teal-700",
        status === "Launching" && "bg-saffron-100 text-saffron-500",
        status === "Soon" && "bg-ink-100 text-ink-500",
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
