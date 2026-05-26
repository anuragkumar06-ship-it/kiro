import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Stories & resources",
  description:
    "Field notes from our Care Managers. Practical guides for adult children and NRIs. Letters from families.",
};

const articles = [
  {
    slug: "the-call-no-one-wants",
    category: "Field notes",
    title: "The call no one wants — and what we&rsquo;ve learnt to say next",
    excerpt:
      "What our Care Managers do in the first sixty seconds of an emergency. A view from inside the playbook.",
    readTime: "7 min read",
    date: "May 12, 2026",
    featured: true,
  },
  {
    slug: "before-the-fall",
    category: "Caregiver guide",
    title: "Three things to fix at home before your parent has their first fall",
    excerpt:
      "The bathroom, the bedside, the staircase. A small list of changes that prevent the call you don&rsquo;t want.",
    readTime: "5 min read",
    date: "April 27, 2026",
  },
  {
    slug: "what-to-ask-a-cardiologist",
    category: "Caregiver guide",
    title: "What to ask the cardiologist when you&rsquo;re calling in from another city",
    excerpt:
      "A short, practical list of questions to ensure you understand the diagnosis and the next steps — even from 2,000 km away.",
    readTime: "6 min read",
    date: "April 10, 2026",
  },
  {
    slug: "diaspora-diwali",
    category: "Letters from families",
    title: "Diwali in New Jersey, Diwali in Patna — bridging two homes",
    excerpt:
      "A son in NJ writes about how Sukoon&rsquo;s CM kept his mother&rsquo;s Diwali going while he Zoomed in from across the world.",
    readTime: "4 min read",
    date: "March 18, 2026",
  },
  {
    slug: "medication-without-the-mistakes",
    category: "Caregiver guide",
    title: "Medication without the mistakes — a system that works for elderly parents",
    excerpt:
      "Pillboxes, photo audits, refill cadences. The boring stuff that prevents the dramatic stuff.",
    readTime: "8 min read",
    date: "February 22, 2026",
  },
  {
    slug: "naming-the-quiet-grief",
    category: "Reflections",
    title: "The quiet grief of being the child who lives away",
    excerpt:
      "On guilt, distance, and what it looks like to forgive yourself for the life you built.",
    readTime: "5 min read",
    date: "January 30, 2026",
  },
];

const categories = ["All", "Field notes", "Caregiver guide", "Letters from families", "Reflections"];

export default function ResourcesPage() {
  const featured = articles.find((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);

  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Stories & resources"
        title={
          <>
            Field notes,{" "}
            <span className="italic text-saffron-500">caregiver guides,</span>{" "}
            letters home.
          </>
        }
        description="Things we&rsquo;ve learnt — from the homes of two hundred families. New post every other week."
      />

      <section className="container py-16">
        {/* Category chips */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              className="rounded-full border border-ink-100 bg-cream-50 px-4 py-1.5 text-sm text-ink-500 transition hover:border-teal-600/40 hover:text-teal-700"
            >
              {c}
            </button>
          ))}
        </div>

        {/* Featured */}
        {featured && (
          <Reveal>
            <Link
              href={`/resources/${featured.slug}`}
              className="mt-12 block group rounded-3xl border border-ink-100 bg-cream-50 overflow-hidden lg:grid lg:grid-cols-12"
            >
              <div className="aspect-[16/10] lg:aspect-auto lg:col-span-7 gradient-deep relative overflow-hidden">
                <div className="absolute inset-0 motif-border opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center px-12">
                  <p className="font-display text-3xl md:text-5xl text-cream-50 italic text-center text-balance">
                    &ldquo;Calm in the first sixty seconds.&rdquo;
                  </p>
                </div>
              </div>
              <div className="p-8 lg:col-span-5 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-saffron-500">
                  <span>Featured · {featured.category}</span>
                </div>
                <h3
                  className="mt-3 font-display text-2xl md:text-3xl text-teal-700 group-hover:text-saffron-500 transition"
                  dangerouslySetInnerHTML={{ __html: featured.title }}
                />
                <p
                  className="mt-3 text-ink-500 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: featured.excerpt }}
                />
                <div className="mt-5 flex items-center gap-4 text-xs text-ink-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {featured.readTime}
                  </span>
                  <span>·</span>
                  <span>{featured.date}</span>
                </div>
                <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-teal-700 group-hover:text-saffron-500">
                  Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        {/* Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.05}>
              <Link
                href={`/resources/${a.slug}`}
                className="group block h-full card overflow-hidden hover:shadow-card transition"
              >
                <div className="aspect-[16/10] relative gradient-warm">
                  <div className="absolute inset-0 motif-border opacity-30" />
                  <div className="absolute inset-0 flex items-center justify-center px-6">
                    <p
                      className="font-display text-xl text-teal-700 text-balance text-center"
                      dangerouslySetInnerHTML={{ __html: a.title.split(" — ")[0] }}
                    />
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-saffron-500">
                    {a.category}
                  </p>
                  <h3
                    className="mt-2 font-display text-lg text-teal-700 group-hover:text-saffron-500 transition"
                    dangerouslySetInnerHTML={{ __html: a.title }}
                  />
                  <p
                    className="mt-2 text-sm leading-relaxed text-ink-500 line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: a.excerpt }}
                  />
                  <div className="mt-4 flex items-center gap-3 text-xs text-ink-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {a.readTime}
                    </span>
                    <span>·</span>
                    <span>{a.date}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
