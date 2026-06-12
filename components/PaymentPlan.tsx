'use client';

import { siteContent } from '@/lib/content';
import Reveal from './Reveal';
import { useEnquiryModal } from './EnquiryModalProvider';

export default function PaymentPlan() {
  const { paymentPlan } = siteContent;
  const { openModal } = useEnquiryModal();

  return (
    <section id="payment-plan" className="relative overflow-hidden bg-cream py-16 sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute -right-32 top-20 -z-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-20 -z-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow">{paymentPlan.eyebrow}</p>
            <h2 className="mt-4 font-display text-display-md font-medium text-charcoal">
              {paymentPlan.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/65 sm:text-base">
              {paymentPlan.intro}
            </p>
          </Reveal>
        </div>

        {/* Horizontal zig-zag timeline (lg+) */}
        <div className="relative mx-auto mt-16 hidden max-w-6xl lg:block">
          <div className="relative grid grid-cols-7 gap-3">
            {/* Center horizontal rail */}
            <span
              className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-gold/0 via-gold/60 to-gold/0"
              aria-hidden="true"
            />

            {paymentPlan.rows.map((row, i) => {
              const above = i % 2 === 0;
              const isFinal = i === paymentPlan.rows.length - 1;
              return (
                <Reveal key={row.milestone} delay={i * 70}>
                  <div className="relative flex h-[460px] flex-col items-center">
                    {/* Card slot */}
                    <div
                      className={`flex w-full ${
                        above ? 'items-end pb-10' : 'order-2 items-start pt-10'
                      } h-1/2`}
                    >
                      <article
                        className={`relative w-full overflow-hidden rounded-2xl border bg-white p-5 shadow-xl shadow-charcoal/[0.06] transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-charcoal/[0.1] ${
                          isFinal ? 'border-gold/70' : 'border-charcoal/10'
                        }`}
                      >
                        <span
                          className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-gold-300 via-gold to-gold-500"
                          aria-hidden="true"
                        />
                        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-charcoal/55">
                          Step {String(i + 1).padStart(2, '0')}
                        </p>
                        <p className="mt-2 font-display text-5xl font-semibold leading-none text-gold">
                          {row.percent}
                        </p>
                        <h3 className="mt-3 text-sm font-semibold leading-tight text-charcoal">
                          {row.milestone}
                        </h3>
                        <p className="mt-1 text-xs leading-snug text-charcoal/60">{row.timing}</p>
                        {isFinal && (
                          <span className="absolute right-3 top-3 rounded-full bg-gold px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.22em] text-charcoal">
                            Handover
                          </span>
                        )}
                      </article>
                    </div>

                    {/* Vertical connector */}
                    <span
                      className={`pointer-events-none absolute left-1/2 h-10 w-px -translate-x-1/2 bg-gold/40 ${
                        above ? 'top-1/2 -translate-y-full' : 'top-1/2'
                      }`}
                      aria-hidden="true"
                    />

                    {/* Center diamond marker on the rail */}
                    <span
                      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${
                        above ? 'order-3' : 'order-1'
                      }`}
                      aria-hidden="true"
                    >
                      <span className="relative block">
                        <span
                          className={`block h-4 w-4 rotate-45 ring-4 ring-cream ${
                            isFinal ? 'bg-gold' : 'bg-charcoal'
                          }`}
                        />
                        <span
                          className={`absolute inset-0 m-auto block h-1.5 w-1.5 rotate-45 ${
                            isFinal ? 'bg-cream' : 'bg-gold'
                          }`}
                        />
                      </span>
                    </span>

                    {/* Filler half so card alignment works */}
                    <div className="h-1/2" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Mobile / tablet: compact vertical zig-zag */}
        <div className="relative mx-auto mt-14 max-w-xl lg:hidden">
          <span
            className="pointer-events-none absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-gold/0 via-gold/60 to-gold/0"
            aria-hidden="true"
          />
          <ol className="space-y-5">
            {paymentPlan.rows.map((row, i) => {
              const isFinal = i === paymentPlan.rows.length - 1;
              return (
                <Reveal key={row.milestone} delay={i * 50}>
                  <li className="relative pl-14">
                    <span className="absolute left-5 top-6 -translate-x-1/2" aria-hidden="true">
                      <span className="relative block">
                        <span
                          className={`block h-3.5 w-3.5 rotate-45 ring-4 ring-cream ${
                            isFinal ? 'bg-gold' : 'bg-charcoal'
                          }`}
                        />
                        <span
                          className={`absolute inset-0 m-auto block h-1.5 w-1.5 rotate-45 ${
                            isFinal ? 'bg-cream' : 'bg-gold'
                          }`}
                        />
                      </span>
                    </span>
                    <article
                      className={`relative overflow-hidden rounded-2xl border bg-white p-5 shadow-md shadow-charcoal/[0.04] ${
                        isFinal ? 'border-gold/60' : 'border-charcoal/10'
                      }`}
                    >
                      <span
                        className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-gold-300 via-gold to-gold-500"
                        aria-hidden="true"
                      />
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-4xl font-semibold leading-none text-gold">
                          {row.percent}
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-charcoal/55">
                          Step {String(i + 1).padStart(2, '0')}
                        </span>
                        {isFinal && (
                          <span className="ml-auto rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-600">
                            Handover
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2.5 text-base font-semibold text-charcoal">{row.milestone}</h3>
                      <p className="mt-1 text-xs text-charcoal/60">{row.timing}</p>
                    </article>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal delay={120}>
          <div className="mx-auto mt-14 flex max-w-2xl flex-col items-center gap-3 text-center">
            <button type="button" onClick={openModal} className="btn-primary">
              Get Guidance from Our Experts
            </button>
            <p className="text-xs text-charcoal/50">
              Plans subject to terms and conditions. Speak with our consultants for current availability.
            </p>
          </div>
        </Reveal>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-cream"
        aria-hidden="true"
      />
    </section>
  );
}
