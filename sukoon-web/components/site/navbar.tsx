"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X, ChevronDown } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

const NAV: Array<{
  label: string;
  href?: string;
  children?: Array<{ label: string; href: string; description?: string }>;
}> = [
  {
    label: "Care",
    children: [
      { label: "How it works", href: "/how-it-works", description: "From signup to your first visit" },
      { label: "Our services", href: "/services", description: "What your Care Manager does each month" },
      { label: "Care Managers", href: "/care-managers", description: "Meet the people behind Sukoon" },
      { label: "Crisis playbook", href: "/crisis-playbook", description: "How we respond when minutes matter" },
    ],
  },
  {
    label: "For you",
    children: [
      { label: "Families in India", href: "/", description: "If your parents are a flight away" },
      { label: "NRIs & diaspora", href: "/nri", description: "Care that bridges time zones" },
      { label: "Corporates", href: "/corporates", description: "Eldercare as an employee benefit" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Cities", href: "/cities" },
  { label: "Stories", href: "/resources" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-cream-50/85 backdrop-blur-md shadow-[0_1px_0_rgba(20,16,10,0.06)]"
          : "bg-cream-50/0"
      )}
    >
      {/* Top notice strip */}
      <div className="hidden md:block border-b border-ink-100/60 bg-teal-700 text-cream-50">
        <div className="container flex h-9 items-center justify-between text-xs">
          <p className="tracking-wide">
            <span className="font-medium">Now serving Patna, Lucknow & Varanasi</span>
            <span className="mx-3 text-cream-200/50">·</span>
            <span className="text-cream-200/80">Bhopal, Indore, Kanpur & Jaipur launching this year</span>
          </p>
          <a href="tel:+911800SUKOON" className="inline-flex items-center gap-1.5 hover:text-saffron-200 transition">
            <Phone className="h-3 w-3" /> 1800-SUKOON (24×7 emergency line)
          </a>
        </div>
      </div>

      <nav className="container flex h-20 items-center justify-between">
        <Link href="/" aria-label="Sukoon home" className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => {
            if (item.children) {
              const isOpen = activeDropdown === item.label;
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm text-ink-600 hover:text-teal-700 hover:bg-teal-50/60 transition"
                    onClick={() => setActiveDropdown(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2">
                      <div className="w-80 rounded-2xl border border-ink-100/70 bg-cream-50 p-2 shadow-card animate-fade-in">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-xl px-3 py-2.5 hover:bg-teal-50/70 transition group"
                          >
                            <div className="font-medium text-teal-700 group-hover:text-teal-800">
                              {child.label}
                            </div>
                            {child.description && (
                              <div className="mt-0.5 text-xs text-ink-400">
                                {child.description}
                              </div>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            }
            const active = pathname === item.href;
            return (
              <li key={item.label}>
                <Link
                  href={item.href!}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm transition",
                    active
                      ? "text-teal-700 bg-teal-50/80"
                      : "text-ink-600 hover:text-teal-700 hover:bg-teal-50/60"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <Link href="/contact" className="text-sm text-ink-600 hover:text-teal-700 transition">
            Contact
          </Link>
          <Link href="/get-started" className="btn-primary">
            Get started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-100 text-teal-700"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden fixed inset-0 top-20 z-40 bg-cream-50 overflow-y-auto animate-fade-in">
          <div className="container py-6">
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => (
                <li key={item.label} className="border-b border-ink-100/70 py-2">
                  {item.children ? (
                    <details className="group">
                      <summary className="flex cursor-pointer items-center justify-between py-2 font-display text-xl text-teal-700">
                        {item.label}
                        <ChevronDown className="h-5 w-5 transition group-open:rotate-180" />
                      </summary>
                      <div className="pb-3 pl-1 pt-1 flex flex-col gap-1">
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            className="rounded-lg px-2 py-2 text-ink-600 hover:bg-teal-50/60"
                          >
                            {c.label}
                            {c.description && (
                              <div className="text-xs text-ink-400">{c.description}</div>
                            )}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link
                      href={item.href!}
                      className="block py-3 font-display text-xl text-teal-700"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              <li className="py-3">
                <Link href="/contact" className="block py-2 text-ink-600">
                  Contact
                </Link>
              </li>
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/get-started" className="btn-primary btn-lg justify-center">
                Get started
              </Link>
              <a
                href="tel:+911800SUKOON"
                className="btn-secondary btn-lg justify-center"
              >
                <Phone className="h-4 w-4" /> Call 1800-SUKOON
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
