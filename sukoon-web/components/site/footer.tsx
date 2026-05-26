"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Mail, MapPin, Phone, ArrowRight, Check } from "lucide-react";

function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}
function Linkedin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 11v6M8 8v.01M12 17v-4a2 2 0 1 1 4 0v4M12 11v6" />
    </svg>
  );
}
function Youtube({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="2.5" y="6" width="19" height="12" rx="3" />
      <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="relative mt-24 overflow-hidden bg-teal-700 text-cream-100">
      {/* Decorative motif */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-saffron-400/70 to-transparent" />
      <div className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-saffron-400/8 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-0 h-[360px] w-[360px] rounded-full bg-teal-400/10 blur-3xl" />

      <div className="container relative py-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo variant="light" />
            <p className="mt-6 max-w-md text-cream-200/80 leading-relaxed">
              Sukoon places a trained Care Manager in your parents&rsquo; city — a real
              human who visits, coordinates, and reports back. So the distance
              never feels so far.
            </p>

            <form
              className="mt-8"
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setSubmitted(true);
              }}
            >
              <label className="block text-xs uppercase tracking-[0.22em] text-saffron-200 mb-2">
                Letters from Sukoon — once a month
              </label>
              <div className="flex max-w-sm gap-2 rounded-full border border-cream-100/15 bg-teal-800/40 p-1.5 backdrop-blur">
                <input
                  type="email"
                  required
                  placeholder="you@home.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={submitted}
                  className="flex-1 bg-transparent px-4 py-2 text-sm text-cream-50 placeholder:text-cream-200/40 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={submitted}
                  className="inline-flex items-center gap-1 rounded-full bg-saffron-400 px-4 py-2 text-sm font-medium text-ink-700 hover:bg-saffron-300 transition disabled:opacity-80"
                >
                  {submitted ? (
                    <>
                      <Check className="h-4 w-4" /> Subscribed
                    </>
                  ) : (
                    <>
                      Subscribe <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-xs text-cream-200/50">
                Stories from the field. Caregiver tips. No spam, promise.
              </p>
            </form>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-saffron-200">
                Care
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <FootLink href="/how-it-works">How it works</FootLink>
                <FootLink href="/services">Services</FootLink>
                <FootLink href="/pricing">Pricing</FootLink>
                <FootLink href="/care-managers">Care Managers</FootLink>
                <FootLink href="/cities">Cities we serve</FootLink>
                <FootLink href="/crisis-playbook">Crisis playbook</FootLink>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-saffron-200">
                For you
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <FootLink href="/nri">NRIs &amp; diaspora</FootLink>
                <FootLink href="/corporates">Corporates</FootLink>
                <FootLink href="/get-started">Get started</FootLink>
                <FootLink href="/care-managers#join">Join as a CM</FootLink>
                <FootLink href="/resources">Resources</FootLink>
                <FootLink href="/faq">FAQ</FootLink>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-saffron-200">
                Sukoon
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <FootLink href="/about">About us</FootLink>
                <FootLink href="/contact">Contact</FootLink>
                <FootLink href="/privacy">Privacy</FootLink>
                <FootLink href="/terms">Terms</FootLink>
              </ul>

              <div className="mt-6 flex gap-2">
                <SocialLink href="https://instagram.com" label="Instagram">
                  <Instagram className="h-4 w-4" />
                </SocialLink>
                <SocialLink href="https://linkedin.com" label="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </SocialLink>
                <SocialLink href="https://youtube.com" label="YouTube">
                  <Youtube className="h-4 w-4" />
                </SocialLink>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-cream-100/10 pt-8 text-sm text-cream-200/70 md:grid-cols-3">
          <a
            href="tel:+911800SUKOON"
            className="inline-flex items-center gap-2 hover:text-cream-50"
          >
            <Phone className="h-4 w-4 text-saffron-200" /> 1800-SUKOON · 24×7
          </a>
          <a
            href="mailto:hello@sukoon.care"
            className="inline-flex items-center gap-2 hover:text-cream-50"
          >
            <Mail className="h-4 w-4 text-saffron-200" /> hello@sukoon.care
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-saffron-200" />
            HQ in Bengaluru · Field offices in Patna, Lucknow, Varanasi
          </span>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-cream-100/10 pt-6 text-xs text-cream-200/50 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} Sukoon Care Pvt. Ltd. Made with care
            in India.
          </p>
          <p className="font-devanagari text-cream-200/70">सुकून — आपके अपनों के पास, हम।</p>
        </div>
      </div>
    </footer>
  );
}

function FootLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-cream-200/80 hover:text-cream-50 transition"
      >
        {children}
      </Link>
    </li>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream-100/15 bg-teal-800/40 text-cream-100 hover:border-saffron-300 hover:bg-saffron-400 hover:text-ink-700 transition"
    >
      {children}
    </a>
  );
}
