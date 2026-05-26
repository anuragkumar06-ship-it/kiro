import type { Metadata } from "next";
import Link from "next/link";
import {
  Globe2,
  Clock,
  Plane,
  ArrowRight,
  Phone,
  Video,
  Gift,
  CalendarHeart,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "For NRIs — Care that bridges 12,000 km",
  description:
    "Sukoon&rsquo;s NRI plan is designed for Indian families abroad. Pay in USD/GBP/AUD/CAD. Time-zone-aware updates, video rounds with doctors, and a senior Care Manager dedicated to your parents.",
};

const benefits = [
  {
    icon: Globe2,
    title: "Pay in your currency",
    body: "Billed in USD, GBP, AUD, CAD — invoiced from our Singapore entity for tax simplicity. Auto-charged each month.",
  },
  {
    icon: Clock,
    title: "Built for time zones",
    body: "Saturday-morning IST video calls = Friday evening US-East / Saturday afternoon UK / Sunday morning Sydney. We make it easy.",
  },
  {
    icon: Video,
    title: "Video rounds with doctors",
    body: "We dial you into specialist consultations. No more Mom forgetting half of what the cardiologist said.",
  },
  {
    icon: Plane,
    title: "Travel coordination",
    body: "When you visit India, your CM hands over a city dossier — appointments queued, medicines stocked, neighbours briefed.",
  },
  {
    icon: Gift,
    title: "Quarterly gift hampers",
    body: "Hand-curated. Not Amazon. Things from their city, their season, their memories. Photos of the unboxing in your inbox.",
  },
  {
    icon: CalendarHeart,
    title: "Festivals, never alone",
    body: "Diwali, Eid, Holi, Christmas, regional festivals. We&rsquo;re there with sweets, a tilak, a video call to you.",
  },
];

const tzExamples = [
  { city: "New Jersey, USA", local: "8:30 PM Fri", ist: "7:00 AM Sat", flag: "🇺🇸" },
  { city: "London, UK", local: "1:30 AM Sat", ist: "7:00 AM Sat", flag: "🇬🇧" },
  { city: "Toronto, Canada", local: "8:30 PM Fri", ist: "7:00 AM Sat", flag: "🇨🇦" },
  { city: "Sydney, Australia", local: "11:30 AM Sat", ist: "7:00 AM Sat", flag: "🇦🇺" },
  { city: "Dubai, UAE", local: "5:30 AM Sat", ist: "7:00 AM Sat", flag: "🇦🇪" },
  { city: "Singapore", local: "9:30 AM Sat", ist: "7:00 AM Sat", flag: "🇸🇬" },
];

const nriFaqs = faqs.find((c) => c.category === "For NRIs")?.items ?? [];

export default function NriPage() {
  return (
    <>
      <PageHero
        eyebrow="For Indian families abroad"
        title={
          <>
            12,000 km away.
            <br />
            <span className="italic text-saffron-500">Ten minutes away.</span>
          </>
        }
        description="The NRI plan is for the awful 4 am phone call you dread, the medical jargon you can&rsquo;t translate, and the festivals you keep missing. We sit beside your parents for all of it."
      >
        <Link href="/get-started?plan=nri" className="btn-primary btn-lg">
          Start NRI plan · $149/mo
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a href="tel:+18005550149" className="btn-secondary btn-lg">
          <Phone className="h-4 w-4" /> US: +1 800 555 0149
        </a>
      </PageHero>

      {/* Benefits */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What&rsquo;s in the NRI plan"
            title={
              <>
                Six things you can&rsquo;t do from{" "}
                <span className="italic text-saffron-500">a screen alone</span>
              </>
            }
            description="The NRI plan includes everything in our Standard plan plus six dedicated layers built for distance."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <Reveal key={b.title} delay={(i % 3) * 0.06}>
                  <div className="card h-full p-7">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-saffron-100 text-saffron-500">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-5 font-display text-xl text-teal-700">{b.title}</h3>
                    <p className="mt-2 text-ink-500 leading-relaxed">{b.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Time zones */}
      <section className="relative py-24 md:py-28 overflow-hidden">
        <div className="absolute inset-0 -z-10 gradient-deep" />
        <div className="absolute inset-0 -z-10 opacity-[0.18] bg-grain mix-blend-overlay" />

        <div className="container relative">
          <SectionHeading
            eyebrow="Your Saturday, our Saturday"
            align="center"
            titleClassName="text-cream-50"
            title={
              <>
                One weekly video call.{" "}
                <span className="italic text-saffron-300">A dozen time zones.</span>
              </>
            }
            description={
              <span className="text-cream-200/80">
                Pick the slot that works for your weekend. We schedule the CM and your parents around you, not the other way.
              </span>
            }
          />

          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tzExamples.map((t, i) => (
              <Reveal key={t.city} delay={(i % 3) * 0.06}>
                <div className="rounded-2xl border border-cream-100/15 bg-teal-800/40 p-5 backdrop-blur">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{t.flag}</span>
                    <div>
                      <div className="font-display text-cream-50">{t.city}</div>
                      <div className="text-xs text-cream-200/70">Saturday call window</div>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                    <div className="rounded-xl bg-cream-50/5 p-3">
                      <div className="text-xs uppercase tracking-wider text-cream-200/60">Your time</div>
                      <div className="font-mono text-sm text-cream-50 mt-1">{t.local}</div>
                    </div>
                    <div className="rounded-xl bg-saffron-400/10 p-3">
                      <div className="text-xs uppercase tracking-wider text-saffron-200">India</div>
                      <div className="font-mono text-sm text-saffron-200 mt-1">{t.ist}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Year in review highlight */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 rounded-3xl border border-saffron-400/30 bg-saffron-50/60 p-10 md:p-14">
              <div className="lg:col-span-7">
                <p className="eyebrow">A keepsake, not a PDF</p>
                <h2 className="mt-4 font-display text-display-md text-teal-700">
                  The Year-in-Review booklet
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-500">
                  Every year on your subscription anniversary, we send a
                  hardback booklet — handmade, curated by your CM. Photos of
                  every Holi, the doctor visits, the Diwali they spent with us,
                  letters from your parents you didn&rsquo;t know they wrote.
                </p>
                <p className="mt-3 text-sm text-ink-500 italic">
                  Cost to us: ₹400. Effect on retention: every NRI family who has received one is still with us.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-teal-700 to-teal-800 shadow-card relative overflow-hidden">
                  <div className="absolute inset-0 motif-border" />
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center px-8">
                    <p className="font-devanagari text-saffron-300 text-2xl">वर्ष विवरण</p>
                    <h3 className="mt-3 font-display text-3xl text-cream-50">A Year with Mausi</h3>
                    <p className="mt-3 text-sm text-cream-200/80">2026 · Patna</p>
                    <div className="mt-6 inline-block h-px w-16 bg-saffron-300" />
                    <p className="mt-6 text-xs uppercase tracking-[0.2em] text-saffron-300">By Priya</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* NRI FAQ */}
      <section className="section bg-paper">
        <div className="container">
          <SectionHeading
            eyebrow="NRI questions"
            align="center"
            title={
              <>
                Things diaspora families{" "}
                <span className="italic text-saffron-500">always ask</span>
              </>
            }
          />
          <div className="mt-12 mx-auto max-w-3xl divide-y divide-ink-100">
            {nriFaqs.map((q, i) => (
              <Reveal key={q.q} delay={i * 0.05}>
                <details className="group py-6">
                  <summary className="flex cursor-pointer items-start justify-between gap-6">
                    <span className="font-display text-lg text-teal-700">{q.q}</span>
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-saffron-400 transition group-open:scale-150" />
                  </summary>
                  <p
                    className="mt-3 text-ink-500 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: q.a }}
                  />
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="container py-16 text-center">
        <div className="mx-auto inline-flex items-center gap-3 rounded-full border border-teal-600/15 bg-cream-50 px-5 py-3 text-sm text-ink-500">
          <ShieldCheck className="h-4 w-4 text-teal-600" />
          GDPR-compliant · India DPDP-compliant · No data sold, ever
        </div>
      </section>
    </>
  );
}
