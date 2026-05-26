"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const worries = [
  {
    title: "&ldquo;Mom had a fall last week.&rdquo;",
    body: "&ldquo;I heard about it six hours later, from a neighbour. I need a person there — not just a helpline number.&rdquo;",
    who: "Ashok, 38 · Bengaluru → Patna",
  },
  {
    title: "&ldquo;The medicines were nearly finished.&rdquo;",
    body: "&ldquo;Papa never tells us. We only realised when he had a sugar spike. Someone has to actually check.&rdquo;",
    who: "Meera, 41 · Hyderabad → Lucknow",
  },
  {
    title: "&ldquo;I called for two hours yesterday.&rdquo;",
    body: "&ldquo;She kept saying everything is fine. But I could hear in her voice that something wasn&rsquo;t.&rdquo;",
    who: "Vikram, 36 · New Jersey → Varanasi",
  },
];

export function Problem() {
  return (
    <section className="section bg-paper relative overflow-hidden">
      <div className="container">
        <SectionHeading
          eyebrow="Why Sukoon"
          align="center"
          title={
            <>
              You can manage projects across continents.
              <br />
              <span className="italic text-saffron-500">
                But not Mausi&rsquo;s next doctor visit.
              </span>
            </>
          }
          description="Distance turns into guilt. A daily phone call is not a check-up. We hear three versions of the same story, every week."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {worries.map((w, i) => (
            <motion.figure
              key={w.who}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
              className="card relative p-7"
            >
              <Quote className="h-7 w-7 text-saffron-400/70" />
              <h3
                className="mt-3 font-display text-xl text-teal-700"
                dangerouslySetInnerHTML={{ __html: w.title }}
              />
              <p
                className="mt-3 text-ink-500 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: w.body }}
              />
              <figcaption className="mt-5 text-xs uppercase tracking-wider text-ink-400">
                — {w.who}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-14 mx-auto max-w-3xl rounded-2xl border border-saffron-400/30 bg-saffron-50/60 p-6 text-center"
        >
          <p className="font-display text-xl text-teal-700 italic">
            &ldquo;₹133 a day — what you&rsquo;d spend on lunch — for complete
            peace of mind.&rdquo;
          </p>
          <p className="mt-2 text-sm text-ink-500">
            That&rsquo;s the maths behind our most-loved plan.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
