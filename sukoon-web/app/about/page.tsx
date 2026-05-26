import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart, Users, Compass, Sparkles, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About — A human-first eldercare service",
  description:
    "Sukoon was started by people who lived the problem — children of parents in smaller cities, watching from afar. Read our story, our values, and meet the team.",
};

const values = [
  {
    icon: Heart,
    title: "Human first, always",
    body: "We believe an app is not a hug. Technology is the wiring; the relationship is the home. Every Sukoon decision starts with what a real person needs.",
  },
  {
    icon: ShieldCheck,
    title: "Trust, slowly earned",
    body: "We refuse to grow faster than we can train. Each city begins with one Care Manager and ten families — never more, never sooner.",
  },
  {
    icon: Users,
    title: "Care Managers are family",
    body: "Our biggest existential risk is CM attrition. So we pay above market, build a career ladder, and treat every CM the way they treat your parents.",
  },
  {
    icon: Compass,
    title: "Built for Bharat",
    body: "Tier 2/3 India is not a smaller version of metro India. We design for the gali, the kirana, the Sunday temple — the texture of real life.",
  },
];

const team = [
  {
    name: "Aarav Mishra",
    role: "Co-founder & CEO",
    bio: "Former product lead at a healthcare scale-up. Grew up in Patna, watched both grandparents age 1,000 km from his parents.",
    initials: "AM",
  },
  {
    name: "Ritu Verma",
    role: "Co-founder & Head of Care",
    bio: "Twelve years in geriatric nursing. Designed every Sukoon training module. Has personally interviewed 400+ Care Manager candidates.",
    initials: "RV",
  },
  {
    name: "Shashank Iyer",
    role: "Head of Operations",
    bio: "Ex-Dunzo logistics, ex-Practo. Translates Ritu&rsquo;s care vision into city-level cadence and 60-minute response times.",
    initials: "SI",
  },
  {
    name: "Dr. Kalpana Joshi",
    role: "Medical Advisor",
    bio: "Geriatrician at AIIMS Patna. Reviews every Sukoon protocol — medication audits, fall response, end-of-life dignity.",
    initials: "KJ",
  },
];

const milestones = [
  { year: "2024", text: "Founded over chai in Bengaluru. First training cohort begins in Patna." },
  { year: "2025", text: "First 50 families. Lucknow & Varanasi launch. NRI plan opens with families in NJ and the UK." },
  { year: "2026", text: "200+ families. Hindi-belt expansion. Crisis playbook codified after our 14th successful intervention." },
  { year: "2028", text: "Where we&rsquo;re headed: 1,500 families across seven cities, with the same human-first model." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Sukoon"
        title={
          <>
            We are the children
            <br />
            <span className="italic text-saffron-500">who couldn&rsquo;t be there.</span>
          </>
        }
        description="Sukoon began as a private spreadsheet — a list of doctors, neighbours and pharmacy numbers we kept for our own parents. We turned the spreadsheet into a service so other families wouldn&rsquo;t have to start from scratch."
      />

      {/* Story */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  Started over chai.
                  <br />
                  <span className="italic text-saffron-500">Built for one family.</span>
                  <br />
                  Now caring for hundreds.
                </>
              }
            />
          </div>
          <Reveal className="lg:col-span-7 space-y-5 text-lg leading-relaxed text-ink-500">
            <p>
              In late 2023, our co-founder Aarav got the call no one wants. His
              mother had fallen in the kitchen in Patna. By the time the
              neighbour reached the phone, it was six hours later. He boarded
              a flight at 2 am.
            </p>
            <p>
              On the way back, he made a list. Not of what had gone wrong — of
              what could have been there. A trusted person nearby. A doctor on
              speed-dial who knew her medical history. Someone to bring the
              medicines, sit through the consultation, and call him with the
              real story.
            </p>
            <p>
              He shared the list with Ritu, who had spent twelve years
              designing care for elders. The list became a service. The
              service became Sukoon. And the woman who fell that night is now
              the reason a hundred other mothers haven&rsquo;t.
            </p>
            <p className="font-display text-xl text-teal-700 italic">
              Sukoon means <span className="text-saffron-500">stillness</span> — the
              quiet that comes from knowing your parents are okay.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-paper">
        <div className="container">
          <SectionHeading
            eyebrow="Our values"
            align="center"
            title={
              <>
                Four beliefs that shape{" "}
                <span className="italic text-saffron-500">every decision</span>
              </>
            }
            description="From who we hire to how we price, these four ideas are the test."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.06}>
                  <div className="card h-full p-8">
                    <div className="flex items-start gap-5">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                        <Icon className="h-6 w-6" strokeWidth={1.6} />
                      </span>
                      <div>
                        <h3 className="font-display text-2xl text-teal-700">{v.title}</h3>
                        <p className="mt-2 text-ink-500 leading-relaxed">{v.body}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Where we&rsquo;ve been"
            title={
              <>
                A short walk,
                <br />
                <span className="italic text-saffron-500">on a long path.</span>
              </>
            }
          />
          <div className="mt-12 relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-saffron-400/50 via-teal-600/30 to-transparent md:left-1/2" />
            <div className="space-y-12">
              {milestones.map((m, i) => (
                <Reveal key={m.year} delay={i * 0.06}>
                  <div className={`flex items-start gap-6 md:gap-12 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                    <div className="relative flex-1 md:max-w-md">
                      <div className="card p-6">
                        <div className="font-display text-3xl text-saffron-500">{m.year}</div>
                        <p
                          className="mt-2 text-ink-500 leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: m.text }}
                        />
                      </div>
                    </div>
                    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center md:absolute md:left-1/2 md:-translate-x-1/2 md:-translate-y-0">
                      <span className="h-3 w-3 rounded-full bg-teal-600 shadow-soft" />
                      <span className="absolute inline-flex h-9 w-9 rounded-full bg-teal-600/15" />
                    </div>
                    <div className="hidden md:block flex-1" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-paper">
        <div className="container">
          <SectionHeading
            eyebrow="The team"
            align="center"
            title={
              <>
                The hands{" "}
                <span className="italic text-saffron-500">behind the work</span>
              </>
            }
            description="A small team. Most of us have lived the problem. All of us have parents we worry about."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((t, i) => (
              <Reveal key={t.name} delay={(i % 4) * 0.06}>
                <div className="card h-full overflow-hidden">
                  <div className="aspect-[4/5] gradient-deep relative">
                    <div className="absolute inset-0 flex items-center justify-center font-display text-7xl text-cream-50/95">
                      {t.initials}
                    </div>
                    <Sparkles className="absolute right-4 top-4 h-4 w-4 text-saffron-300" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg text-teal-700">{t.name}</h3>
                    <p className="text-xs uppercase tracking-wider text-saffron-500">{t.role}</p>
                    <p
                      className="mt-3 text-sm leading-relaxed text-ink-500"
                      dangerouslySetInnerHTML={{ __html: t.bio }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link href="/care-managers#join" className="btn-secondary">
              Want to join Sukoon?
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
