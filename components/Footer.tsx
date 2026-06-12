import Image from 'next/image';
import Link from 'next/link';
import { siteContent } from '@/lib/content';

const linkGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Residences', href: '#residences' },
      { label: 'Amenities', href: '#amenities' },
      { label: 'Location', href: '#location' },
      { label: 'Payment Plan', href: '#payment-plan' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Email Us', href: 'mailto:sales@solproperties.ae' },
      { label: 'Call Sales', href: 'tel:+97180000000' },
      { label: 'Instagram', href: '#' },
      { label: 'LinkedIn', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo-sol-properties.webp"
              alt="SOL Properties"
              width={44}
              height={44}
              className="h-10 w-10"
            />
            <span className="font-display text-xl font-semibold text-cream">
              {siteContent.brand.project}
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/65">
            {siteContent.footer.tagline}
          </p>
        </div>

        {linkGroups.map((group) => (
          <div key={group.title} className="lg:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">{group.title}</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {group.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-cream/70 transition hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="lg:col-span-1" />
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-xs text-cream/55 sm:flex-row sm:items-center">
          <p>{siteContent.footer.copyright}</p>
          <p>Disclaimer: Renderings and details are indicative and may vary.</p>
        </div>
      </div>
    </footer>
  );
}
