'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { siteContent } from '@/lib/content';
import Reveal from './Reveal';
import { submitLead, type LeadPayload } from '@/lib/submitLead';
import PhoneInput from './PhoneInput';
import Recaptcha from './Recaptcha';

const BEDROOM_OPTIONS = [
  'STUDIO',
  '1 BEDROOM',
  '1 BEDROOM + Study',
  '2 BEDROOM + Study',
  '3 BEDROOM',
] as const;

const ROLE_OPTIONS = ['Buyer', 'Broker'] as const;

const REQUIRED_MSG = 'Please fill out this field.';

export default function ContactSection() {
  const router = useRouter();
  const { contact } = siteContent;
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [captcha, setCaptcha] = useState('');

  function validate(data: FormData) {
    const next: Record<string, string> = {};
    if (!String(data.get('name') ?? '').trim()) next.name = REQUIRED_MSG;
    if (!String(data.get('email') ?? '').trim()) next.email = REQUIRED_MSG;
    if (!String(data.get('phone') ?? '').trim()) next.phone = REQUIRED_MSG;
    if (!String(data.get('bedrooms') ?? '').trim()) next.bedrooms = REQUIRED_MSG;
    if (!String(data.get('role') ?? '').trim()) next.role = REQUIRED_MSG;
    if (!captcha) next.captcha = 'Please confirm you are not a robot.';
    return next;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const v = validate(data);
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    const payload: LeadPayload = {
      name: String(data.get('name')),
      email: String(data.get('email')),
      phone: String(data.get('phone')),
      bedrooms: String(data.get('bedrooms')),
      role: String(data.get('role')),
      recaptchaToken: captcha,
      source: 'footer-contact',
    };

    setSubmitting(true);
    try {
      await submitLead(payload);
      router.push('/thank-you');
    } catch {
      setErrors({ form: 'Something went wrong. Please try again.' });
      setSubmitting(false);
    }
  }

  const inputBase =
    'w-full rounded-md border bg-cream/[0.06] px-4 py-3 text-sm text-cream placeholder:text-cream/40 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20';
  const inputOk = 'border-cream/15';
  const inputErr = 'border-red-400/60';
  const selectBase = inputBase + ' appearance-none pr-10';

  return (
    <section id="contact" className="relative section bg-charcoal text-cream">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x">
        <div className="mx-auto max-w-xl text-center">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{contact.eyebrow}</p>
            <h2 className="mt-4 font-display text-display-md font-medium">{contact.heading}</h2>
            <p className="mt-4 text-sm leading-relaxed text-cream/70 sm:text-base">
              {contact.description}
            </p>
          </Reveal>
        </div>

        <Reveal>
          <form
            onSubmit={onSubmit}
            noValidate
            className="mx-auto mt-12 w-full max-w-md space-y-4"
          >
            {/* Full Name */}
            <div>
              <input
                id="c-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Full Name"
                className={`${inputBase} ${errors.name ? inputErr : inputOk}`}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'err-name' : undefined}
              />
              {errors.name && <p id="err-name" className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
            </div>

            {/* Email Address */}
            <div>
              <input
                id="c-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email Address"
                className={`${inputBase} ${errors.email ? inputErr : inputOk}`}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'err-email' : undefined}
              />
              {errors.email && <p id="err-email" className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
            </div>

            {/* Phone with country code */}
            <div>
              <PhoneInput name="phone" invalid={!!errors.phone} placeholder="Phone number" />
              {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
            </div>

            {/* Bedrooms */}
            <div>
              <div className="relative">
                <select
                  id="c-bedrooms"
                  name="bedrooms"
                  defaultValue=""
                  className={`${selectBase} ${errors.bedrooms ? inputErr : inputOk}`}
                  aria-invalid={!!errors.bedrooms}
                  aria-describedby={errors.bedrooms ? 'err-bedrooms' : undefined}
                >
                  <option value="" disabled className="bg-charcoal text-cream/60">
                    How many bedrooms are you interested in?
                  </option>
                  {BEDROOM_OPTIONS.map((b) => (
                    <option key={b} value={b} className="bg-charcoal text-cream">
                      {b}
                    </option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-cream/55"
                  width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
              {errors.bedrooms && (
                <p id="err-bedrooms" className="mt-1.5 text-xs text-red-400">{errors.bedrooms}</p>
              )}
            </div>

            {/* Buyer or Broker */}
            <div>
              <div className="relative">
                <select
                  id="c-role"
                  name="role"
                  defaultValue=""
                  className={`${selectBase} ${errors.role ? inputErr : inputOk}`}
                  aria-invalid={!!errors.role}
                  aria-describedby={errors.role ? 'err-role' : undefined}
                >
                  <option value="" disabled className="bg-charcoal text-cream/60">
                    Are you a buyer or a broker?
                  </option>
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r} value={r} className="bg-charcoal text-cream">
                      {r}
                    </option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-cream/55"
                  width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
              {errors.role && (
                <p id="err-role" className="mt-1.5 text-xs text-red-400">{errors.role}</p>
              )}
            </div>

            {/* reCAPTCHA */}
            <div className="pt-2">
              <Recaptcha onChange={setCaptcha} invalid={!!errors.captcha} />
              {errors.captcha && (
                <p className="mt-2 text-center text-xs text-red-400">{errors.captcha}</p>
              )}
            </div>

            {errors.form && <p className="text-center text-sm text-red-400">{errors.form}</p>}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-md bg-cream/5 px-7 py-4 text-sm font-medium uppercase tracking-[0.2em] text-cream ring-1 ring-cream/15 transition hover:bg-cream/10 hover:ring-gold/60 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Sending…' : 'Submit'}
            </button>

            <p className="text-center text-[11px] uppercase tracking-[0.22em] text-cream/40">
              By submitting, you agree to be contacted by SOL Properties.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
