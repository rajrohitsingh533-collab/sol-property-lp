'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { submitLead, type LeadPayload } from '@/lib/submitLead';

type Ctx = {
  openModal: () => void;
  closeModal: () => void;
};

const ModalCtx = createContext<Ctx | null>(null);

export function useEnquiryModal() {
  const ctx = useContext(ModalCtx);
  if (!ctx) throw new Error('useEnquiryModal must be used within EnquiryModalProvider');
  return ctx;
}

// Replace with your WhatsApp business number (digits only, no +/spaces).
const WHATSAPP_NUMBER = '971500000000';

function buildWhatsAppUrl(p: { name: string; phone: string; email: string; message: string }) {
  const lines = [
    `Hi SOL Properties, I'd like to know more about SOL Levante.`,
    ``,
    `Name: ${p.name}`,
    `Phone: ${p.phone}`,
    `Email: ${p.email}`,
  ];
  if (p.message) lines.push(`Message: ${p.message}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export default function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, closeModal]);

  useEffect(() => {
    if (open && dialogRef.current) {
      const input = dialogRef.current.querySelector<HTMLInputElement>('input[name="name"]');
      input?.focus();
    }
  }, [open]);

  const value = useMemo(() => ({ openModal, closeModal }), [openModal, closeModal]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    if (name.length < 2) next.name = 'Please enter your name.';
    if (!/^[+()\-\s\d]{7,}$/.test(phone)) next.phone = 'Please enter a valid phone.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const message = String(data.get('message') ?? '').trim();
    const payload: LeadPayload = {
      name,
      phone,
      email,
      message,
      source: 'popup-modal',
    };

    setSubmitting(true);
    try {
      await submitLead(payload);
    } catch {
      // best-effort
    }
    window.location.href = buildWhatsAppUrl({ name, phone, email, message });
  }

  return (
    <ModalCtx.Provider value={value}>
      {children}
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
          <button
            type="button"
            aria-label="Close enquiry form"
            onClick={closeModal}
            className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            className="relative w-full max-w-lg overflow-hidden rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={closeModal}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/15 bg-cream text-charcoal/70 transition hover:border-gold hover:text-gold"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div className="px-6 pt-8 sm:px-10">
              <p className="eyebrow">Enquire Now</p>
              <h2 id="enquiry-title" className="mt-3 font-display text-2xl font-semibold text-charcoal sm:text-3xl">
                Register Your Interest
              </h2>
              <p className="mt-2 text-sm text-charcoal/70">
                Receive availability, prices, and the full digital brochure within 24 hours.
              </p>
            </div>

            <form onSubmit={onSubmit} noValidate className="px-6 pb-8 pt-6 sm:px-10">
              <div className="space-y-4">
                <div>
                  <label htmlFor="m-name" className="sr-only">Name</label>
                  <input id="m-name" name="name" type="text" placeholder="Full name" className="input-field" aria-invalid={!!errors.name} />
                  {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="m-phone" className="sr-only">Phone</label>
                  <input id="m-phone" name="phone" type="tel" inputMode="tel" placeholder="Phone number" className="input-field" aria-invalid={!!errors.phone} />
                  {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="m-email" className="sr-only">Email</label>
                  <input id="m-email" name="email" type="email" placeholder="Email address" className="input-field" aria-invalid={!!errors.email} />
                  {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="m-message" className="sr-only">Message</label>
                  <textarea id="m-message" name="message" rows={3} placeholder="Anything specific you’re looking for? (optional)" className="input-field resize-y" />
                </div>
                {errors.form && <p className="text-sm text-red-600">{errors.form}</p>}
                <button type="submit" disabled={submitting} className="btn-primary w-full">
                  {submitting ? 'Sending…' : 'Submit & Continue on WhatsApp'}
                </button>
                <p className="text-center text-[11px] uppercase tracking-[0.2em] text-charcoal/45">
                  We respect your privacy.
                </p>
              </div>
            </form>
          </div>
        </div>
      )}
    </ModalCtx.Provider>
  );
}
