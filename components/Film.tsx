import Image from 'next/image';
import { siteContent } from '@/lib/content';
import Reveal from './Reveal';

export default function Film() {
  const { film } = siteContent;
  const videoUrl = `https://www.youtube.com/watch?v=${film.youtubeId}`;

  return (
    <section id="film" className="section bg-cream">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow">{film.eyebrow}</p>
            <h2 className="mt-5 font-display text-display-lg font-medium text-charcoal">
              {film.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/70">{film.description}</p>
          </Reveal>
        </div>

        <Reveal>
          <div className="mx-auto mt-14 max-w-5xl">
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch SOL Levante film on YouTube"
              className="group relative block aspect-video overflow-hidden rounded-3xl border border-charcoal/10 bg-charcoal shadow-2xl shadow-charcoal/20"
            >
              <Image
                src={film.poster}
                alt="SOL Levante film poster"
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/40 transition group-hover:bg-charcoal/30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gold text-charcoal shadow-2xl transition group-hover:scale-110 sm:h-24 sm:w-24">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </div>
              <div className="absolute bottom-6 left-6 text-left text-cream">
                <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold">Watch</p>
                <p className="mt-1 font-display text-xl font-semibold">SOL Levante — The Film</p>
              </div>
              <div className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-charcoal/60 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-cream backdrop-blur">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" />
                </svg>
                Opens on YouTube
              </div>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
