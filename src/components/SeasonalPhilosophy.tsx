import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SEASON_GUIDES, type Destination, type SeasonGuide } from '../data/travelData';

interface SeasonalPhilosophyProps {
  destinations: Destination[];
  onSelectDestination: (destination: Destination) => void;
}

export function SeasonalPhilosophy({
  destinations,
  onSelectDestination,
}: SeasonalPhilosophyProps) {
  const [activeId, setActiveId] = useState<SeasonGuide['id']>('spring');
  const activeSeason = SEASON_GUIDES.find((s) => s.id === activeId) ?? SEASON_GUIDES[0];

  const recommendedDestinations = activeSeason.recommendedIds
    .map((id) => destinations.find((d) => d.id === id))
    .filter((d): d is Destination => Boolean(d));

  return (
    <section id="seasons" className="py-20 sm:py-28 border-t border-[#E4DFD5]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Section Header + Interactive Season Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#E4DFD5]">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs tracking-widest text-[#5E5A52]">
              四季巡禮 · 季節のうつろい
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1B18]">
              依循微候而行的四季哲學
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="日本四季旅遊哲學"
            className="inline-flex items-center gap-1 p-1 bg-[#F2EFE9] border border-[#E4DFD5] self-start md:self-auto"
          >
            {SEASON_GUIDES.map((season) => {
              const isSelected = season.id === activeSeason.id;
              return (
                <button
                  key={season.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(season.id)}
                  className={`px-4 py-2 text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55] ${
                    isSelected
                      ? 'bg-[#243B55] text-[#F9F7F3] font-medium'
                      : 'text-[#5E5A52] hover:text-[#1C1B18]'
                  }`}
                >
                  <span className="font-serif mr-1.5">{season.kanji}</span>
                  <span className="tabular-nums text-[11px] opacity-80">{season.months}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 70/30 Asymmetric Editorial Canvas */}
        <div
          role="tabpanel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12"
        >
          {/* Main Seasonal Essay (70%) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs text-[#5E5A52]">
                <span className="font-mono tabular-nums">{activeSeason.subtitle}</span>
                <span aria-hidden="true">·</span>
                <span>節氣與美學</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1B18]">
                {activeSeason.title}
              </h3>
            </div>

            <p className="font-serif text-lg sm:text-xl italic leading-relaxed text-[#243B55]">
              {activeSeason.philosophy}
            </p>

            <p className="text-[15px] leading-[1.85] text-[#2C2A25] max-w-2xl">
              {activeSeason.narrative}
            </p>

            {/* Sensory Definition List */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-[#E4DFD5]">
              <div>
                <dt className="text-xs tracking-wider text-[#5E5A52]">此時之光</dt>
                <dd className="mt-1 text-sm text-[#1C1B18] leading-relaxed">
                  {activeSeason.sensory.light}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-[#5E5A52]">空氣與氣味</dt>
                <dd className="mt-1 text-sm text-[#1C1B18] leading-relaxed">
                  {activeSeason.sensory.scent}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-[#5E5A52]">耳畔聲響</dt>
                <dd className="mt-1 text-sm text-[#1C1B18] leading-relaxed">
                  {activeSeason.sensory.sound}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-[#5E5A52]">季節茶菓</dt>
                <dd className="mt-1 text-sm text-[#1C1B18] leading-relaxed">
                  {activeSeason.sensory.tea}
                </dd>
              </div>
            </dl>
          </div>

          {/* Margin Sidebar (30%) */}
          <aside className="lg:col-span-5 lg:border-l lg:border-[#E4DFD5] lg:pl-12 space-y-8">
            <div className="bg-[#F2EFE9] p-6 space-y-2">
              <p className="text-xs tracking-wider text-[#5E5A52]">當季旅途節奏</p>
              <p className="text-sm leading-relaxed text-[#1C1B18]">
                {activeSeason.rhythmAdvice}
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-xs tracking-wider text-[#5E5A52] border-b border-[#E4DFD5] pb-2">
                當季適訪座標
              </p>
              <ul className="divide-y divide-[#E4DFD5]">
                {recommendedDestinations.map((dest) => (
                  <li key={dest.id} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => onSelectDestination(dest)}
                      className="group w-full flex items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55]"
                    >
                      <div>
                        <span className="font-serif text-lg text-[#1C1B18] group-hover:text-[#243B55] transition-colors block">
                          {dest.name}
                        </span>
                        <span className="text-xs text-[#5E5A52] mt-0.5 block">
                          {dest.regionLabel} · {dest.bestHours}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#5E5A52] group-hover:text-[#243B55] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
