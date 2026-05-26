"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, UserCheck, Home, MessageSquareHeart } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Tell us about your parents",
    body: "Five minutes, one form. Their city, what they need, what worries you most. We&rsquo;ll know if Sukoon is right before you pay anything.",
  },
  {
    icon: UserCheck,
    title: "Meet your Care Manager",
    body: "We hand-match a CM from your parents&rsquo; neighbourhood. You and your siblings interview them on a video call before they ever ring the bell.",
  },
  {
    icon: Home,
    title: "First visit in 7 days",
    body: "Tea, conversation, a home walk-through, a baseline health note. We never rush this. Trust is built slowly, on purpose.",
  },
  {
    icon: MessageSquareHeart,
    title: "Weekly cadence, lifelong relationship",
    body: "Visits every week. A report every Saturday. WhatsApp open between. Festive visits, birthdays, the small things — built in.",
  },
];

export function HowItWorks() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="How Sukoon works"
          title={
            <>
              Four steps. The first three take less than a week —{" "}
              <span className="italic text-saffron-500">the fourth lasts years.</span>
            </>
          }
          description="Onboarding is unhurried because the relationship is. We&rsquo;d rather take ten extra days than match the wrong CM."
        />

        <div className="mt-16 relative">
          {/* Path line */}
          <svg
            aria-hidden
            className="absolute left-0 top-12 hidden w-full md:block"
            height="2"
            viewBox="0 0 1000 2"
            preserveAspectRatio="none"
          >
            <motion.line
              x1="0"
              x2="1000"
              y1="1"
              y2="1"
              stroke="#D58F1E"
              strokeWidth="2"
              strokeDasharray="4 8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          </svg>

          <div className="grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
                  className="relative"
                >
                  <div className="relative z-10 inline-flex h-24 w-24 items-center justify-center rounded-full border border-teal-600/20 bg-cream-50 shadow-soft">
                    <Icon className="h-9 w-9 text-teal-600" strokeWidth={1.5} />
                    <span className="absolute -right-1 -top-1 number-tag h-8 w-8 text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl text-teal-700">
                    {s.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-500">{s.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
