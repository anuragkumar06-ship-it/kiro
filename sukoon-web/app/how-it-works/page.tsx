import type { Metadata } from "next";
import Link from "next/link";
import {
  ClipboardCheck,
  UserCheck,
  Home,
  MessageSquareHeart,
  Phone,
  Clock,
  Hospital,
  Users,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "How it works — From signup to your first visit",
  description:
    "Five steps, eight days. Tell us about your parents, meet your Care Manager, see the first visit happen, settle into a weekly cadence. Cancel any time.",
};

const journey = [
  {
    icon: ClipboardCheck,
    title: "Tell us about your parents",
    duration: "Day 0 · 5 minutes",
    body:
      "A short form. Their city, what they need most, what worries you. We&rsquo;ll know before you pay anything whether Sukoon is the right fit. If it&rsquo;s not, we&rsquo;ll tell you and recommend an alternative.",
    bullet: "No payment required to start.",
  },
  {
    icon: Phone,
    title: "Discovery call with our Head of Care",
    duration: "Day 1–2 · 30 minutes",
    body:
      "Ritu (our co-founder) or one of our city managers calls you. We dig into your parents&rsquo; medical history, daily rhythm, and the small things that matter. Your siblings can join.",
    bullet: "Still no payment, no contract.",
  },
  {
    icon: UserCheck,
    title: "Meet your Care Manager",
    duration: "Day 3–5 · 45-min video call",
    body:
      "We hand-match a CM from your parents&rsquo; neighbourhood. You and your siblings interview them on a video call before they ever ring the bell. If the chemistry isn&rsquo;t right, we re-match. No questions, no fee.",
    bullet: "Choose your CM. Then pay your first month.",
  },
  {
    icon: Home,
    title: "First home visit",
    duration: "Day 6–8 · 2 hours",
    body:
      "Tea, conversation, a home walk-through, a baseline health note. We don&rsquo;t bring forms or take vitals on the first visit. Trust before tasks.",
    bullet: "Photos sent to you the same evening.",
  },
  {
    icon: MessageSquareHeart,
    title: "Weekly cadence, lifelong relationship",
    duration: "Ongoing",
    body:
      "Visits every week. A report every Saturday. WhatsApp open between. Festive visits, birthdays, the small things — built into the rhythm. The CM stays the same as long as your parents need us.",
    bullet: "Cancel any time. Most don&rsquo;t.",
  },
];

const escalation = [
  {
    icon: Phone,
    tier: "Tier 1",
    title: "Care Manager",
    time: "0–30 min",
    body:
      "Your CM is the first responder. They&rsquo;re on-ground in under 30 minutes for anything urgent — a fall, a fever, a medicine confusion.",
  },
  {
    icon: Users,
    tier: "Tier 2",
    title: "City Manager",
    time: "30–60 min",
    body:
      "If the situation needs senior judgement, the City Manager joins — at the home or hospital. They have the authority to make decisions, sign admissions and brief specialists.",
  },
  {
    icon: Hospital,
    tier: "Tier 3",
    title: "Hospital + family",
    time: "60+ min",
    body:
      "Coordinated admission with our partner hospitals. You&rsquo;re briefed within 60 minutes of the incident. We video-call you into the room. Documentation begins immediately.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How Sukoon works"
        title={
          <>
            From a worried call to a weekly rhythm —{" "}
            <span className="italic text-saffron-500">in eight days</span>
          </>
        }
        description="We don&rsquo;t rush onboarding. Trust takes time. But we&rsquo;ve refined the path enough that most families feel calm by the second week."
      >
        <Link href="/get-started" className="btn-primary btn-lg">
          Start the form (5 min)
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      {/* Journey */}
      <section className="section">
        <div className="container">
          <div className="space-y-10 md:space-y-14">
            {journey.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title}>
                  <div className="grid gap-6 md:grid-cols-12 md:gap-10">
                    <div className="md:col-span-3">
                      <div className="flex items-center gap-4">
                        <span className="number-tag">{i + 1}</span>
                        <span className="text-xs uppercase tracking-[0.22em] text-saffron-500">
                          {step.duration}
                        </span>
                      </div>
                    </div>
                    <div className="md:col-span-9 border-l-2 border-saffron-400/40 pl-6 md:pl-10">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                          <Icon className="h-5 w-5" strokeWidth={1.7} />
                        </span>
                        <h3 className="font-display text-2xl text-teal-700">{step.title}</h3>
                      </div>
                      <p
                        className="mt-3 text-lg leading-relaxed text-ink-500"
                        dangerouslySetInnerHTML={{ __html: step.body }}
                      />
                      <p
                        className="mt-3 text-sm font-medium text-teal-700"
                        dangerouslySetInnerHTML={{ __html: `→ ${step.bullet}` }}
                      />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Crisis playbook preview */}
      <section className="section bg-paper">
        <div className="container">
          <SectionHeading
            eyebrow="When minutes matter"
            title={
              <>
                Our crisis playbook —{" "}
                <span className="italic text-saffron-500">written before subscriber one</span>
              </>
            }
            description="A defined three-tier escalation. Documented at every step. Built so a single failure cannot become a public catastrophe."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {escalation.map((e, i) => {
              const Icon = e.icon;
              return (
                <Reveal key={e.tier} delay={i * 0.08}>
                  <div className="card relative h-full p-7">
                    <p className="text-xs uppercase tracking-[0.22em] text-saffron-500">
                      {e.tier}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-700 text-cream-50">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <h3 className="font-display text-2xl text-teal-700">{e.title}</h3>
                    </div>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-teal-700">
                      <Clock className="h-4 w-4" /> {e.time}
                    </p>
                    <p className="mt-3 text-ink-500 leading-relaxed">{e.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link href="/crisis-playbook" className="link">
              Read the full crisis playbook →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
