import { ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES } from './data/resortsData';
import { ResilientImage } from './components/ResilientImage';

const DESTINATIONS = [
  {
    ...HERO_SLIDES[1],
    href: `${import.meta.env.BASE_URL}wild-planet.html`,
    description: 'A wilderness retreat at the edge of the Nilgiri forests.',
  },
  {
    ...HERO_SLIDES[0],
    href: `${import.meta.env.BASE_URL}vibe-munnar.html`,
    description: 'A mountain escape surrounded by the Western Ghats.',
  },
  {
    ...HERO_SLIDES[2],
    href: `${import.meta.env.BASE_URL}dune.html`,
    description: 'A quiet waterfront stay inspired by the natural landscape.',
  },
];

export default function App() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] text-[#1C1B18]">
      <section className="px-6 pt-20 pb-12 text-center sm:pt-28 sm:pb-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[#8C653E]">
          JWBC · Jungle Walks Base Camp
        </p>
        <h1 className="font-serif text-4xl font-normal leading-tight sm:text-6xl">
          Find your next sanctuary
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#554E45] sm:text-base">
          Three distinct escapes, each shaped by the landscapes that surround it.
        </p>
      </section>

      <section
        aria-label="Explore our resorts"
        className="mx-auto grid max-w-[1360px] grid-cols-1 gap-5 px-6 pb-16 sm:grid-cols-2 lg:grid-cols-3 lg:px-10 lg:pb-24"
      >
        {DESTINATIONS.map((destination) => (
          <a
            key={destination.id}
            href={destination.href}
            className="group relative block aspect-[4/5] overflow-hidden bg-[#EAE3D5] focus-visible:outline-offset-4"
          >
            <ResilientImage
              src={destination.image}
              alt={`${destination.label} resort`}
              fallbackTitle={destination.label}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-8">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/80">
                  {destination.kicker}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal sm:text-4xl">
                  {destination.label}
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/85">
                  {destination.description}
                </p>
              </div>
              <ArrowUpRight
                className="mb-1 h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </div>
          </a>
        ))}
      </section>
    </main>
  );
}
