'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useEnquiryModal } from './EnquiryModalProvider';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Residences', href: '#residences' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openModal } = useEnquiryModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 bg-charcoal text-cream transition-shadow duration-300 ${
        scrolled ? 'shadow-lg shadow-charcoal/20' : ''
      }`}
    >
      <div className="absolute inset-x-0 bottom-0 h-px bg-gold/40" aria-hidden="true" />
      <div className="container-x flex h-16 items-center justify-between sm:h-20">
        <Link href="/" className="flex items-center gap-3" aria-label="SOL Levante home">
          <Image
            src="/images/logo-sol-properties.webp"
            alt="SOL Properties"
            width={44}
            height={44}
            className="h-9 w-9 brightness-0 invert sm:h-11 sm:w-11"
            priority
          />
          <span className="font-display text-xl font-semibold tracking-wide text-cream sm:text-2xl">
            SOL Levante
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium uppercase tracking-[0.18em] text-cream/80 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <button type="button" onClick={openModal} className="btn-primary">
            Enquire Now
          </button>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 text-cream md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="relative h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform ${
                open ? 'translate-y-1.5 rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-3 h-px w-5 bg-current transition-transform ${
                open ? '-translate-y-1.5 -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {open && (
        <div className="border-t border-cream/10 bg-charcoal md:hidden">
          <nav className="container-x flex flex-col gap-1 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-sm font-medium uppercase tracking-[0.18em] text-cream/80 hover:bg-gold/10 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openModal();
              }}
              className="btn-primary mt-2"
            >
              Enquire Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
