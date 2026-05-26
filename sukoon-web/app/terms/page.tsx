import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms under which Sukoon provides care coordination services.",
};

const sections = [
  {
    h: "1. What Sukoon is, and isn&rsquo;t",
    p: "Sukoon is a care coordination service. We help families coordinate visits, doctor appointments, medicines, emergencies and reporting through trained Care Managers. We are not a medical provider, not a hospital, not a clinical service. We do not diagnose or treat. Our Care Managers liaise with licensed providers.",
  },
  {
    h: "2. Subscription and billing",
    p: "Subscriptions are month-to-month or annual. Annual plans are billed upfront with a 10% discount. Monthly plans renew on the calendar date matching your start date. You can cancel any time; you keep service through the end of your billing period.",
  },
  {
    h: "3. Refunds",
    p: "Monthly subscriptions are non-refundable for the current period. Annual subscriptions can be refunded pro-rata for unused months minus a 10% administrative fee within the first 90 days. After 90 days, annual subscriptions are non-refundable.",
  },
  {
    h: "4. Excluded services",
    p: "We do not staff round-the-clock physical attendants. We do not perform clinical procedures. The cost of medicines, doctor consultations, hospital bills and procedures is paid directly by you to the providers. Our partner pharmacy and hospital network may extend you preferred rates.",
  },
  {
    h: "5. Emergency response disclaimer",
    p: "Our 60-minute emergency response is a target, not a guarantee. Force majeure events — natural disasters, civil unrest, public health emergencies, transport disruptions — may delay our response. In life-threatening emergencies, callers should also dial 102 (ambulance) and 112 (national emergency). Sukoon is not a replacement for emergency medical services.",
  },
  {
    h: "6. Care Managers",
    p: "Sukoon Care Managers are full-time Sukoon employees, not your employees. You agree not to solicit, hire or independently engage a Sukoon Care Manager outside of the Sukoon service for the duration of your subscription and 12 months thereafter.",
  },
  {
    h: "7. Use of dashboard and app",
    p: "You and your authorised family members may use the Sukoon dashboard and WhatsApp group. You agree not to misuse the platform, share your credentials, or use the service to harm or harass our employees.",
  },
  {
    h: "8. Liability",
    p: "Our maximum liability under any subscription is limited to the lesser of three months&rsquo; subscription fees or ₹50,000 (or local equivalent for NRI plans). We are not liable for outcomes that arise from medical decisions taken by you, your parents or licensed providers, even when our Care Managers facilitated those decisions.",
  },
  {
    h: "9. Governing law",
    p: "These terms are governed by the laws of India. Disputes are subject to the exclusive jurisdiction of the courts of Bengaluru, Karnataka. NRI subscribers contracting with our Singapore entity agree to Singapore arbitration under the SIAC rules.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Terms of service"
        title={
          <>
            The fine print —{" "}
            <span className="italic text-saffron-500">written to be read</span>
          </>
        }
        description="Last updated: 1 May, 2026. Effective immediately for new subscribers."
      />
      <section className="container py-16">
        <div className="mx-auto max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.h}>
              <h2
                className="font-display text-2xl text-teal-700"
                dangerouslySetInnerHTML={{ __html: s.h }}
              />
              <p
                className="mt-3 text-ink-500 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: s.p }}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
