import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "The call no one wants — and what we&rsquo;ve learnt to say next",
  description:
    "What our Care Managers do in the first sixty seconds of an emergency. A view from inside the playbook.",
};

export default function ArticlePage() {
  return (
    <article className="bg-cream-50">
      {/* Article header */}
      <header className="relative overflow-hidden gradient-warm">
        <div className="absolute inset-0 -z-10 opacity-[0.05] bg-grain mix-blend-multiply" />
        <div className="container pt-14 pb-16">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1 text-sm text-ink-500 hover:text-teal-700 transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to stories
          </Link>
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="eyebrow">Field notes</p>
            <h1 className="mt-4 font-display text-display-lg text-teal-700 text-balance">
              The call no one wants —{" "}
              <span className="italic text-saffron-500">
                and what we&rsquo;ve learnt to say next
              </span>
            </h1>
            <div className="mt-6 flex items-center justify-center gap-4 text-sm text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> 7 min read
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> May 12, 2026
              </span>
              <span>·</span>
              <span>by Ritu Verma</span>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <Reveal>
        <div className="container py-16">
          <div className="mx-auto max-w-3xl prose-section">
            <p className="font-display text-2xl text-teal-700 italic text-pretty">
              On a Tuesday at 11:42 pm, a phone rings in a small office in Patna. By 11:43 pm, three people are awake and moving. By 12:30 am, a 71-year-old woman is in the right hospital, with the right doctor, and her son in New Jersey is on a video call asking, calmly, what happens next.
            </p>

            <p className="mt-8">
              When we wrote our crisis playbook, before our first paying family,
              we knew it would be the most important document we&rsquo;d ever
              put on paper. Eldercare in India runs on improvisation. The
              tragedies we read about are almost never about absent care —
              they&rsquo;re about the wrong move in the first sixty seconds.
            </p>

            <h2 className="mt-12 font-display text-2xl text-teal-700">
              Sixty seconds, three rules
            </h2>

            <ol className="mt-4 space-y-4">
              <li>
                <strong className="text-ink-700">
                  Pick up. Stay on the line.
                </strong>{" "}
                Our CMs answer in under two rings. The first thing they do is
                acknowledge the caller — by name, by relationship — so the
                person on the other end knows they aren&rsquo;t alone.
              </li>
              <li>
                <strong className="text-ink-700">
                  Triage, don&rsquo;t solve.
                </strong>{" "}
                In the first minute, we are not making decisions. We are
                listening for three things: is the elder conscious, is there
                visible blood, can they describe pain. That&rsquo;s it.
              </li>
              <li>
                <strong className="text-ink-700">
                  Move while talking.
                </strong>{" "}
                The CM begins moving towards the home or hospital while still
                on the call. The City Manager is paged silently — they wake
                up to a structured alert, not a panicked voice.
              </li>
            </ol>

            <h2 className="mt-12 font-display text-2xl text-teal-700">
              What we&rsquo;ve learnt the hard way
            </h2>

            <p className="mt-4">
              In our first year, we mishandled a fall in Lucknow. The CM
              reached the home in 22 minutes, which we thought was good. It
              wasn&rsquo;t. Mausi had been on the floor for an hour before
              the neighbour called us, because she didn&rsquo;t want to bother
              her son. The miss wasn&rsquo;t the response time — it was that we
              hadn&rsquo;t yet built the muscle of <em>checking in even when
              nothing had been reported</em>.
            </p>

            <p className="mt-4">
              That incident gave us our second-most-used playbook: the silent
              check-in. Every two days, on a randomised window, the CM sends a
              single voice note to the family WhatsApp group — &ldquo;Aunty ji
              just had her tea, all good.&rdquo; When two consecutive silent
              check-ins are missed, the City Manager is paged automatically.
            </p>

            <h2 className="mt-12 font-display text-2xl text-teal-700">
              The three sentences we never say
            </h2>

            <ul className="mt-4 space-y-3 list-disc pl-6">
              <li>&ldquo;Don&rsquo;t panic.&rdquo; (You&rsquo;re asking the impossible.)</li>
              <li>&ldquo;It&rsquo;s probably nothing.&rdquo; (Sometimes it isn&rsquo;t.)</li>
              <li>&ldquo;We&rsquo;ll figure it out.&rdquo; (Vague is terrifying.)</li>
            </ul>

            <p className="mt-6">
              Instead, we say the next concrete thing. &ldquo;I am twelve
              minutes away. Stay where you are. I will call you again in seven
              minutes.&rdquo; Specificity is calm.
            </p>

            <h2 className="mt-12 font-display text-2xl text-teal-700">
              The video call that changes the room
            </h2>

            <p className="mt-4">
              When a hospitalisation happens — and twelve have, in our first
              year — we video-call the children into the room within thirty
              minutes. Not to solve. To witness. The change in the room when a
              son in Bengaluru appears on the doctor&rsquo;s phone is something
              you can feel through the camera. The doctor sits down. The
              doctor explains, twice. The father takes a breath. Distance
              shrinks.
            </p>

            <p className="mt-4">
              This is, in the end, what Sukoon really sells. Not visits. Not
              reports. The certainty that the worst Tuesday of your life will
              not be one you face alone.
            </p>

            <div className="mt-16 rounded-3xl border border-saffron-400/30 bg-saffron-50/60 p-8 text-center">
              <p className="font-display text-2xl text-teal-700 italic">
                If this resonates with what your family needs —
              </p>
              <Link href="/get-started" className="btn-primary mt-5">
                Find a Care Manager
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </article>
  );
}
