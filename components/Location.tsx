import { siteContent } from '@/lib/content';
import Reveal from './Reveal';

export default function Location() {
  const { location } = siteContent;
  return (
    <section id="location" className="section bg-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">{location.eyebrow}</p>
            <h2 className="mt-5 font-display text-display-md font-medium text-charcoal">
              {location.heading}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal/70">
              {location.description}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
              {location.highlights.map((h) => (
                <li key={h.label} className="border-l-2 border-gold pl-4">
                  <p className="font-display text-2xl font-semibold text-charcoal">{h.value}</p>
                  <p className="mt-0.5 text-sm text-charcoal/65">{h.label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-charcoal/10 shadow-xl shadow-charcoal/5">
              <div className="aspect-[16/11] w-full">
                <iframe
                  title="SOL Levante location — Jumeirah Village Triangle"
                  src="https://www.google.com/maps?q=Jumeirah+Village+Triangle+Dubai&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
