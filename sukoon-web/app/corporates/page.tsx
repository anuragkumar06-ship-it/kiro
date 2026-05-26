"use client";

import { useState } from "react";
import {
  Users,
  Clock,
  ChartBar,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Check,
} from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const reasons = [
  {
    icon: Users,
    title: "Top-of-mind benefit",
    body: "Eldercare hits ₹12-25L professionals harder than gym memberships or food vouchers ever will. It&rsquo;s the benefit they tell their spouse about.",
  },
  {
    icon: Clock,
    title: "Hours saved, productivity gained",
    body: "Mid-career employees lose 3–6 work hours/week managing parents remotely. Sukoon recovers most of them — quietly.",
  },
  {
    icon: ChartBar,
    title: "HR-friendly utilisation reporting",
    body: "Your dashboard shows aggregate (never personal) wellness signals — who&rsquo;s using it, which cities, what services. Useful for ESG and engagement reporting.",
  },
  {
    icon: ShieldCheck,
    title: "Plug into existing wellness",
    body: "Pairs with your insurance (Star, HDFC ERGO, ICICI Lombard) and EAP. Sukoon handles the on-ground; insurance covers the bills.",
  },
];

const tiers = [
  { employees: "50–199", price: "₹4,200", note: "Per family / month, billed monthly" },
  { employees: "200–999", price: "₹3,800", note: "Per family / month, our recommended tier" },
  { employees: "1,000+", price: "Custom", note: "Annual lock-in, dedicated city manager" },
];

export default function CorporatesPage() {
  return (
    <>
      <PageHero
        eyebrow="Sukoon for Corporates"
        title={
          <>
            The benefit your senior engineers{" "}
            <span className="italic text-saffron-500">actually need.</span>
          </>
        }
        description="Eldercare for employees with ageing parents in another city. From ₹3,800 per family per month for 200+ employees. HR dashboard included."
      >
        <a href="#enquire" className="btn-primary btn-lg">
          Talk to our enterprise team
          <ArrowRight className="h-4 w-4" />
        </a>
        <a href="#tiers" className="btn-secondary btn-lg">
          See pricing
        </a>
      </PageHero>

      {/* Stat band */}
      <section className="border-y border-ink-100/60 bg-cream-50">
        <div className="container py-10 grid gap-6 md:grid-cols-3 text-center">
          {[
            { stat: "78%", label: "of mid-level professionals worry weekly about ageing parents" },
            { stat: "3–6 hrs/wk", label: "lost coordinating remotely (HR survey, 2025)" },
            { stat: "12×", label: "engagement uplift vs. typical wellness stipends" },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl text-teal-700">{s.stat}</div>
              <div className="mt-1 text-sm text-ink-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why corporates partner with Sukoon"
            title={
              <>
                Wellness budgets that{" "}
                <span className="italic text-saffron-500">actually move retention</span>
              </>
            }
            description="When TCS or Infosys offers Sukoon to their workforce, it&rsquo;s the line in the offer letter that closes the candidate."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <Reveal key={r.title} delay={i * 0.06}>
                  <div className="card h-full p-7">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <h3
                      className="mt-5 font-display text-xl text-teal-700"
                      dangerouslySetInnerHTML={{ __html: r.title }}
                    />
                    <p
                      className="mt-2 text-ink-500 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: r.body }}
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing tiers */}
      <section id="tiers" className="section bg-paper">
        <div className="container">
          <SectionHeading
            eyebrow="Enterprise pricing"
            align="center"
            title={
              <>
                <span className="italic text-saffron-500">Volume rates</span> that respect HR budgets
              </>
            }
            description="Up to 31% off our retail Standard plan. Includes the HR dashboard, monthly utilisation reports, and a dedicated relationship manager."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {tiers.map((t, i) => (
              <Reveal key={t.employees} delay={i * 0.07}>
                <div className="card h-full p-7 text-center">
                  <div className="text-xs uppercase tracking-[0.22em] text-saffron-500">
                    {t.employees} employees
                  </div>
                  <div className="mt-4 font-display text-5xl text-teal-700">{t.price}</div>
                  <div className="mt-2 text-sm text-ink-500">{t.note}</div>
                  <a
                    href="#enquire"
                    className="btn-secondary mt-6 w-full justify-center"
                  >
                    Get a quote
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 mx-auto max-w-3xl rounded-2xl border border-ink-100 bg-cream-50 p-7">
            <p className="eyebrow">Included with every corporate plan</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                "All eight Sukoon care pillars",
                "HR-only utilisation dashboard",
                "Monthly aggregate wellness report",
                "Dedicated enterprise relationship manager",
                "Bring-your-own-doctor integration",
                "Sibling co-payer & multi-parent support",
                "Quarterly business review with HR",
                "Co-branded launch comms (optional)",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-ink-600">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-teal-600" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Enquire form */}
      <EnterpriseEnquireForm />

      {/* Logos */}
      <section className="container py-16">
        <p className="eyebrow text-center">In conversation with</p>
        <p className="mt-3 text-center text-sm text-ink-400">
          (Names withheld until pilots conclude — ask us on a call.)
        </p>
        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
          {["Service Delivery Co.", "GCC Bengaluru", "BPO Major", "Fintech Unicorn", "Pharma MNC"].map((l) => (
            <span key={l} className="font-display text-lg text-ink-400">
              {l}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}

function EnterpriseEnquireForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="enquire" className="section">
      <div className="container">
        <div className="mx-auto max-w-2xl">
          <SectionHeading
            align="center"
            eyebrow="Talk to enterprise"
            title={
              <>
                Tell us about{" "}
                <span className="italic text-saffron-500">your team</span>
              </>
            }
            description="A real person from our enterprise team replies within one working day."
          />

          {submitted ? (
            <Reveal>
              <div className="mt-12 card p-10 text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                  <Sparkles className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl text-teal-700">
                  Thank you. We&rsquo;ll be in touch.
                </h3>
                <p className="mt-2 text-ink-500">
                  Expect a reply from our enterprise lead within one working day.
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
              <div className="sm:col-span-2">
                <label className="label" htmlFor="company">Company</label>
                <input id="company" required placeholder="Acme Software Pvt. Ltd." className="input" />
              </div>
              <div>
                <label className="label" htmlFor="name">Your name</label>
                <input id="name" required placeholder="Priya Sharma" className="input" />
              </div>
              <div>
                <label className="label" htmlFor="role">Role</label>
                <input id="role" required placeholder="Head of People" className="input" />
              </div>
              <div>
                <label className="label" htmlFor="email">Work email</label>
                <input id="email" type="email" required placeholder="priya@acme.com" className="input" />
              </div>
              <div>
                <label className="label" htmlFor="size">Team size</label>
                <select id="size" className="input" defaultValue="">
                  <option value="" disabled>Select…</option>
                  <option>50–199</option>
                  <option>200–999</option>
                  <option>1,000–4,999</option>
                  <option>5,000+</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="msg">A bit about your team&rsquo;s context</label>
                <textarea id="msg" rows={4} className="input" placeholder="Where are most of your senior engineers&rsquo; parents located? Any wellness benefits we&rsquo;ll be paired with?" />
              </div>
              <div className="sm:col-span-2 flex items-center justify-between">
                <p className="text-xs text-ink-400">
                  We never sell employee data. Aggregate-only reporting.
                </p>
                <button type="submit" className="btn-primary">
                  Send enquiry <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
