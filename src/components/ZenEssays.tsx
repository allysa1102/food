import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { ZEN_ESSAYS } from '../data/travelData';

export function ZenEssays() {
  const [expandedId, setExpandedId] = useState<string>(ZEN_ESSAYS[0].id);

  return (
    <section id="journal" className="py-20 sm:py-28 border-t border-[#E4DFD5]">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-16">
        {/* Pull Quote framed solely by top/bottom hairlines */}
        <blockquote className="max-w-3xl mx-auto py-10 border-y border-[#E4DFD5] text-center space-y-4">
          <p className="font-serif text-2xl sm:text-3xl italic leading-relaxed text-[#1C1B18]">
            「美不在於物件本身，而在於物與物之間產生的陰翳與靜寂。」
          </p>
          <footer className="text-xs tracking-widest text-[#5E5A52]">
            谷崎潤一郎 · 《陰翳禮讚》讀後隨想
          </footer>
        </blockquote>

        {/* Section heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs tracking-widest text-[#5E5A52]">
              旅途隨筆 · 美学ノート
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1B18]">
              讀懂日本空間的三個詞彙
            </h2>
            <p className="text-sm leading-relaxed text-[#5E5A52] pt-2">
              帶著概念上路，庭園的白砂、町家的微光與山脈的剪影便有了各自的位置。點選篇目展開全文與隨行筆記。
            </p>
          </div>

          {/* Expandable Essay Rows */}
          <div className="lg:col-span-8 divide-y divide-[#E4DFD5] border-y border-[#E4DFD5]">
            {ZEN_ESSAYS.map((essay) => {
              const isOpen = expandedId === essay.id;
              return (
                <article key={essay.id} className="py-6 sm:py-8">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? '' : essay.id)}
                    className="w-full flex items-start justify-between gap-6 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55]"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-xs text-[#5E5A52]">
                        <span className="font-mono tabular-nums">{essay.number}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-serif text-[#243B55]">{essay.kanji}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{essay.readTime}</span>
                      </div>
                      <h3 className="font-serif text-2xl font-medium text-[#1C1B18] group-hover:text-[#243B55] transition-colors">
                        {essay.title}
                      </h3>
                      <p className="text-sm text-[#5E5A52]">{essay.subtitle}</p>
                    </div>
                    <span className="mt-2 p-1.5 text-[#5E5A52] group-hover:text-[#1C1B18] shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-[#E4DFD5]/60">
                      <div className="md:col-span-8 space-y-4 text-[15px] leading-[1.85] text-[#2C2A25]">
                        {essay.paragraphs.map((p, idx) => (
                          <p
                            key={idx}
                            className={
                              idx === 0
                                ? 'first-letter:font-serif first-letter:text-4xl first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#1C1B18]'
                                : ''
                            }
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                      <aside className="md:col-span-4 bg-[#F2EFE9] p-5 self-start space-y-2">
                        <p className="text-xs tracking-wider text-[#5E5A52]">
                          {essay.marginNoteTitle}
                        </p>
                        <p className="text-sm leading-relaxed text-[#1C1B18]">
                          {essay.marginNoteBody}
                        </p>
                      </aside>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
