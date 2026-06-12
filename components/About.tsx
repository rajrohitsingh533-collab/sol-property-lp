import Image from 'next/image';
import { siteContent } from '@/lib/content';
import Reveal from './Reveal';

const tiles = [
  { src: '/images/exterior-aerial.webp', alt: 'SOL Levante aerial render', w: 1600, h: 1100 },
  { src: '/images/bedroom.webp', alt: 'SOL Levante bedroom', w: 1024, h: 682 },
  { src: '/images/exterior-arch.webp', alt: 'SOL Levante architectural detail', w: 1100, h: 1500 },
  { src: '/images/bhk-2-5-living.webp', alt: 'SOL Levante living and dining', w: 1024, h: 682 },
  { src: '/images/studio.webp', alt: 'SOL Levante studio', w: 1024, h: 682 },
  { src: '/images/exterior-night.webp', alt: 'SOL Levante at dusk', w: 1500, h: 1100 },
];

export default function About() {
  const { about } = siteContent;
  return (
    <section id="about" className="section bg-cream">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 className="mt-5 font-display text-display-lg font-medium text-charcoal">
              {about.heading}
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-charcoal/75">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="columns-1 gap-4 sm:columns-2 sm:gap-5">
            {tiles.map((t, i) => (
              <Reveal
                key={t.src}
                delay={i * 80}
                className="mb-4 block break-inside-avoid overflow-hidden rounded-2xl sm:mb-5"
              >
                <Image
                  src={t.src}
                  alt={t.alt}
                  width={t.w}
                  height={t.h}
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
