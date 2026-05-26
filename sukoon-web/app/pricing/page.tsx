import type { Metadata } from "next";
import Link from "next/link";
import { Check, X, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { PlansWithToggle } from "@/components/pricing/billing-toggle";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pricing — Three plans, no lock-in, no hidden costs",
  description:
    "Sukoon plans start at ₹4,000/month. Standard at ₹5,500/month is what most families choose. NRI/Premium at ₹10,000 ($149) /month for the diaspora.",
};

const featureMatrix: { label: string; values: [string | boolean, string | boolean, string | boolean]; group?: string }[] = [
  { group: "Visits & Coordination", label: "Home visits per month", values: ["2", "4", "6"] },
  { group: "Visits & Coordination", label: "Dedicated Care Manager", values: [true, true, true] },
  { group: "Visits & Coordination", label: "Senior CM (5+ yrs)", values: [false, false, true] },
  { group: "Visits & Coordination", label: "Doctor accompaniment", values: ["On request", true, true] },
  { group: "Visits & Coordination", label: "Specialist priority booking", values: [false, false, true] },

  { group: "Communication", label: "Family WhatsApp", values: [true, true, true] },
  { group: "Communication", label: "Written report", values: ["Monthly", "Weekly", "Weekly + Video"] },
  { group: "Communication", label: "Time-zone-aware video calls", values: [false, false, true] },
  { group: "Communication", label: "Dedicated NRI relationship manager", values: [false, false, true] },

  { group: "Emergency", label: "24×7 emergency line", values: [true, true, true] },
  { group: "Emergency", label: "On-ground response", values: ["Best effort", "<60 minutes", "<60 minutes (priority)"] },
  { group: "Emergency", label: "Hospital coordination", values: [false, true, true] },

  { group: "Extras", label: "Festive celebrations", values: ["1/yr", "All major", "All major + curated"] },
  { group: "Extras", label: "Birthday & anniversary visits", values: [false, true, true] },
  { group: "Extras", label: "Quarterly gift hamper", values: [false, false, true] },
  { group: "Extras", label: "Annual Year-in-Review booklet", values: [false, false, true] },
  { group: "Extras", label: "Travel coordination on your visits", values: [false, false, true] },
];

const grouped = featureMatrix.reduce<Record<string, typeof featureMatrix>>((acc, row) => {
  const g = row.group ?? "Other";
  acc[g] = acc[g] ?? [];
  acc[g].push(row);
  return acc;
}, {});

const pricingFaqs = faqs.find((c) => c.category === "Pricing & subscriptions")?.items ?? [];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Plans & pricing"
        title={
          <>
            Pick a plan.
            <br />
            <span className="italic text-saffron-500">Not a commitment.</span>
          </>
        }
        description="Subscriptions are month-to-month. Upgrade or downgrade at the end of any month. Annual pre-pay saves you 10% and includes our keepsake Year-in-Review booklet."
      />

      <section className="section pt-0">
        <div className="container">
          <PlansWithToggle />
        </div>
      </section>

      {/* Comparison */}
      <section className="section bg-paper">
        <div className="container">
          <SectionHeading
            eyebrow="The fine print"
            title={
              <>
                Every line item,{" "}
                <span className="italic text-saffron-500">side by side.</span>
              </>
            }
            description="Because you deserve to know exactly what you&rsquo;re paying for."
          />

          <div className="mt-12 overflow-x-auto rounded-3xl border border-ink-100 bg-cream-50">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-ink-100">
                  <th className="px-6 py-5 text-xs font-semibold uppercase tracking-wider text-ink-400">
                    Feature
                  </th>
                  <th className="px-6 py-5">
                    <div className="font-display text-lg text-teal-700">Essential</div>
                    <div className="text-xs text-ink-400">₹4,000/mo</div>
                  </th>
                  <th className="px-6 py-5 bg-teal-700/[0.04]">
                    <div className="font-display text-lg text-teal-700">Standard</div>
                    <div className="text-xs text-saffron-500 font-medium">Most chosen · ₹5,500/mo</div>
                  </th>
                  <th className="px-6 py-5">
                    <div className="font-display text-lg text-teal-700">NRI / Premium</div>
                    <div className="text-xs text-ink-400">₹10,000 / $149 /mo</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(grouped).map(([group, rows]) => (
                  <>
                    <tr key={group} className="bg-cream-100/60">
                      <td colSpan={4} className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-saffron-500">
                        {group}
                      </td>
                    </tr>
                    {rows.map((row) => (
                      <tr key={row.label} className="border-b border-ink-100/60 last:border-0">
                        <td className="px-6 py-4 text-sm text-ink-600">{row.label}</td>
                        {row.values.map((v, idx) => (
                          <td
                            key={idx}
                            className={`px-6 py-4 text-sm ${idx === 1 ? "bg-teal-700/[0.04]" : ""}`}
                          >
                            {typeof v === "boolean" ? (
                              v ? (
                                <Check className="h-4 w-4 text-teal-600" />
                              ) : (
                                <X className="h-4 w-4 text-ink-200" />
                              )
                            ) : (
                              <span className="text-ink-600">{v}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Pricing questions"
            align="center"
            title={
              <>
                The questions{" "}
                <span className="italic text-saffron-500">families always ask</span>
              </>
            }
          />
          <div className="mt-12 mx-auto max-w-3xl divide-y divide-ink-100">
            {pricingFaqs.map((q, i) => (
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

          <div className="mt-12 text-center">
            <Link href="/get-started" className="btn-primary btn-lg">
              Find a Care Manager
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
