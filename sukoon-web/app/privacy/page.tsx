import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Sukoon&rsquo;s privacy promise. What we collect, why, and how we keep it safe.",
};

const sections = [
  {
    h: "Our promise, in plain English",
    p: "We collect only what we need to give your parents better care, and we never sell or share it for marketing. If a Sukoon employee no longer needs access to your data, that access ends within 24 hours.",
  },
  {
    h: "What we collect",
    p: "Names and contact details of you, your siblings and your parents. Medical history relevant to coordination — prescriptions, conditions, allergies, doctors. Visit notes, photos shared by your CM, and reports your family chooses to keep.",
  },
  {
    h: "Why we collect it",
    p: "To match the right Care Manager. To send you weekly reports. To handle emergencies without re-asking critical information at a chaotic moment. To improve our crisis playbook from anonymised aggregate patterns — never your individual file.",
  },
  {
    h: "How we store it",
    p: "Encrypted at rest (AES-256) and in transit (TLS 1.3). Hosted in India (Mumbai region) for Indian families and in Singapore for NRI subscribers. Backups are encrypted, geographically separated, and tested every quarter.",
  },
  {
    h: "Who can see what",
    p: "Your CM sees everything you share for your parents. Their City Manager sees the same. Our HQ team sees only escalations and aggregate statistics. Doctors and pharmacies see only what is necessary for the specific consultation or refill.",
  },
  {
    h: "Your rights",
    p: "You can request a full export of your family&rsquo;s data at any time. You can ask us to delete it within 30 days of cancellation (we keep some records longer when law requires — see below). Write to privacy@sukoon.care.",
  },
  {
    h: "Compliance",
    p: "GDPR (for EU subscribers). India DPDP Act, 2023. HIPAA-aligned controls (we are not a covered entity but we adopt the controls). NDHM-compatible identifiers when used.",
  },
  {
    h: "Legal hold",
    p: "Hospital admission records, medication audits and emergency response logs are retained for seven years per Indian medical regulations, even after a subscription ends. These are kept in cold storage, never on production systems.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Privacy"
        title={
          <>
            Your family&rsquo;s data is{" "}
            <span className="italic text-saffron-500">private to your family</span>
          </>
        }
        description="Last updated: 1 May, 2026. Plain-English summary first; the legal version follows."
      />
      <section className="container py-16">
        <div className="mx-auto max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-2xl text-teal-700">{s.h}</h2>
              <p className="mt-3 text-ink-500 leading-relaxed">{s.p}</p>
            </div>
          ))}

          <div className="rounded-2xl border border-saffron-400/30 bg-saffron-50/60 p-6 text-sm text-ink-600">
            For privacy questions or data requests, write to{" "}
            <a href="mailto:privacy@sukoon.care" className="link">privacy@sukoon.care</a>.
            We reply within 5 working days.
          </div>
        </div>
      </section>
    </>
  );
}
