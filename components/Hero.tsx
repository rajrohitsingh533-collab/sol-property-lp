'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { siteContent } from '@/lib/content';
import { useEnquiryModal } from './EnquiryModalProvider';
import { submitLead, type LeadPayload } from '@/lib/submitLead';

export default function Hero() {
  const router = useRouter();
  const { openModal } = useEnquiryModal();
  const { hero } = siteContent;
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    const payload: LeadPayload = {
      name: String(data.get('name') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      source: 'hero-quick-form',
    };
    if (!payload.name || !payload.phone || !payload.email) {
      setError('Please fill in all fields.');
      return;
    }
    setSubmitting(true);
    try {
      await submitLead(payload);
      router.push('/thank-you');
    } catch {
      setError('Something went wrong. Please try again.');
      setSubmitting(false);
    }
  }

  return (
    <section className="relative isolate overflow-hidden pb-28 pt-28 sm:pt-32 lg:pt-36">
      <Image
        src={hero.backgroundImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-charcoal/90 via-charcoal/70 to-charcoal/40"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-cream to-transparent"
        aria-hidden="true"
      />

      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-gold animate-fade-in">
              {hero.eyebrow}
            </p>
            <h1 className="mt-6 max-w-4xl font-display text-display-xl font-medium text-cream animate-fade-up">
              {hero.headline}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
              {hero.subcopy}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button type="button" onClick={openModal} className="btn-primary">
                {hero.primaryCta}
              </button>
              <a
                href="#film"
                className="inline-flex items-center gap-3 rounded-full border border-cream/30 px-6 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-cream transition hover:border-gold hover:text-gold"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold text-charcoal">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                {hero.secondaryCta}
              </a>
            </div>

            <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-cream/15 pt-8 sm:grid-cols-4">
              {siteContent.about.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.22em] text-cream/55">
                    {s.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-xl font-semibold text-cream">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: uplifted form card */}
          <div className="relative lg:col-span-5 lg:mt-20">
            <div className="relative">
              <div
                className="absolute -inset-3 -z-10 rounded-[28px] bg-gold/25 blur-2xl"
                aria-hidden="true"
              />
              <div className="overflow-hidden rounded-3xl bg-cream shadow-2xl shadow-charcoal/30 ring-1 ring-charcoal/5">
                <div className="h-1.5 w-full bg-gradient-to-r from-gold-300 via-gold to-gold-500" />
                <div className="px-7 pb-7 pt-6 sm:px-8 sm:pt-7">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                      Limited Release
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-charcoal">
                    Get Brochure &amp; Prices
                  </h2>
                  <p className="mt-1.5 text-sm text-charcoal/65">
                    A consultant responds within <span className="font-medium text-charcoal">24 hours</span>.
                  </p>
                  <form onSubmit={onSubmit} noValidate className="mt-6 space-y-3.5">
                    <input name="name" type="text" placeholder="Your name" required className="input-field" />
                    <input name="phone" type="tel" inputMode="tel" placeholder="Phone number" required className="input-field" />
                    <input name="email" type="email" placeholder="Email address" required className="input-field" />
                    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                    <button type="submit" disabled={submitting} className="btn-primary w-full">
                      {submitting ? 'Sending…' : 'Request Information'}
                    </button>
                  </form>
                  <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4 text-[11px] uppercase tracking-[0.2em] text-charcoal/55">
                    <span className="inline-flex items-center gap-1.5">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12z" />
                      </svg>
                      100% Confidential
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      Reply &lt; 24h
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
