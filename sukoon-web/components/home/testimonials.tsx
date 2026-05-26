"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const testimonials = [
  {
    quote:
      "I haven&rsquo;t changed Mom&rsquo;s pillbox in eight months. Priya did. She also took her to Dr. Sinha when her BP spiked, and called me from the clinic. That call alone is worth every rupee.",
    name: "Ashok S.",
    role: "Software engineer, Bengaluru → Patna",
    initials: "AS",
    color: "bg-teal-100 text-teal-700",
  },
  {
    quote:
      "We live in New Jersey. My father had a fall on a Tuesday at 11 pm IST. By the time we woke up, he was already at Apollo, admitted, with a CM by his side. They had video-called us into the room. I cried.",
    name: "Vikram & Riya M.",
    role: "NRI couple, New Jersey → Varanasi",
    initials: "VR",
    color: "bg-saffron-100 text-saffron-500",
  },
  {
    quote:
      "The Saturday report is the highlight of my week. Photos of Mausi at the temple, what she ate, what made her laugh. It&rsquo;s small. It changes everything.",
    name: "Meera K.",
    role: "Product manager, Hyderabad → Lucknow",
    initials: "MK",
    color: "bg-cream-300 text-teal-700",
  },
  {
    quote:
      "I was sceptical about handing over a person, not just a service. Six months in, our CM is family. She came for Karwa Chauth. My mother insists on calling her beti.",
    name: "Sandeep & Anita G.",
    role: "Doctor couple, Delhi → Kanpur",
    initials: "SA",
    color: "bg-teal-100 text-teal-700",
  },
];

export function Testimonials() {
  return (
    <section className="section gradient-warm relative overflow-hidden">
      <div className="container">
        <SectionHeading
          eyebrow="What families say"
          align="center"
          title={
            <>
              Trusted by 200+ families.{" "}
              <span className="italic text-saffron-500">Loved by their parents.</span>
            </>
          }
          description="A 4.9/5 rating, but the metric we actually watch is renewals. Every family we have onboarded is still with us."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="card relative p-8"
            >
              <div className="flex items-center gap-1 text-saffron-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote
                className="mt-5 font-display text-xl leading-relaxed text-teal-700 italic"
                dangerouslySetInnerHTML={{ __html: `&ldquo;${t.quote}&rdquo;` }}
              />
              <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-100/70 pt-5">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full font-display text-sm ${t.color}`}
                >
                  {t.initials}
                </span>
                <div>
                  <div className="font-medium text-ink-700">{t.name}</div>
                  <div className="text-xs text-ink-400">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid gap-6 rounded-3xl border border-ink-100/60 bg-cream-50/80 backdrop-blur p-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { stat: "200+", label: "Families served" },
            { stat: "<60 min", label: "Emergency response" },
            { stat: "98%", label: "Annual retention" },
            { stat: "4.9/5", label: "Average family rating" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl text-teal-700">{s.stat}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-ink-400">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
