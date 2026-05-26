"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Check, AlertCircle, type LucideIcon } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";

interface FormState {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  topic: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handle = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const next: typeof errors = {};
    if (form.name.trim().length < 2) next.name = "Please share your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "A valid email helps us reply.";
    if (form.phone && form.phone.replace(/\D/g, "").length < 8) next.phone = "Looks too short.";
    if (!form.topic) next.topic = "Pick a topic so we can route this faster.";
    if (form.message.trim().length < 10) next.message = "A line or two more, please.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            A real human{" "}
            <span className="italic text-saffron-500">replies</span> within a working day.
          </>
        }
        description="Whether you&rsquo;re considering Sukoon, comparing plans, or in the middle of a difficult day — we&rsquo;d love to hear from you."
      />

      <section className="container py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Channels */}
          <div className="lg:col-span-4 space-y-4">
            <ChannelCard
              icon={Phone}
              title="Phone, 24×7"
              detail="1800-SUKOON"
              note="Indian emergency line — pick up in &lt;2 rings"
              href="tel:+911800SUKOON"
            />
            <ChannelCard
              icon={Phone}
              title="NRI hotline"
              detail="+1 800 555 0149"
              note="US, UK, Canada, Australia · timezone-aware callback"
              href="tel:+18005550149"
            />
            <ChannelCard
              icon={Mail}
              title="Email"
              detail="hello@sukoon.care"
              note="Replied to within one working day, always"
              href="mailto:hello@sukoon.care"
            />
            <ChannelCard
              icon={MapPin}
              title="Visit"
              detail="Patna · Lucknow · Varanasi"
              note="Or visit our HQ in Bengaluru — by appointment"
            />
            <ChannelCard
              icon={Clock}
              title="Office hours"
              detail="Mon–Sat · 9 am to 8 pm IST"
              note="Care Managers respond outside hours, of course"
            />
          </div>

          {/* Form */}
          <div className="lg:col-span-8">
            <div className="card p-8 md:p-10">
              {submitted ? (
                <Reveal>
                  <div className="text-center py-12">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                      <Check className="h-7 w-7" />
                    </span>
                    <h2 className="mt-6 font-display text-3xl text-teal-700">
                      Thank you, {form.name.split(" ")[0]}.
                    </h2>
                    <p className="mt-3 text-ink-500 max-w-md mx-auto">
                      Your message reached us. A real person will write back to{" "}
                      <span className="font-medium text-ink-700">{form.email}</span>{" "}
                      within one working day. If it&rsquo;s urgent, please call{" "}
                      <a href="tel:+911800SUKOON" className="link">1800-SUKOON</a>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(initial);
                        setSubmitted(false);
                      }}
                      className="btn-secondary mt-8"
                    >
                      Send another message
                    </button>
                  </div>
                </Reveal>
              ) : (
                <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                  <h2 className="sm:col-span-2 font-display text-display-md text-teal-700">
                    Tell us what brings you here
                  </h2>
                  <Field id="name" label="Your name" error={errors.name}>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={handle("name")}
                      className="input"
                      placeholder="Priya Sharma"
                      autoComplete="name"
                    />
                  </Field>
                  <Field id="email" label="Email" error={errors.email}>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={handle("email")}
                      className="input"
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </Field>
                  <Field id="phone" label="Phone (optional)" error={errors.phone}>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handle("phone")}
                      className="input"
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                    />
                  </Field>
                  <Field id="topic" label="What can we help with?" error={errors.topic}>
                    <select
                      id="topic"
                      value={form.topic}
                      onChange={handle("topic")}
                      className="input"
                    >
                      <option value="" disabled>Choose a topic…</option>
                      <option>I&rsquo;m considering Sukoon for my parents</option>
                      <option>I have NRI/diaspora questions</option>
                      <option>I&rsquo;m exploring corporate / B2B</option>
                      <option>I want to apply as a Care Manager</option>
                      <option>I&rsquo;m a partner / pharmacy / hospital</option>
                      <option>Press, partnerships, other</option>
                    </select>
                  </Field>
                  <Field id="message" label="Your message" error={errors.message} className="sm:col-span-2">
                    <textarea
                      id="message"
                      rows={6}
                      value={form.message}
                      onChange={handle("message")}
                      className="input resize-y"
                      placeholder="Where are your parents? What worries you most? We listen first."
                    />
                  </Field>
                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-ink-400 max-w-sm">
                      We never sell or share your details. Read our{" "}
                      <a href="/privacy" className="link">privacy promise</a>.
                    </p>
                    <button type="submit" className="btn-primary">
                      Send message <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ChannelCard({
  icon: Icon,
  title,
  detail,
  note,
  href,
}: {
  icon: LucideIcon;
  title: string;
  detail: string;
  note: string;
  href?: string;
}) {
  const Tag = href ? "a" : "div";
  return (
    <Tag
      href={href}
      className="card p-5 flex items-start gap-4 hover:border-teal-600/40 transition group"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
        <Icon className="h-5 w-5" strokeWidth={1.7} />
      </span>
      <div>
        <p className="text-xs uppercase tracking-widest text-saffron-500">{title}</p>
        <p className="mt-1 font-display text-base text-teal-700 group-hover:text-saffron-500 transition">
          {detail}
        </p>
        <p className="mt-1 text-xs text-ink-500" dangerouslySetInnerHTML={{ __html: note }} />
      </div>
    </Tag>
  );
}

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-red-600">
          <AlertCircle className="h-3 w-3" />
          {error}
        </p>
      )}
    </div>
  );
}
