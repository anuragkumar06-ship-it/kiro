import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden gradient-warm">
      <div className="container py-32 text-center">
        <LogoMark className="mx-auto h-16 w-auto opacity-60" />
        <p className="mt-8 eyebrow">404</p>
        <h1 className="mt-3 font-display text-display-lg text-teal-700 text-balance max-w-2xl mx-auto">
          We can&rsquo;t find that page —{" "}
          <span className="italic text-saffron-500">but we can find a Care Manager.</span>
        </h1>
        <p className="mt-5 mx-auto max-w-md text-ink-500">
          The link you followed may be broken, or the page may have moved.
          Let&rsquo;s get you back home.
        </p>
        <Link href="/" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </section>
  );
}
