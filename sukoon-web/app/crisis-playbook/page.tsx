import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Users, Hospital, Clock, ShieldAlert, FileCheck } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Crisis playbook — How we respond when minutes matter",
  description:
    "Our three-tier escalation, the silent check-in cadence, and the documentation that protects every family. Read it in full — we want you to.",
};

const principles = [
  { icon: ShieldAlert, title: "Pick up. Stay on the line.", body: "CMs answer in under two rings. The first second is acknowledgement, not action." },
  { icon: Clock, title: "Triage, don&rsquo;t solve.", body: "First minute: conscious? bleeding? in pain? That is all we ask." },
  { icon: Users, title: "Move while talking.", body: "The CM begins moving towards the home. The City Manager is paged silently." },
  { icon: FileCheck, title: "Document, always.", body: "Every action is logged with timestamps. Every minute, accountable." },
];

const tiers = [
  {
    icon: Phone,
    tier: "Tier 1 · 0–30 min",
    role: "Care Manager",
    actions: [
      "Answers within 2 rings, 24×7",
      "Triages: consciousness, bleeding, pain",
      "Moves towards the home or hospital",
      "Stays on the call until on-site",
      "Pages City Manager silently",
    ],
  },
  {
    icon: Users,
    tier: "Tier 2 · 30–60 min",
    role: "City Manager",
    actions: [
      "Joins on-site or via video",
      "Authorised to make admission decisions",
      "Briefs hospital duty doctor",
      "Activates partner hospital network",
      "Updates family WhatsApp at 30, 45, 60 min",
    ],
  },
  {
    icon: Hospital,
    tier: "Tier 3 · 60+ min",
    role: "Hospital + Family",
    actions: [
      "Coordinated admission at partner hospital",
      "Family video-called into the room",
      "Specialist briefings within 90 minutes",
      "Documentation begins immediately",
      "Post-event debrief within 48 hours",
    ],
  },
];

export default function CrisisPlaybookPage() {
  return (
    <>
      <PageHero
        eyebrow="Crisis playbook"
        title={
          <>
            How we respond when{" "}
            <span className="italic text-saffron-500">minutes matter</span>
          </>
        }
        description="We&rsquo;re publishing this in full because we want every family — even those who don&rsquo;t use Sukoon — to know what good looks like in the first sixty minutes."
      >
        <a href="tel:+911800SUKOON" className="btn-primary btn-lg">
          <Phone className="h-4 w-4" />
          24×7 emergency line
        </a>
      </PageHero>

      {/* Principles */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Four principles"
            title={
              <>
                Calm comes from{" "}
                <span className="italic text-saffron-500">specifics</span>
              </>
            }
            description="The four ideas that govern the first sixty seconds, every time."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={(i % 4) * 0.05}>
                  <div className="card h-full p-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-cream-50">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <h3
                      className="mt-4 font-display text-lg text-teal-700"
                      dangerouslySetInnerHTML={{ __html: p.title }}
                    />
                    <p
                      className="mt-2 text-sm text-ink-500 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: p.body }}
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three tier */}
      <section className="section bg-paper">
        <div className="container">
          <SectionHeading
            eyebrow="Three tiers"
            title={
              <>
                A clear escalation —{" "}
                <span className="italic text-saffron-500">never alone, never lost</span>
              </>
            }
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {tiers.map((t, i) => {
              const Icon = t.icon;
              return (
                <Reveal key={t.tier} delay={i * 0.08}>
                  <div className="card relative h-full p-7">
                    <p className="text-xs uppercase tracking-[0.22em] text-saffron-500">
                      {t.tier}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <h3 className="font-display text-2xl text-teal-700">{t.role}</h3>
                    </div>
                    <ul className="mt-5 space-y-2.5 text-sm text-ink-600">
                      {t.actions.map((a) => (
                        <li key={a} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-saffron-400" />
                          <span dangerouslySetInnerHTML={{ __html: a }} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Silent check-in */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="rounded-3xl border border-saffron-400/30 bg-saffron-50/60 p-10 md:p-14">
              <p className="eyebrow">The silent check-in</p>
              <h2 className="mt-4 font-display text-display-md text-teal-700">
                Sometimes the best emergency response{" "}
                <span className="italic text-saffron-500">is preventing the emergency</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-500">
                Every two days, on a randomised window, your CM sends a single
                voice note to the family WhatsApp group — &ldquo;Aunty ji just
                had her tea, all good.&rdquo;
              </p>
              <p className="mt-3 text-lg leading-relaxed text-ink-500">
                When two consecutive silent check-ins are missed, the City
                Manager is paged automatically. We learnt this after a fall in
                Lucknow that should never have happened. Now it doesn&rsquo;t.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container py-16 text-center">
        <Link href="/get-started" className="btn-primary btn-lg">
          Find a Care Manager
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
