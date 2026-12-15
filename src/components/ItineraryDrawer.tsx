import { useEffect } from 'react';
import { X, Download, Trash2, ArrowUpRight } from 'lucide-react';
import type { Destination, ItineraryDay } from '../data/travelData';

export interface SavedItineraryItem {
  destinationId: string;
  day: ItineraryDay;
  note: string;
}

interface ItineraryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: SavedItineraryItem[];
  destinations: Destination[];
  onUpdateDay: (destinationId: string, day: ItineraryDay) => void;
  onUpdateNote: (destinationId: string, note: string) => void;
  onRemove: (destinationId: string) => void;
  onClearAll: () => void;
  onSelectDestination: (destination: Destination) => void;
}

const DAY_ORDER: ItineraryDay[] = ['Day 1', 'Day 2', 'Day 3', '待定'];

export function ItineraryDrawer({
  isOpen,
  onClose,
  items,
  destinations,
  onUpdateDay,
  onUpdateNote,
  onRemove,
  onClearAll,
  onSelectDestination,
}: ItineraryDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const enrichedItems = items
    .map((item) => {
      const dest = destinations.find((d) => d.id === item.destinationId);
      return dest ? { ...item, destination: dest } : null;
    })
    .filter((entry): entry is SavedItineraryItem & { destination: Destination } => entry !== null);

  const handleExportText = () => {
    const lines: string[] = [
      '餘白日本 · YOHAKU — 個人靜謐旅途手札',
      '========================================',
      '',
    ];

    DAY_ORDER.forEach((day) => {
      const dayEntries = enrichedItems.filter((item) => item.day === day);
      if (dayEntries.length === 0) return;
      lines.push(`[ ${day} ]`);
      dayEntries.forEach(({ destination, note }) => {
        lines.push(`• ${destination.name}（${destination.regionLabel}）`);
        lines.push(`  適訪時刻：${destination.bestHours}`);
        lines.push(`  抵達方式：${destination.access}`);
        if (note.trim()) {
          lines.push(`  個人備忘：${note.trim()}`);
        }
        lines.push('');
      });
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'yohaku-japan-itinerary.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1B18]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-itinerary-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#F9F7F3] border-l border-[#E4DFD5] flex flex-col justify-between overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E4DFD5] flex items-center justify-between gap-4">
          <div>
            <h2 id="drawer-itinerary-title" className="font-serif text-xl font-medium text-[#1C1B18]">
              我的行程手帳
            </h2>
            <p className="text-xs text-[#5E5A52] mt-0.5 tabular-nums">
              已收錄 {enrichedItems.length} 處靜謐座標
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉手帳"
            className="p-2 text-[#5E5A52] hover:text-[#1C1B18] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {enrichedItems.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-serif text-lg text-[#1C1B18]">手帳尚無停留之處</p>
              <p className="text-sm text-[#5E5A52] max-w-xs mx-auto leading-relaxed">
                在指南中瀏覽感興趣的古寺、建築或山林湯宿，點擊加入即可編排屬於自己的慢行節奏。
              </p>
              <button
                type="button"
                onClick={onClose}
                className="inline-block px-5 py-2.5 text-xs bg-[#243B55] text-[#F9F7F3] hover:bg-[#1A2D42] transition-colors whitespace-nowrap"
              >
                瀏覽目的地
              </button>
            </div>
          ) : (
            DAY_ORDER.map((day) => {
              const dayItems = enrichedItems.filter((item) => item.day === day);
              if (dayItems.length === 0) return null;

              return (
                <section key={day} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E4DFD5] pb-2">
                    <h3 className="font-mono text-xs tracking-wider text-[#243B55] tabular-nums">
                      {day}
                    </h3>
                    <span className="text-xs text-[#5E5A52] tabular-nums">
                      {dayItems.length} 處
                    </span>
                  </div>

                  <ul className="space-y-5">
                    {dayItems.map(({ destination, note }) => (
                      <li
                        key={destination.id}
                        className="pb-5 border-b border-[#E4DFD5]/70 last:border-b-0 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onSelectDestination(destination);
                              }}
                              className="group inline-flex items-center gap-1 font-serif text-lg text-[#1C1B18] hover:text-[#243B55] text-left transition-colors"
                            >
                              <span>{destination.name}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                            </button>
                            <p className="text-xs text-[#5E5A52] mt-0.5">
                              {destination.regionLabel} · {destination.bestHours}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(destination.id)}
                            aria-label={`從行程移除 ${destination.name}`}
                            className="p-1.5 text-[#5E5A52] hover:text-[#A63D2F] transition-colors shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        {/* Day switcher */}
                        <div className="flex items-center gap-1.5">
                          {DAY_ORDER.map((d) => (
                            <button
                              key={d}
                              type="button"
                              onClick={() => onUpdateDay(destination.id, d)}
                              className={`px-2 py-1 text-[11px] tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                                d === day
                                  ? 'bg-[#243B55] text-[#F9F7F3]'
                                  : 'bg-[#F2EFE9] text-[#5E5A52] hover:text-[#1C1B18]'
                              }`}
                            >
                              {d}
                            </button>
                          ))}
                        </div>

                        {/* Personal memo input */}
                        <label className="block">
                          <span className="sr-only">個人備忘</span>
                          <input
                            type="text"
                            value={note}
                            onChange={(e) => onUpdateNote(destination.id, e.target.value)}
                            placeholder="寫下想帶的書、車次或清晨散步備忘…"
                            className="w-full bg-[#F2EFE9]/70 border border-[#E4DFD5] px-3 py-2 text-xs text-[#1C1B18] placeholder:text-[#8E897F] focus:outline-none focus:border-[#243B55]"
                          />
                        </label>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })
          )}
        </div>

        {/* Footer actions */}
        {enrichedItems.length > 0 && (
          <div className="px-6 py-4 border-t border-[#E4DFD5] bg-[#F2EFE9]/60 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs text-[#5E5A52] hover:text-[#A63D2F] transition-colors whitespace-nowrap shrink-0"
            >
              清空全部
            </button>
            <button
              type="button"
              onClick={handleExportText}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#243B55] text-[#F9F7F3] hover:bg-[#1A2D42] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>匯出旅途手札 (.txt)</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
