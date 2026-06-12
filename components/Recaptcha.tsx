'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    grecaptcha?: {
      render: (
        el: HTMLElement,
        opts: {
          sitekey: string;
          theme?: 'light' | 'dark';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
      getResponse: (widgetId?: number) => string;
    };
    onSolRecaptchaLoad?: () => void;
  }
}

type Props = {
  onChange: (token: string) => void;
  invalid?: boolean;
};

export default function Recaptcha({ onChange, invalid }: Props) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  // If a real production site key is provided, render the real Google widget.
  if (siteKey) {
    return <RealRecaptcha siteKey={siteKey} onChange={onChange} invalid={invalid} />;
  }

  // Otherwise render a clean visual stand-in (no Google "for testing only" banner).
  return <StubCheckbox onChange={onChange} invalid={invalid} />;
}

function RealRecaptcha({ siteKey, onChange, invalid }: { siteKey: string; onChange: (t: string) => void; invalid?: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const widgetId = useRef<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    window.onSolRecaptchaLoad = () => setLoaded(true);
    if (window.grecaptcha?.render) setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded || !ref.current || widgetId.current !== null || !window.grecaptcha) return;
    widgetId.current = window.grecaptcha.render(ref.current, {
      sitekey: siteKey,
      theme: 'dark',
      callback: (token: string) => onChange(token),
      'expired-callback': () => onChange(''),
    });
  }, [loaded, siteKey, onChange]);

  return (
    <>
      <Script
        src="https://www.google.com/recaptcha/api.js?onload=onSolRecaptchaLoad&render=explicit"
        strategy="afterInteractive"
      />
      <div className="flex justify-center">
        <div ref={ref} className={`rounded-md ${invalid ? 'ring-2 ring-red-400/60' : ''}`} />
      </div>
    </>
  );
}

function StubCheckbox({ onChange, invalid }: { onChange: (t: string) => void; invalid?: boolean }) {
  const [state, setState] = useState<'idle' | 'verifying' | 'verified'>('idle');

  function toggle() {
    if (state === 'verified') {
      setState('idle');
      onChange('');
      return;
    }
    setState('verifying');
    window.setTimeout(() => {
      setState('verified');
      onChange('stub-verified-' + Date.now());
    }, 600);
  }

  return (
    <div className="flex justify-center">
      <div
        className={`flex w-[300px] items-center justify-between rounded-md border bg-charcoal/70 px-4 py-3 shadow-inner ${
          invalid ? 'border-red-400/60' : 'border-cream/15'
        }`}
      >
        <label className="flex cursor-pointer items-center gap-3 text-sm text-cream/90">
          <span
            onClick={toggle}
            role="checkbox"
            aria-checked={state === 'verified'}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                toggle();
              }
            }}
            className={`flex h-6 w-6 items-center justify-center rounded-sm border bg-charcoal transition ${
              state === 'verified' ? 'border-gold' : 'border-cream/30 hover:border-gold/60'
            }`}
          >
            {state === 'verifying' && (
              <svg className="h-4 w-4 animate-spin text-cream/70" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeDasharray="40" strokeDashoffset="20" strokeLinecap="round" />
              </svg>
            )}
            {state === 'verified' && (
              <svg className="h-4 w-4 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5L20 7" />
              </svg>
            )}
          </span>
          <span className="select-none">I'm not a robot</span>
        </label>

        <div className="flex flex-col items-center gap-0.5 text-[10px] leading-none text-cream/55">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold/80">
            <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
            <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="uppercase tracking-[0.15em]">Verify</span>
        </div>
      </div>
    </div>
  );
}
