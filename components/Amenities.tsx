import Image from 'next/image';
import { siteContent } from '@/lib/content';
import Reveal from './Reveal';

const Icon = ({ name }: { name: string }) => {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  } as const;
  switch (name) {
    case 'pool':
      return <svg {...common} stroke="currentColor"><path d="M2 18c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1" /><path d="M7 14V6a2 2 0 014 0M13 14V6a2 2 0 014 0" /></svg>;
    case 'cinema':
      return <svg {...common} stroke="currentColor"><rect x="3" y="5" width="18" height="12" rx="1" /><path d="M3 9h18M7 9V5M11 9V5M15 9V5M19 9V5M8 21h8" /></svg>;
    case 'event':
      return <svg {...common} stroke="currentColor"><path d="M5 4h14l-2 7H7L5 4z" /><path d="M12 11v6M9 21h6" /></svg>;
    case 'garden':
      return <svg {...common} stroke="currentColor"><path d="M12 21V9M12 9c0-3 3-5 6-5-1 4-3 6-6 6zM12 9c0-3-3-5-6-5 1 4 3 6 6 6zM4 21h16" /></svg>;
    case 'water':
      return <svg {...common} stroke="currentColor"><path d="M12 3c4 6 6 9 6 12a6 6 0 01-12 0c0-3 2-6 6-12z" /></svg>;
    case 'podium':
      return <svg {...common} stroke="currentColor"><path d="M3 20h18M6 20v-7h4v7M14 20v-10h4v10M10 13h4" /></svg>;
    default:
      return <svg {...common} stroke="currentColor"><circle cx="12" cy="12" r="9" /></svg>;
  }
};

export default function Amenities() {
  const { amenities } = siteContent;
  return (
    <section id="amenities" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow">{amenities.eyebrow}</p>
            <h2 className="mt-4 font-display text-display-md font-medium text-charcoal">
              {amenities.heading}
            </h2>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {amenities.featured.map((a, i) => (
            <Reveal key={a.name} delay={i * 50}>
              <article className="group relative aspect-[4/5] overflow-hidden rounded-xl">
                <Image
                  src={a.image}
                  alt={a.name}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5">
                  <h3 className="font-display text-base font-semibold leading-tight text-cream">
                    {a.name}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 rounded-2xl border border-charcoal/10 bg-cream px-5 py-4 sm:px-6">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              {amenities.extras.map((e) => (
                <li key={e.name} className="flex items-center gap-2 text-sm text-charcoal/80">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Icon name={e.icon} />
                  </span>
                  {e.name}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
