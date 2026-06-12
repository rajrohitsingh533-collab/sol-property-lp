import Image from 'next/image';
import { siteContent } from '@/lib/content';
import Reveal from './Reveal';

export default function Residences() {
  const { residences } = siteContent;
  return (
    <section id="residences" className="section bg-white">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow">{residences.eyebrow}</p>
            <h2 className="mt-5 font-display text-display-lg font-medium text-charcoal">
              {residences.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/70">{residences.intro}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-2 lg:gap-8">
          {residences.units.map((u, i) => (
            <Reveal key={u.name} delay={i * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-cream transition hover:shadow-xl hover:shadow-charcoal/5">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={u.image}
                    alt={`${u.name} at SOL Levante`}
                    fill
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5">
                    <span className="rounded-full bg-cream/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-charcoal backdrop-blur">
                      Layout {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-5 p-7">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-charcoal">{u.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{u.description}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={u.floorplan}
                      download
                      className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-gold hover:text-gold-500"
                    >
                      Download Floorplan
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 4v12m0 0l-4-4m4 4l4-4M5 20h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
