'use client';

import { useEffect, useRef, useState } from 'react';

type Country = { code: string; flag: string; name: string; dial: string };

const COUNTRIES: Country[] = [
  { code: 'AE', flag: '🇦🇪', name: 'United Arab Emirates', dial: '+971' },
  { code: 'SA', flag: '🇸🇦', name: 'Saudi Arabia', dial: '+966' },
  { code: 'QA', flag: '🇶🇦', name: 'Qatar', dial: '+974' },
  { code: 'KW', flag: '🇰🇼', name: 'Kuwait', dial: '+965' },
  { code: 'BH', flag: '🇧🇭', name: 'Bahrain', dial: '+973' },
  { code: 'OM', flag: '🇴🇲', name: 'Oman', dial: '+968' },
  { code: 'IN', flag: '🇮🇳', name: 'India', dial: '+91' },
  { code: 'PK', flag: '🇵🇰', name: 'Pakistan', dial: '+92' },
  { code: 'BD', flag: '🇧🇩', name: 'Bangladesh', dial: '+880' },
  { code: 'EG', flag: '🇪🇬', name: 'Egypt', dial: '+20' },
  { code: 'JO', flag: '🇯🇴', name: 'Jordan', dial: '+962' },
  { code: 'LB', flag: '🇱🇧', name: 'Lebanon', dial: '+961' },
  { code: 'TR', flag: '🇹🇷', name: 'Turkey', dial: '+90' },
  { code: 'GB', flag: '🇬🇧', name: 'United Kingdom', dial: '+44' },
  { code: 'US', flag: '🇺🇸', name: 'United States', dial: '+1' },
  { code: 'CA', flag: '🇨🇦', name: 'Canada', dial: '+1' },
  { code: 'AU', flag: '🇦🇺', name: 'Australia', dial: '+61' },
  { code: 'DE', flag: '🇩🇪', name: 'Germany', dial: '+49' },
  { code: 'FR', flag: '🇫🇷', name: 'France', dial: '+33' },
  { code: 'IT', flag: '🇮🇹', name: 'Italy', dial: '+39' },
  { code: 'ES', flag: '🇪🇸', name: 'Spain', dial: '+34' },
  { code: 'NL', flag: '🇳🇱', name: 'Netherlands', dial: '+31' },
  { code: 'CH', flag: '🇨🇭', name: 'Switzerland', dial: '+41' },
  { code: 'RU', flag: '🇷🇺', name: 'Russia', dial: '+7' },
  { code: 'CN', flag: '🇨🇳', name: 'China', dial: '+86' },
  { code: 'JP', flag: '🇯🇵', name: 'Japan', dial: '+81' },
  { code: 'KR', flag: '🇰🇷', name: 'South Korea', dial: '+82' },
  { code: 'SG', flag: '🇸🇬', name: 'Singapore', dial: '+65' },
  { code: 'MY', flag: '🇲🇾', name: 'Malaysia', dial: '+60' },
  { code: 'ZA', flag: '🇿🇦', name: 'South Africa', dial: '+27' },
];

type Props = {
  name: string;
  invalid?: boolean;
  placeholder?: string;
};

export default function PhoneInput({ name, invalid, placeholder = 'Phone number' }: Props) {
  const [country, setCountry] = useState<Country>(COUNTRIES[0]);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [phone, setPhone] = useState('');
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const filtered = query
    ? COUNTRIES.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.dial.includes(query) ||
          c.code.toLowerCase().includes(query.toLowerCase())
      )
    : COUNTRIES;

  const submitValue = phone ? `${country.dial} ${phone}` : '';

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name={name} value={submitValue} />
      <div
        className={`flex items-stretch overflow-hidden rounded-md border bg-cream/[0.06] transition focus-within:border-gold ${
          invalid ? 'border-red-400/60' : 'border-cream/15'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="flex items-center gap-1.5 border-r border-cream/10 px-3 text-sm text-cream/90 transition hover:bg-cream/[0.04]"
        >
          <span className="text-base leading-none">{country.flag}</span>
          <span className="font-medium">{country.dial}</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-cream/55">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        <input
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/[^\d\s\-()]/g, ''))}
          placeholder={placeholder}
          autoComplete="tel-national"
          className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
          aria-invalid={invalid || undefined}
        />
      </div>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-72 overflow-hidden rounded-md border border-cream/15 bg-charcoal shadow-2xl"
        >
          <div className="border-b border-cream/10 p-2">
            <input
              type="text"
              autoFocus
              placeholder="Search country..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-sm border border-cream/10 bg-cream/[0.06] px-2.5 py-1.5 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
            />
          </div>
          <ul className="max-h-56 overflow-y-auto py-1">
            {filtered.map((c) => {
              const selected = c.code === country.code;
              return (
                <li key={c.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      setCountry(c);
                      setOpen(false);
                      setQuery('');
                    }}
                    className={`flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition hover:bg-cream/[0.06] ${
                      selected ? 'bg-cream/[0.04] text-gold' : 'text-cream/85'
                    }`}
                  >
                    <span className="text-base leading-none">{c.flag}</span>
                    <span className="flex-1">{c.name}</span>
                    <span className="text-cream/55">{c.dial}</span>
                  </button>
                </li>
              );
            })}
            {filtered.length === 0 && (
              <li className="px-3 py-3 text-sm text-cream/50">No countries match “{query}”.</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
