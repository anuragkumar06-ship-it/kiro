"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  Home,
  User,
  Sparkles,
  Star,
} from "lucide-react";
import { plans, cities } from "@/lib/content";
import { cn, formatINR } from "@/lib/utils";

type Step = 0 | 1 | 2 | 3 | 4;

interface State {
  // Step 1
  city: string;
  parentName: string;
  parentAge: string;
  parentLivingWith: string;
  // Step 2
  concerns: string[];
  // Step 3
  plan: "essential" | "standard" | "nri";
  // Step 4
  yourName: string;
  yourEmail: string;
  yourPhone: string;
  yourLocation: string;
}

const concernsList = [
  "Routine doctor visits & follow-ups",
  "Medicine management",
  "Emergency response",
  "Loneliness / company",
  "Festive & birthday visits",
  "Mobility help (walks, errands)",
  "Memory / cognitive concerns",
  "Just peace of mind",
];

const stepTitles = [
  "Tell us about your parents",
  "What brings you to Sukoon?",
  "Choose a plan",
  "Tell us about you",
  "All set",
];

export function GetStartedFlow() {
  const params = useSearchParams();
  const [step, setStep] = useState<Step>(0);
  const [state, setState] = useState<State>({
    city: "",
    parentName: "",
    parentAge: "",
    parentLivingWith: "",
    concerns: [],
    plan: "standard",
    yourName: "",
    yourEmail: "",
    yourPhone: "",
    yourLocation: "",
  });

  // Pre-select plan / city from URL
  useEffect(() => {
    const plan = params.get("plan");
    const city = params.get("city");
    setState((s) => ({
      ...s,
      plan: (plan as State["plan"]) ?? s.plan,
      city: city ? city.charAt(0).toUpperCase() + city.slice(1) : s.city,
    }));
  }, [params]);

  const validateStep = (): boolean => {
    if (step === 0) return !!state.city && !!state.parentName && !!state.parentAge;
    if (step === 1) return state.concerns.length > 0;
    if (step === 2) return !!state.plan;
    if (step === 3) {
      return (
        !!state.yourName &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.yourEmail) &&
        !!state.yourPhone
      );
    }
    return true;
  };

  const next = () => {
    if (validateStep()) setStep((s) => Math.min(4, s + 1) as Step);
  };
  const prev = () => setStep((s) => Math.max(0, s - 1) as Step);

  const toggleConcern = (c: string) => {
    setState((s) => ({
      ...s,
      concerns: s.concerns.includes(c)
        ? s.concerns.filter((x) => x !== c)
        : [...s.concerns, c],
    }));
  };

  const liveCities = cities.filter((c) => c.status !== "Soon");

  return (
    <section className="bg-paper">
      {/* Header strip */}
      <div className="border-b border-ink-100/60 bg-cream-50">
        <div className="container py-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Get started</p>
            <h1 className="mt-1 font-display text-2xl text-teal-700">
              {stepTitles[step]}
            </h1>
          </div>
          <Stepper step={step} />
        </div>
      </div>

      <div className="container py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {step === 0 && (
                <div className="card p-8 md:p-10">
                  <p className="text-ink-500">
                    Five minutes. No payment yet. We don&rsquo;t even ask your name until step four.
                  </p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="label">Your parents&rsquo; city</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {liveCities.map((c) => (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() => setState((s) => ({ ...s, city: c.name }))}
                            className={cn(
                              "rounded-xl border px-3 py-3 text-left transition",
                              state.city === c.name
                                ? "border-teal-700 bg-teal-700 text-cream-50"
                                : "border-ink-100 bg-cream-50 text-ink-600 hover:border-teal-600/40",
                            )}
                          >
                            <div className="font-medium">{c.name}</div>
                            <div
                              className={cn(
                                "text-xs",
                                state.city === c.name ? "text-cream-200/70" : "text-ink-400",
                              )}
                            >
                              {c.status}
                            </div>
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setState((s) => ({ ...s, city: "Other" }))}
                          className={cn(
                            "rounded-xl border px-3 py-3 text-left transition",
                            state.city === "Other"
                              ? "border-saffron-400 bg-saffron-400 text-ink-700"
                              : "border-ink-100 bg-cream-50 text-ink-600 hover:border-teal-600/40",
                          )}
                        >
                          <div className="font-medium">Another city</div>
                          <div
                            className={cn(
                              "text-xs",
                              state.city === "Other" ? "text-ink-700/80" : "text-ink-400",
                            )}
                          >
                            We&rsquo;ll add you to the waitlist
                          </div>
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="label">Parent&rsquo;s name (or how you call them)</label>
                      <input
                        className="input"
                        placeholder="Mausi, Papa, Amma…"
                        value={state.parentName}
                        onChange={(e) => setState((s) => ({ ...s, parentName: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="label">Approximate age</label>
                      <select
                        className="input"
                        value={state.parentAge}
                        onChange={(e) => setState((s) => ({ ...s, parentAge: e.target.value }))}
                      >
                        <option value="" disabled>Select…</option>
                        <option>55–64</option>
                        <option>65–74</option>
                        <option>75–84</option>
                        <option>85+</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="label">Living situation</label>
                      <div className="grid sm:grid-cols-3 gap-2">
                        {["Alone", "With spouse", "With other family"].map((opt) => (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => setState((s) => ({ ...s, parentLivingWith: opt }))}
                            className={cn(
                              "rounded-xl border px-4 py-3 text-sm transition",
                              state.parentLivingWith === opt
                                ? "border-teal-700 bg-teal-700 text-cream-50"
                                : "border-ink-100 bg-cream-50 text-ink-600 hover:border-teal-600/40",
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="card p-8 md:p-10">
                  <p className="text-ink-500">
                    Pick everything that resonates. There&rsquo;s no wrong answer — most families pick three or four.
                  </p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {concernsList.map((c) => {
                      const active = state.concerns.includes(c);
                      return (
                        <button
                          type="button"
                          key={c}
                          onClick={() => toggleConcern(c)}
                          className={cn(
                            "flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition",
                            active
                              ? "border-teal-700 bg-teal-700 text-cream-50"
                              : "border-ink-100 bg-cream-50 text-ink-600 hover:border-teal-600/40",
                          )}
                        >
                          <span>{c}</span>
                          {active && <Check className="h-4 w-4" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  {plans.map((p) => {
                    const selected = state.plan === p.id;
                    return (
                      <button
                        type="button"
                        key={p.id}
                        onClick={() => setState((s) => ({ ...s, plan: p.id as State["plan"] }))}
                        className={cn(
                          "w-full text-left rounded-3xl border p-6 transition",
                          selected
                            ? "border-teal-700 bg-cream-50 shadow-card"
                            : "border-ink-100 bg-cream-50 hover:border-teal-600/40",
                        )}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <span
                                className={cn(
                                  "flex h-5 w-5 items-center justify-center rounded-full border-2",
                                  selected ? "border-teal-700 bg-teal-700" : "border-ink-200",
                                )}
                              >
                                {selected && <Check className="h-3 w-3 text-cream-50" />}
                              </span>
                              <h3 className="font-display text-2xl text-teal-700">{p.name}</h3>
                              {p.recommended && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-saffron-400 px-2.5 py-0.5 text-[11px] font-medium text-ink-700">
                                  <Star className="h-3 w-3 fill-current" /> Most chosen
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-sm text-ink-500">{p.tagline}</p>
                            <ul className="mt-4 grid gap-1.5 text-sm sm:grid-cols-2">
                              {p.features.slice(0, 4).map((f) => (
                                <li key={f} className="flex items-start gap-2 text-ink-600">
                                  <Check className="mt-0.5 h-4 w-4 flex-none text-teal-600" />
                                  {f}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="text-right">
                            <div className="font-display text-3xl text-teal-700">
                              {formatINR(p.priceINR)}
                            </div>
                            <div className="text-xs text-ink-400">per month</div>
                            {p.priceUSD && (
                              <div className="mt-1 text-xs text-saffron-500">
                                or ${p.priceUSD}
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {step === 3 && (
                <div className="card p-8 md:p-10">
                  <p className="text-ink-500">
                    Last step. We use this to send you the discovery call invitation and the introduction video of your matched CM.
                  </p>
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="label">Your name</label>
                      <input
                        className="input"
                        value={state.yourName}
                        onChange={(e) => setState((s) => ({ ...s, yourName: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="label">You live in</label>
                      <input
                        className="input"
                        placeholder="Bengaluru / New Jersey / London…"
                        value={state.yourLocation}
                        onChange={(e) => setState((s) => ({ ...s, yourLocation: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="label">Email</label>
                      <input
                        className="input"
                        type="email"
                        value={state.yourEmail}
                        onChange={(e) => setState((s) => ({ ...s, yourEmail: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="label">Phone (with country code)</label>
                      <input
                        className="input"
                        type="tel"
                        placeholder="+91 / +1 / +44…"
                        value={state.yourPhone}
                        onChange={(e) => setState((s) => ({ ...s, yourPhone: e.target.value }))}
                      />
                    </div>
                  </div>
                  <p className="mt-6 text-xs text-ink-400">
                    By continuing you agree to a discovery call. No card needed today.
                  </p>
                </div>
              )}

              {step === 4 && (
                <div className="card p-8 md:p-12 text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                    <Heart className="h-7 w-7" />
                  </span>
                  <h2 className="mt-6 font-display text-display-md text-teal-700">
                    Welcome to Sukoon, {state.yourName.split(" ")[0] || "friend"}.
                  </h2>
                  <p className="mt-3 text-ink-500 max-w-md mx-auto">
                    We&rsquo;ll write to{" "}
                    <span className="font-medium text-ink-700">
                      {state.yourEmail || "you"}
                    </span>{" "}
                    within an hour to schedule your discovery call. The introduction video
                    of your matched Care Manager arrives within 48 hours.
                  </p>

                  <div className="mt-10 mx-auto max-w-md rounded-2xl border border-saffron-400/40 bg-saffron-50/60 p-6 text-left">
                    <p className="eyebrow">Your selections</p>
                    <ul className="mt-3 space-y-2 text-sm text-ink-600">
                      <li className="flex justify-between">
                        <span>City</span>
                        <span className="font-medium">{state.city || "Other"}</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Plan</span>
                        <span className="font-medium capitalize">{state.plan}</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Concerns</span>
                        <span className="font-medium text-right max-w-[60%]">
                          {state.concerns.length > 0
                            ? state.concerns.length + " selected"
                            : "Just exploring"}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <a href="/" className="btn-secondary">Back to home</a>
                    <a href="/resources" className="btn-primary">
                      Read while you wait <Sparkles className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Nav */}
          {step < 4 && (
            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={prev}
                disabled={step === 0}
                className={cn(
                  "btn-ghost",
                  step === 0 && "opacity-0 pointer-events-none",
                )}
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <div className="text-xs text-ink-400">
                Step {step + 1} of 4
              </div>
              <button
                type="button"
                onClick={next}
                disabled={!validateStep()}
                className={cn(
                  "btn-primary",
                  !validateStep() && "opacity-50 cursor-not-allowed",
                )}
              >
                {step === 3 ? "Submit" : "Continue"} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Stepper({ step }: { step: Step }) {
  const items = [
    { icon: Home, label: "Parents" },
    { icon: Heart, label: "Concerns" },
    { icon: Sparkles, label: "Plan" },
    { icon: User, label: "You" },
    { icon: Check, label: "Done" },
  ];
  return (
    <ol className="flex items-center gap-2 text-xs">
      {items.map((it, i) => {
        const Icon = it.icon;
        const active = i <= step;
        return (
          <li key={it.label} className="flex items-center gap-2">
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full transition",
                active ? "bg-teal-700 text-cream-50" : "bg-ink-100 text-ink-400",
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
            <span
              className={cn(
                "hidden sm:inline",
                active ? "text-teal-700 font-medium" : "text-ink-400",
              )}
            >
              {it.label}
            </span>
            {i < items.length - 1 && (
              <span
                className={cn(
                  "hidden sm:inline-block h-px w-6",
                  i < step ? "bg-teal-600" : "bg-ink-100",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
