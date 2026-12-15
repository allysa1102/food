import { useEffect } from 'react';
import { X, Plus, Check } from 'lucide-react';
import type { Destination, ItineraryDay } from '../data/travelData';
import { DestinationImage } from './DestinationImage';

interface DestinationDetailModalProps {
  destination: Destination | null;
  onClose: () => void;
  isSaved: boolean;
  savedDay?: ItineraryDay;
  onToggleSave: (destination: Destination, day: ItineraryDay) => void;
  onUpdateDay: (destinationId: string, day: ItineraryDay) => void;
}

const DAYS: ItineraryDay[] = ['Day 1', 'Day 2', 'Day 3', '待定'];

export function DestinationDetailModal({
  destination,
  onClose,
  isSaved,
  savedDay = 'Day 1',
  onToggleSave,
  onUpdateDay,
}: DestinationDetailModalProps) {
  useEffect(() => {
    if (!destination) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [destination, onClose]);

  if (!destination) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1B18]/45 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-destination-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F9F7F3] border border-[#E4DFD5] text-[#1C1B18]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top utility bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-10 py-4 bg-[#F9F7F3]/95 backdrop-blur-sm border-b border-[#E4DFD5]">
          <div className="flex items-center gap-3 text-xs text-[#5E5A52] tracking-wider">
            <span className="font-mono tabular-nums">NO. {destination.index}</span>
            <span aria-hidden="true">·</span>
            <span>{destination.regionLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{destination.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉詳情"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#5E5A52] hover:text-[#1C1B18] border border-transparent hover:border-[#E4DFD5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55]"
          >
            <span>關閉</span>
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 sm:p-10 space-y-8">
          <header className="space-y-2">
            <p className="font-serif text-sm text-[#5E5A52] tracking-widest">
              {destination.japaneseName}
            </p>
            <h2
              id="modal-destination-title"
              className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1B18] leading-tight"
            >
              {destination.name}
            </h2>
          </header>

          {/* Visual Frame */}
          <figure>
            <DestinationImage
              destination={destination}
              aspectClass={destination.imageAspect === '3/4' ? 'aspect-[4/3] sm:aspect-[16/10]' : 'aspect-[16/10]'}
            />
            {destination.figureCaption && (
              <figcaption className="mt-2.5 font-serif text-xs italic text-[#5E5A52]">
                {destination.figureCaption}
              </figcaption>
            )}
          </figure>

          {/* Two-column editorial monograph layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-2">
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-4 text-[15px] leading-[1.85] text-[#2C2A25]">
                {destination.essay.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:font-serif first-letter:text-4xl first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#1C1B18]'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E4DFD5]">
                <p className="text-xs tracking-wider text-[#5E5A52] mb-1.5">靜觀手札</p>
                <p className="text-sm leading-relaxed text-[#3E3B35]">
                  {destination.quietNote}
                </p>
              </div>
            </div>

            {/* Accession Metadata Grid */}
            <aside className="lg:col-span-5 space-y-6">
              <dl className="divide-y divide-[#E4DFD5] border-y border-[#E4DFD5] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E5A52] shrink-0">所在地域</dt>
                  <dd className="text-right text-[#1C1B18]">{destination.prefecture} · {destination.regionLabel}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E5A52] shrink-0">地理座標</dt>
                  <dd className="text-right font-mono text-xs text-[#1C1B18] tabular-nums self-center">
                    {destination.coordinates}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E5A52] shrink-0">適訪時刻</dt>
                  <dd className="text-right text-[#1C1B18] tabular-nums">{destination.bestHours}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E5A52] shrink-0">建議停留</dt>
                  <dd className="text-right text-[#1C1B18] tabular-nums">{destination.stayDuration}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E5A52] shrink-0">適宜季節</dt>
                  <dd className="text-right text-[#1C1B18]">{destination.bestSeasons.join(' · ')}</dd>
                </div>
                {destination.pairingNote && (
                  <div className="py-3 space-y-1">
                    <dt className="text-[#5E5A52]">旬味搭配</dt>
                    <dd className="text-[#1C1B18] leading-relaxed">{destination.pairingNote}</dd>
                  </div>
                )}
                {destination.reservationNote && (
                  <div className="py-3 space-y-1">
                    <dt className="text-[#5E5A52]">席位與預算</dt>
                    <dd className="text-[#1C1B18] leading-relaxed tabular-nums">{destination.reservationNote}</dd>
                  </div>
                )}
                <div className="py-3 space-y-1">
                  <dt className="text-[#5E5A52]">抵達方式</dt>
                  <dd className="text-[#1C1B18] leading-relaxed">{destination.access}</dd>
                </div>
              </dl>

              {/* Itinerary action box */}
              <div className="bg-[#F2EFE9] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-wider text-[#5E5A52]">收錄至個人行程</span>
                  {isSaved && (
                    <span className="text-xs text-[#3A4F41] font-medium">已收錄 · {savedDay}</span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {DAYS.map((day) => {
                    const active = savedDay === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => {
                          if (isSaved) {
                            onUpdateDay(destination.id, day);
                          } else {
                            onToggleSave(destination, day);
                          }
                        }}
                        className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55] ${
                          active && isSaved
                            ? 'bg-[#243B55] text-[#F9F7F3]'
                            : 'bg-[#F9F7F3] text-[#1C1B18] border border-[#E4DFD5] hover:border-[#1C1B18]'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSave(destination, savedDay)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55] ${
                    isSaved
                      ? 'bg-[#F9F7F3] text-[#1C1B18] border border-[#1C1B18] hover:bg-[#EBE6DC]'
                      : 'bg-[#243B55] text-[#F9F7F3] hover:bg-[#1A2D42]'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>從行程手帳移除</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>加入我的行程手帳</span>
                    </>
                  )}
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
