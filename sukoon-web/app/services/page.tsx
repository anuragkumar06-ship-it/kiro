import type { Metadata } from "next";
import Link from "next/link";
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
  Check,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — What your Care Manager actually does",
  description:
    "Every Sukoon plan covers eight care pillars: home visits, doctor coordination, medicine management, emergency response, weekly reports, festive visits, neighbour networks, and a family WhatsApp.",
};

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

const detailedServices = [
  {
    icon: "Home",
    title: "Weekly home visits",
    short: "A familiar face, every week.",
    body:
      "Up to four visits a month from the same Care Manager. Each visit is two hours — long enough for tea, conversation, a check on the home, the medicines and how Mausi&rsquo;s health really is.",
    deliverables: [
      "Two-hour visits, scheduled with your parents&rsquo; rhythm",
      "Vitals: BP, sugar (if applicable), weight, mood",
      "Photographed pill organiser & fridge audit",
      "Three to five photos in the next-day report",
    ],
  },
  {
    icon: "Stethoscope",
    title: "Doctor appointments & accompaniment",
    short: "We sit through the consultation.",
    body:
      "Booking, taxi to the clinic, sitting through the consultation, decoding the prescription, scheduling follow-ups. We translate doctor-speak into plain English on a call after.",
    deliverables: [
      "Booking with your parents&rsquo; preferred doctor",
      "CM accompaniment door-to-door",
      "Post-consult call with you within 2 hours",
      "Specialist coordination (cardio, neuro, ortho)",
    ],
  },
  {
    icon: "Pill",
    title: "Medicine management & pharmacy ops",
    short: "Refills before they run out.",
    body:
      "We map the prescriptions, set refill dates, audit the pillbox monthly, and coordinate with local pharmacies for delivery. You see costs and inventory in your dashboard.",
    deliverables: [
      "Monthly medication audit with photos",
      "Auto-refill 7 days before stock-out",
      "Partner pharmacies across all Sukoon cities",
      "Dosage compliance check on every visit",
    ],
  },
  {
    icon: "Siren",
    title: "Emergency response — on-ground in 60 minutes",
    short: "Three tiers, never alone.",
    body:
      "Our crisis playbook escalates from CM (0 min) to City Manager (30 min) to Hospital + family (60 min). Documented at every step. We are the calmest voice on a chaotic day.",
    deliverables: [
      "24×7 emergency line for you and parents",
      "Hospital admission & deposit coordination",
      "Real-time updates on family WhatsApp",
      "Post-crisis recovery plan within 48 hours",
    ],
  },
  {
    icon: "FileText",
    title: "Weekly Saturday report",
    short: "So Sunday calls are richer, not anxious.",
    body:
      "Every Saturday, a structured report lands in your inbox: vitals trend, what was discussed, what is pending, what made them smile, what to bring next time you visit.",
    deliverables: [
      "Vitals trend with charts",
      "5–8 photos from the week&rsquo;s visits",
      "Mood & sleep quality notes",
      "&lsquo;What to ask Papa&rsquo; conversation prompts",
    ],
  },
  {
    icon: "Gift",
    title: "Festive & birthday visits",
    short: "Diwali sweets. Holi tilak. Birthday cake.",
    body:
      "Built into the plan. We mark every important day in your parents&rsquo; calendar — religious, family, personal — and show up with intention.",
    deliverables: [
      "Diwali, Holi, Eid, Christmas, regional festivals",
      "Birthdays & anniversaries (parents and grandparents)",
      "Photo album of every celebration",
      "Optional: video call you in for blessings",
    ],
  },
  {
    icon: "Users",
    title: "Neighbour & community network",
    short: "A village, even in the city.",
    body:
      "We map and meet the neighbours, the security guard, the kirana store, the chaiwala. We build trust where your parents already are. You&rsquo;ll get a directory of names and numbers in month one.",
    deliverables: [
      "Neighbour directory with photos",
      "Security guard liaison and emergency briefing",
      "Local pharmacy & doctor relationships",
      "Quarterly &lsquo;mohalla&rsquo; check-in",
    ],
  },
  {
    icon: "Phone",
    title: "Family WhatsApp & dashboard",
    short: "You, your siblings, the CM. Parents not on it.",
    body:
      "A dedicated WhatsApp group with your CM, plus a private dashboard for documents, prescriptions and care notes. Everything you need, in one place — for whoever in the family is on duty that week.",
    deliverables: [
      "Same-day responses on WhatsApp",
      "Sibling-friendly billing splits",
      "Document vault (Aadhaar, prescriptions, reports)",
      "Care history searchable forever",
    ],
  },
];

const exclusions = [
  "Cost of medicines (we audit, you pay actuals via partner pharmacies)",
  "Doctor consultation fees & hospital bills (paid directly to providers)",
  "Round-the-clock physical attendant (we coordinate, not staff 24×7)",
  "Clinical procedures (we&rsquo;re care coordinators, not nurses or therapists)",
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Eight pillars of care.
            <br />
            <span className="italic text-saffron-500">One trusted person.</span>
          </>
        }
        description="Sukoon is not a marketplace. It&rsquo;s a single relationship — one Care Manager covering eight pillars of your parents&rsquo; well-being, every week."
      >
        <Link href="/get-started" className="btn-primary btn-lg">
          Find a Care Manager
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/pricing" className="btn-secondary btn-lg">
          See what&rsquo;s included by plan
        </Link>
      </PageHero>

      {/* Quick grid */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="At a glance"
            title={
              <>
                Everything in one weekly visit —{" "}
                <span className="italic text-saffron-500">no add-ons, no surprises</span>
              </>
            }
            description="Tap any pillar below to read the detailed cadence."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => {
              const Icon = ICONS[s.icon] ?? Home;
              return (
                <Reveal key={s.title} delay={(i % 4) * 0.05}>
                  <a
                    href={`#${s.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                    className="group block h-full rounded-2xl border border-ink-100/70 bg-cream-50 p-6 transition hover:border-teal-600/30 hover:shadow-card"
                  >
                    <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-cream-50">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-display text-lg text-teal-700">{s.title}</h3>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed sections */}
      <section className="bg-paper">
        <div className="container py-20 md:py-24 space-y-20 md:space-y-24">
          {detailedServices.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Home;
            const reverse = i % 2 === 1;
            return (
              <Reveal key={s.title}>
                <div
                  id={s.title.toLowerCase().replace(/[^a-z]+/g, "-")}
                  className={`grid items-center gap-12 lg:grid-cols-12 ${reverse ? "lg:[&>div:first-child]:order-2" : ""}`}
                >
                  <div className="lg:col-span-7">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h2 className="mt-5 font-display text-display-md text-teal-700">
                      {s.title}
                    </h2>
                    <p className="mt-2 font-display text-xl italic text-saffron-500">
                      {s.short}
                    </p>
                    <p
                      className="mt-4 text-lg leading-relaxed text-ink-500"
                      dangerouslySetInnerHTML={{ __html: s.body }}
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <div className="card p-7">
                      <p className="text-xs uppercase tracking-[0.22em] text-saffron-500">
                        What you get
                      </p>
                      <ul className="mt-5 space-y-3">
                        {s.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2.5 text-ink-600">
                            <Check className="mt-0.5 h-4 w-4 flex-none text-teal-600" />
                            <span
                              className="text-sm leading-relaxed"
                              dangerouslySetInnerHTML={{ __html: d }}
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* What we don't do */}
      <section className="section">
        <div className="container">
          <div className="mx-auto max-w-3xl rounded-3xl border border-ink-100 bg-cream-50 p-10">
            <p className="eyebrow">Honest limits</p>
            <h2 className="mt-3 font-display text-display-md text-teal-700">
              What Sukoon{" "}
              <span className="italic text-saffron-500">isn&rsquo;t</span>
            </h2>
            <p className="mt-4 text-ink-500 leading-relaxed">
              We say no to things that would make us worse at the things we do well. Here&rsquo;s what we won&rsquo;t pretend to be.
            </p>
            <ul className="mt-6 space-y-3 text-ink-600">
              {exclusions.map((e) => (
                <li key={e} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-saffron-400" />
                  <span
                    className="text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: e }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
