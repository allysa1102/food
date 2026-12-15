import { useState, useMemo } from 'react';
import { ArrowUpRight, Bookmark, Check } from 'lucide-react';
import {
  CULINARY_SPOTS,
  type CulinaryCategory,
  type Destination,
  type ItineraryDay,
} from '../data/travelData';
import { DestinationImage } from './DestinationImage';
import type { SavedItineraryItem } from './ItineraryDrawer';

interface CulinarySectionProps {
  savedMap: Map<string, SavedItineraryItem>;
  onSelectDestination: (destination: Destination) => void;
  onToggleSave: (destination: Destination, day: ItineraryDay) => void;
}

const CULINARY_CATEGORIES: CulinaryCategory[] = ['全部', '懷石料理', '手打蕎麥', '茶菓與精進'];

export function CulinarySection({
  savedMap,
  onSelectDestination,
  onToggleSave,
}: CulinarySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CulinaryCategory>('全部');

  const filteredSpots = useMemo(() => {
    if (selectedCategory === '全部') return CULINARY_SPOTS;
    return CULINARY_SPOTS.filter((spot) => spot.category === selectedCategory);
  }, [selectedCategory]);

  const visualSpots = filteredSpots.filter((s) => Boolean(s.imageUrl));
  const archivalSpots = filteredSpots.filter((s) => !s.imageUrl);

  return (
    <section id="gastronomy" className="py-20 sm:py-28 border-t border-[#E4DFD5] bg-[#F2EFE9]/40">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
        {/* Section Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#E4DFD5]">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs tracking-widest text-[#5E5A52]">
              旬味食帖 · 一汁一菜の美意識
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1B18]">
              順應時令的日本靜食風景
            </h2>
            <p className="text-sm text-[#5E5A52] leading-relaxed pt-1">
              從京都吧台的昆布高湯、信州山麓的十割蕎麥到金澤町家茶菓，飲食與器皿同樣遵循留白與旬味。
            </p>
          </div>

          <div
            role="group"
            aria-label="篩選飲食類型"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F9F7F3] border border-[#E4DFD5] self-start md:self-auto"
          >
            {CULINARY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55] ${
                    active
                      ? 'bg-[#243B55] text-[#F9F7F3] font-medium'
                      : 'text-[#5E5A52] hover:text-[#1C1B18]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Culinary Showcase Cards */}
        {visualSpots.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {visualSpots.map((spot) => {
              const saved = savedMap.get(spot.id);
              return (
                <article key={spot.id} className="group flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectDestination(spot)}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243B55]"
                    >
                      <DestinationImage destination={spot} aspectClass="aspect-[4/3]" />
                    </button>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[#5E5A52]">
                        <span className="font-mono tabular-nums">{spot.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{spot.regionLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{spot.category}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectDestination(spot)}
                        className="block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55]"
                      >
                        <h3 className="font-serif text-2xl font-medium text-[#1C1B18] group-hover:text-[#243B55] transition-colors">
                          {spot.name}
                        </h3>
                      </button>

                      <p className="text-sm leading-relaxed text-[#4E4A43]">
                        {spot.summary}
                      </p>

                      {spot.reservationNote && (
                        <p className="text-xs text-[#5E5A52] tabular-nums pt-1">
                          {spot.reservationNote}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#E4DFD5] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectDestination(spot)}
                      className="inline-flex items-center gap-1 text-xs text-[#1C1B18] hover:text-[#243B55] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>閱讀食帖</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSave(spot, 'Day 1')}
                      className={`inline-flex items-center gap-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                        saved
                          ? 'text-[#3A4F41] font-medium'
                          : 'text-[#5E5A52] hover:text-[#1C1B18]'
                      }`}
                    >
                      {saved ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>已收錄 ({saved.day})</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>加入行程</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Archival Culinary Rows */}
        {archivalSpots.length > 0 && (
          <div className="pt-4 space-y-5">
            <div className="flex items-center justify-between border-b border-[#E4DFD5] pb-3">
              <h3 className="text-xs tracking-widest text-[#5E5A52]">
                寺院精進與夜巷酒食
              </h3>
              <span className="font-mono text-xs text-[#5E5A52] tabular-nums">
                {archivalSpots.length} 處
              </span>
            </div>

            <div className="divide-y divide-[#E4DFD5] border-b border-[#E4DFD5]">
              {archivalSpots.map((spot) => {
                const saved = savedMap.get(spot.id);
                return (
                  <article
                    key={spot.id}
                    className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                  >
                    <div className="lg:col-span-4 space-y-1">
                      <div className="flex items-center gap-2 text-xs text-[#5E5A52]">
                        <span className="font-mono tabular-nums">{spot.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{spot.regionLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{spot.category}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectDestination(spot)}
                        className="text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55]"
                      >
                        <h4 className="font-serif text-xl font-medium text-[#1C1B18] group-hover:text-[#243B55] transition-colors">
                          {spot.name}
                        </h4>
                      </button>
                    </div>

                    <div className="lg:col-span-5 space-y-1.5">
                      <p className="text-sm leading-relaxed text-[#4E4A43]">{spot.summary}</p>
                      {spot.reservationNote && (
                        <p className="text-xs text-[#5E5A52] tabular-nums">
                          {spot.reservationNote}
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-3 flex items-center lg:justify-end gap-5 pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectDestination(spot)}
                        className="text-xs text-[#1C1B18] hover:text-[#243B55] underline underline-offset-4 decoration-[#E4DFD5] hover:decoration-[#243B55] whitespace-nowrap shrink-0"
                      >
                        檢視詳情
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSave(spot, 'Day 2')}
                        className={`inline-flex items-center gap-1 text-xs whitespace-nowrap shrink-0 ${
                          saved
                            ? 'text-[#3A4F41] font-medium'
                            : 'text-[#5E5A52] hover:text-[#1C1B18]'
                        }`}
                      >
                        {saved ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>已收錄</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>加入行程</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
