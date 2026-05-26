"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  Heart,
  Send,
  Check,
  Quote,
} from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const cms = [
  {
    name: "Priya Sinha",
    city: "Patna",
    years: 6,
    languages: "Hindi, Bhojpuri, English",
    quote:
      "I grew up in Boring Road. I know the doctors here, the pharmacies here, and which gali floods in the monsoon. Aunty ji is in good hands.",
    initials: "PS",
    speciality: "Cardiac & diabetes care coordination",
  },
  {
    name: "Rajeev Tiwari",
    city: "Lucknow",
    years: 4,
    languages: "Hindi, Awadhi, English",
    quote:
      "My grandfather had Alzheimer&rsquo;s. I learnt to listen the way he needed me to. That&rsquo;s the only training that really matters.",
    initials: "RT",
    speciality: "Memory & cognitive support",
  },
  {
    name: "Ananya Mishra",
    city: "Varanasi",
    years: 3,
    languages: "Hindi, English, basic Bangla",
    quote:
      "Every Monday I take Mausi to Sankat Mochan. Some weeks she&rsquo;s tired and just wants tea. We do that too. The visit isn&rsquo;t the form.",
    initials: "AM",
    speciality: "Mobility & physiotherapy liaison",
  },
  {
    name: "Mohammad Ahmed",
    city: "Patna",
    years: 5,
    languages: "Hindi, Urdu, English",
    quote:
      "I trained as a paramedic. Now I do the calmer half of that work — being there before there&rsquo;s a crisis, so there often isn&rsquo;t one.",
    initials: "MA",
    speciality: "Emergency response & post-op care",
  },
];

const ladder = [
  {
    role: "Care Manager",
    pay: "₹16,000 base + ₹2,000 performance",
    body: "Two-week academy at Patna. 12 families. Six-month re-certification.",
  },
  {
    role: "Senior Care Manager",
    pay: "₹22,000 base + bonuses",
    body: "After 18 months. Mentors new CMs, handles crisis escalations.",
  },
  {
    role: "City Manager",
    pay: "₹38,000 base + city P&L bonus",
    body: "Owns 5–8 CMs and a full city. Career-defining role at Sukoon.",
  },
  {
    role: "Regional Head",
    pay: "₹65,000+ base",
    body: "Owns three to four cities. Founding-team trajectory.",
  },
];

export default function CareManagersPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Care Managers"
        title={
          <>
            The most important hire we&rsquo;ll ever make —{" "}
            <span className="italic text-saffron-500">your CM</span>
          </>
        }
        description="Sukoon is only as good as its Care Managers. We hire 1 in 40 applicants, train them for two weeks, and re-certify them every six months. They are full-time Sukoon employees — never gig workers."
      >
        <Link href="/get-started" className="btn-primary btn-lg">
          Find a Care Manager
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a href="#join" className="btn-secondary btn-lg">
          Want to be a CM? Apply
        </a>
      </PageHero>

      {/* Hiring philosophy stats */}
      <section className="border-y border-ink-100/60 bg-cream-50">
        <div className="container py-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-center">
          {[
            { stat: "1 in 40", label: "Applicant acceptance rate" },
            { stat: "2 weeks", label: "Residential academy in Patna" },
            { stat: "6 months", label: "Re-certification cadence" },
            { stat: "Full-time", label: "Never gig, never freelance" },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-display text-3xl text-teal-700">{s.stat}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-ink-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Meet a CM */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Meet a few"
            title={
              <>
                A Care Manager{" "}
                <span className="italic text-saffron-500">isn&rsquo;t a stranger.</span>{" "}
                Not for long.
              </>
            }
            description="Every CM has a profile, an introduction video, and a story. You and your siblings interview them before they ever ring the bell."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {cms.map((cm, i) => (
              <Reveal key={cm.name} delay={(i % 2) * 0.06}>
                <div className="card h-full p-7 flex flex-col">
                  <div className="flex items-center gap-4">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-teal-700 to-teal-800 font-display text-2xl text-cream-50">
                      {cm.initials}
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-teal-700">{cm.name}</h3>
                      <p className="text-sm text-ink-400">
                        {cm.city} · {cm.years} years experience
                      </p>
                    </div>
                  </div>
                  <Quote className="mt-6 h-5 w-5 text-saffron-400/70" />
                  <p
                    className="mt-2 text-ink-500 leading-relaxed italic"
                    dangerouslySetInnerHTML={{ __html: `&ldquo;${cm.quote}&rdquo;` }}
                  />
                  <div className="mt-6 grid gap-2 text-xs">
                    <div className="flex items-start gap-2">
                      <span className="text-ink-400 w-24 shrink-0">Languages</span>
                      <span className="text-ink-600">{cm.languages}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-ink-400 w-24 shrink-0">Speciality</span>
                      <span className="text-ink-600">{cm.speciality}</span>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-2">
                    <span className="chip">
                      <ShieldCheck className="h-3 w-3" /> Police verified
                    </span>
                    <span className="chip">
                      <Check className="h-3 w-3" /> Re-certified 2026
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Career ladder */}
      <section className="section bg-paper">
        <div className="container">
          <SectionHeading
            eyebrow="The Sukoon career"
            title={
              <>
                A real career.{" "}
                <span className="italic text-saffron-500">Not just a job.</span>
              </>
            }
            description="Our biggest existential risk is CM attrition. So we built a real ladder. Most of our City Managers were Senior CMs who joined in our first cohort."
          />

          <div className="mt-14 relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-saffron-400/60 via-teal-600/40 to-transparent md:left-12" />
            <div className="space-y-6">
              {ladder.map((l, i) => (
                <Reveal key={l.role} delay={i * 0.06}>
                  <div className="flex items-start gap-6 md:gap-12">
                    <div className="relative shrink-0">
                      <span className="number-tag h-9 w-9 md:h-12 md:w-12 text-sm md:text-lg">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="card flex-1 p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl text-teal-700">{l.role}</h3>
                        <span className="text-sm font-medium text-saffron-500">{l.pay}</span>
                      </div>
                      <p className="mt-2 text-ink-500 leading-relaxed">{l.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Apply form */}
      <ApplyForm />
    </>
  );
}

function ApplyForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="join" className="section">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            align="center"
            eyebrow="Join Sukoon"
            title={
              <>
                Apply to be a{" "}
                <span className="italic text-saffron-500">Care Manager</span>
              </>
            }
            description="We&rsquo;re hiring across Patna, Lucknow, Varanasi, Bhopal and Indore. No medical degree required — we train you."
          />

          {submitted ? (
            <Reveal>
              <div className="mt-12 card p-10 text-center">
                <Heart className="mx-auto h-10 w-10 text-saffron-500" />
                <h3 className="mt-5 font-display text-2xl text-teal-700">
                  Thank you for applying.
                </h3>
                <p className="mt-2 text-ink-500">
                  Our hiring team reads every application personally. You&rsquo;ll
                  hear from us within 5 working days.
                </p>
              </div>
            </Reveal>
          ) : (
            <form
              className="mt-12 card p-8 grid gap-5 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div>
                <label className="label" htmlFor="apname">Full name</label>
                <input id="apname" required className="input" />
              </div>
              <div>
                <label className="label" htmlFor="apphone">Phone</label>
                <input id="apphone" type="tel" required className="input" placeholder="+91 ..." />
              </div>
              <div>
                <label className="label" htmlFor="apcity">City</label>
                <select id="apcity" required defaultValue="" className="input">
                  <option value="" disabled>Select your city…</option>
                  <option>Patna</option>
                  <option>Lucknow</option>
                  <option>Varanasi</option>
                  <option>Bhopal</option>
                  <option>Indore</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="apexp">Years of relevant experience</label>
                <select id="apexp" required defaultValue="" className="input">
                  <option value="" disabled>Select…</option>
                  <option>0–1 (training role)</option>
                  <option>2–4</option>
                  <option>5+</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="apwhy">Why Sukoon?</label>
                <textarea
                  id="apwhy"
                  rows={4}
                  required
                  className="input"
                  placeholder="A few lines about why you want this role. Tell us about an elder you&rsquo;ve cared for."
                />
              </div>
              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-sm text-ink-500">
                  <GraduationCap className="h-4 w-4 text-teal-600" />
                  Open to 2-week residential training in Patna
                  <input type="checkbox" defaultChecked className="ml-1 h-4 w-4 accent-teal-700" />
                </label>
                <button type="submit" className="btn-primary">
                  Submit application <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}

          <Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, label: "Job security", body: "Full-time role with PF, ESI, leaves" },
                { icon: TrendingUp, label: "Real growth", body: "Most CMs become Senior CMs in 18 months" },
                { icon: Heart, label: "Meaningful work", body: "You&rsquo;ll be family to the families you serve" },
              ].map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.label} className="text-center">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-saffron-100 text-saffron-500">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h4 className="mt-3 font-display text-lg text-teal-700">{p.label}</h4>
                    <p
                      className="mt-1 text-sm text-ink-500"
                      dangerouslySetInnerHTML={{ __html: p.body }}
                    />
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
