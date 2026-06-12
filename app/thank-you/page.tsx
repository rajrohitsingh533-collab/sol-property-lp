import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Thank You',
  description:
    'Thanks for your enquiry. A SOL Properties consultant will be in touch shortly with availability and pricing.',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-cream px-5 py-20">
      <div
        className="absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 bottom-10 -z-10 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-xl text-center">
        <Link href="/" className="inline-flex items-center justify-center gap-3">
          <Image
            src="/images/logo-sol-properties.webp"
            alt="SOL Properties"
            width={56}
            height={56}
            className="h-12 w-12"
          />
        </Link>

        <span className="mt-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </span>

        <p className="eyebrow mt-8">Confirmed</p>
        <h1 className="mt-4 font-display text-display-lg font-medium text-charcoal">
          Thank you — we’ll be in touch.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-charcoal/70">
          Your enquiry has been received. A SOL Properties consultant will reach out within 24 hours
          with availability, pricing, and the full digital brochure for <strong>SOL Levante</strong>.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <a href="mailto:sales@solproperties.ae" className="btn-outline">
            Email Us Directly
          </a>
        </div>

        <p className="mt-12 text-xs uppercase tracking-[0.25em] text-charcoal/45">
          Jumeirah Village Triangle · Dubai
        </p>
      </div>
    </main>
  );
}
