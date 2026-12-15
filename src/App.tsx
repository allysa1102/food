import { useState, useEffect, useMemo } from 'react';
import { Bookmark, Check, Search, ArrowRight, ArrowUpRight, Compass } from 'lucide-react';
import {
  DESTINATIONS,
  CULINARY_SPOTS,
  ETIQUETTE_GROUPS,
  type Destination,
  type ItineraryDay,
  type RegionCategory,
  type SeasonTag,
} from './data/travelData';
import { DestinationImage } from './components/DestinationImage';
import { DestinationDetailModal } from './components/DestinationDetailModal';
import { ItineraryDrawer, type SavedItineraryItem } from './components/ItineraryDrawer';
import { CulinarySection } from './components/CulinarySection';
import { SeasonalPhilosophy } from './components/SeasonalPhilosophy';
import { ZenEssays } from './components/ZenEssays';

const ALL_STOPS: Destination[] = [...DESTINATIONS, ...CULINARY_SPOTS];

const STORAGE_KEY = 'yohaku_japan_itinerary_v1';
const CATEGORIES: RegionCategory[] = ['全部', '古都禪寺', '現代建築', '山林溫泉', '海島藝術'];
const SEASONS: SeasonTag[] = ['四季皆宜', '春', '夏', '秋', '冬'];

function loadStoredItinerary(): SavedItineraryItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<RegionCategory>('全部');
  const [selectedSeason, setSelectedSeason] = useState<SeasonTag>('四季皆宜');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [itinerary, setItinerary] = useState<SavedItineraryItem[]>(() => loadStoredItinerary());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(itinerary));
    } catch {
      // Ignore storage quota issues silently
    }
  }, [itinerary]);

  const savedMap = useMemo(() => {
    const map = new Map<string, SavedItineraryItem>();
    itinerary.forEach((item) => map.set(item.destinationId, item));
    return map;
  }, [itinerary]);

  const handleToggleSave = (destination: Destination, day: ItineraryDay = 'Day 1') => {
    setItinerary((prev) => {
      const exists = prev.some((item) => item.destinationId === destination.id);
      if (exists) {
        return prev.filter((item) => item.destinationId !== destination.id);
      }
      return [...prev, { destinationId: destination.id, day, note: '' }];
    });
  };

  const handleUpdateDay = (destinationId: string, day: ItineraryDay) => {
    setItinerary((prev) =>
      prev.map((item) => (item.destinationId === destinationId ? { ...item, day } : item))
    );
  };

  const handleUpdateNote = (destinationId: string, note: string) => {
    setItinerary((prev) =>
      prev.map((item) => (item.destinationId === destinationId ? { ...item, note } : item))
    );
  };

  const handleRemoveItem = (destinationId: string) => {
    setItinerary((prev) => prev.filter((item) => item.destinationId !== destinationId));
  };

  const handleClearAll = () => {
    setItinerary([]);
  };

  const filteredDestinations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const matchCategory = selectedCategory === '全部' || dest.category === selectedCategory;
      const matchSeason =
        selectedSeason === '四季皆宜' || dest.bestSeasons.includes(selectedSeason);
      const matchSearch =
        query === '' ||
        dest.name.toLowerCase().includes(query) ||
        dest.japaneseName.toLowerCase().includes(query) ||
        dest.prefecture.toLowerCase().includes(query) ||
        dest.regionLabel.toLowerCase().includes(query) ||
        dest.summary.toLowerCase().includes(query);
      return matchCategory && matchSeason && matchSearch;
    });
  }, [selectedCategory, selectedSeason, searchQuery]);

  const visualDestinations = filteredDestinations.filter((d) => Boolean(d.imageUrl));
  const archivalDestinations = filteredDestinations.filter((d) => !d.imageUrl);

  const heroFeature = DESTINATIONS[0];

  return (
    <div className="min-h-screen bg-[#F9F7F3] text-[#1C1B18] flex flex-col">
      {/* Top Bar Contract: Exact 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#F9F7F3]/95 backdrop-blur-sm border-b border-[#E4DFD5]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-medium tracking-wider text-[#1C1B18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243B55]"
          >
            餘白日本
          </a>

          {/* Zone 2: 5 single-line text navigation links */}
          <nav
            aria-label="主導覽"
            className="hidden md:flex items-center gap-7 text-sm text-[#5E5A52]"
          >
            <a
              href="#destinations"
              className="hover:text-[#1C1B18] hover:underline underline-offset-8 decoration-[#E4DFD5] transition-colors whitespace-nowrap shrink-0"
            >
              目的地
            </a>
            <a
              href="#gastronomy"
              className="hover:text-[#1C1B18] hover:underline underline-offset-8 decoration-[#E4DFD5] transition-colors whitespace-nowrap shrink-0"
            >
              旬味食帖
            </a>
            <a
              href="#seasons"
              className="hover:text-[#1C1B18] hover:underline underline-offset-8 decoration-[#E4DFD5] transition-colors whitespace-nowrap shrink-0"
            >
              四季哲學
            </a>
            <a
              href="#journal"
              className="hover:text-[#1C1B18] hover:underline underline-offset-8 decoration-[#E4DFD5] transition-colors whitespace-nowrap shrink-0"
            >
              旅途隨筆
            </a>
            <a
              href="#etiquette"
              className="hover:text-[#1C1B18] hover:underline underline-offset-8 decoration-[#E4DFD5] transition-colors whitespace-nowrap shrink-0"
            >
              行前手札
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#243B55] text-[#F9F7F3] hover:bg-[#1A2D42] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55]"
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>我的行程</span>
              <span className="font-mono tabular-nums opacity-85">({itinerary.length})</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split Section */}
        <section className="max-w-6xl mx-auto px-6 sm:px-10 pt-12 sm:pt-16 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Typographic Column */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2 space-y-8">
              <div className="space-y-6">
                <p className="text-xs tracking-widest text-[#5E5A52]">
                  二零二六 · 日本靜謐建築與自然巡禮
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.2] text-[#1C1B18]">
                  在空間與留白之間，重拾旅行的呼吸
                </h1>
                <p className="text-[15px] leading-[1.8] text-[#45423C] max-w-md">
                  遠離喧囂的觀光清單，精選京都古寺、直島建築、金澤茶寮、熊野古道與箱根湯宿。以「間」與「侘寂」為尺度，為自己保留緩慢移動的餘裕。
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#destinations"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#243B55] text-[#F9F7F3] hover:bg-[#1A2D42] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55]"
                >
                  <span>探索靜謐之地</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#seasons"
                  className="inline-flex items-center gap-1.5 py-2 text-sm text-[#1C1B18] border-b border-[#1C1B18]/40 hover:border-[#1C1B18] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>閱讀四季巡禮</span>
                </a>
              </div>
            </div>

            {/* Right Dominant Visual Anchor */}
            <div className="lg:col-span-7 flex flex-col">
              <button
                type="button"
                onClick={() => setActiveDestination(heroFeature)}
                className="group text-left block w-full flex-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243B55]"
              >
                <div className="h-full min-h-[280px] lg:min-h-[420px] overflow-hidden bg-[#EBE6DC]">
                  <img
                    src={heroFeature.imageUrl}
                    alt={`${heroFeature.name} — ${heroFeature.regionLabel}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-4 text-xs text-[#5E5A52]">
                  <span className="font-serif italic">{heroFeature.figureCaption}</span>
                  <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                    查看座標 ↗
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* 4-Column Operational Travel Strip below split */}
          <dl className="mt-14 pt-8 border-t border-[#E4DFD5] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <dt className="text-xs text-[#5E5A52]">收錄靜謐座標</dt>
              <dd className="mt-1 font-serif text-xl text-[#1C1B18] tabular-nums">
                9 處風景 · 5 席旬味
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5E5A52]">建議每日節奏</dt>
              <dd className="mt-1 font-serif text-xl text-[#1C1B18] tabular-nums">
                1–2 處核心停留
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5E5A52]">核心美學尺度</dt>
              <dd className="mt-1 font-serif text-xl text-[#1C1B18]">
                間 · 侘寂 · 陰翳
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5E5A52]">個人行程手帳</dt>
              <dd className="mt-1 font-serif text-xl text-[#1C1B18]">
                隨點收錄 · 匯出純文字
              </dd>
            </div>
          </dl>
        </section>

        {/* Destinations Catalog Section */}
        <section id="destinations" className="py-20 sm:py-24 border-t border-[#E4DFD5]">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
            {/* Section Title & Filter Toolbar */}
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <p className="text-xs tracking-widest text-[#5E5A52]">
                    靜謐座標 · 厳選された場所
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1B18]">
                    九處值得慢行的日本靜境
                  </h2>
                </div>

                {/* Minimal Search Input */}
                <div className="relative w-full md:w-72">
                  <Search
                    className="w-4 h-4 text-[#5E5A52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜尋地名、縣市或關鍵字…"
                    aria-label="搜尋目的地"
                    className="w-full bg-[#F2EFE9]/70 border border-[#E4DFD5] pl-9 pr-3 py-2 text-sm text-[#1C1B18] placeholder:text-[#8E897F] focus:outline-none focus:border-[#243B55]"
                  />
                </div>
              </div>

              {/* Filter Controls Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4DFD5]">
                {/* Theme / Region Segmented Tabs */}
                <div
                  role="group"
                  aria-label="篩選地域主題"
                  className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE9] border border-[#E4DFD5]"
                >
                  {CATEGORIES.map((category) => {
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

                {/* Season Filter Buttons */}
                <div className="flex items-center gap-2 overflow-x-auto">
                  <span className="text-xs text-[#5E5A52] whitespace-nowrap shrink-0">季節</span>
                  <div
                    role="group"
                    aria-label="篩選適訪季節"
                    className="inline-flex items-center gap-1"
                  >
                    {SEASONS.map((season) => {
                      const active = selectedSeason === season;
                      return (
                        <button
                          key={season}
                          type="button"
                          onClick={() => setSelectedSeason(season)}
                          className={`px-2.5 py-1 text-xs border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55] ${
                            active
                              ? 'border-[#1C1B18] bg-[#1C1B18] text-[#F9F7F3]'
                              : 'border-[#E4DFD5] text-[#5E5A52] hover:border-[#1C1B18] hover:text-[#1C1B18]'
                          }`}
                        >
                          {season}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Empty Filter State */}
            {filteredDestinations.length === 0 ? (
              <div className="py-20 text-center border border-[#E4DFD5] bg-[#F2EFE9]/40 space-y-4">
                <Compass className="w-6 h-6 text-[#5E5A52] mx-auto" aria-hidden="true" />
                <p className="font-serif text-xl text-[#1C1B18]">沒有符合條件的靜謐座標</p>
                <p className="text-sm text-[#5E5A52]">試著放寬季節篩選或清除關鍵字。</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('全部');
                    setSelectedSeason('四季皆宜');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-xs bg-[#243B55] text-[#F9F7F3] hover:bg-[#1A2D42] transition-colors whitespace-nowrap"
                >
                  重設全部篩選
                </button>
              </div>
            ) : (
              <>
                {/* Tier 1 & 2: Visual Photography Catalog Grid */}
                {visualDestinations.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {visualDestinations.map((dest) => {
                      const saved = savedMap.get(dest.id);
                      return (
                        <article key={dest.id} className="group flex flex-col justify-between">
                          <div>
                            <button
                              type="button"
                              onClick={() => setActiveDestination(dest)}
                              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243B55]"
                            >
                              <DestinationImage destination={dest} aspectClass="aspect-[4/3]" />
                            </button>

                            <div className="mt-4 space-y-2">
                              {/* Unboxed metadata line */}
                              <div className="flex items-center gap-2 text-xs text-[#5E5A52]">
                                <span className="font-mono tabular-nums">{dest.index}</span>
                                <span aria-hidden="true">·</span>
                                <span>{dest.regionLabel}</span>
                                <span aria-hidden="true">·</span>
                                <span>{dest.category}</span>
                              </div>

                              <button
                                type="button"
                                onClick={() => setActiveDestination(dest)}
                                className="block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55]"
                              >
                                <h3 className="font-serif text-2xl font-medium text-[#1C1B18] group-hover:text-[#243B55] transition-colors">
                                  {dest.name}
                                </h3>
                              </button>

                              <p className="text-sm leading-relaxed text-[#4E4A43]">
                                {dest.summary}
                              </p>
                            </div>
                          </div>

                          {/* Card Action Footer */}
                          <div className="mt-5 pt-3 border-t border-[#E4DFD5] flex items-center justify-between gap-4">
                            <button
                              type="button"
                              onClick={() => setActiveDestination(dest)}
                              className="inline-flex items-center gap-1 text-xs text-[#1C1B18] hover:text-[#243B55] transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>閱讀手札</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleSave(dest, 'Day 1')}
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

                {/* Tier 3: Archival Text-Led Editorial Index Rows */}
                {archivalDestinations.length > 0 && (
                  <div className="pt-8 space-y-6">
                    <div className="flex items-center justify-between border-b border-[#E4DFD5] pb-3">
                      <h3 className="text-xs tracking-widest text-[#5E5A52]">
                        延伸靜謐檔案 · 深度慢行備選
                      </h3>
                      <span className="font-mono text-xs text-[#5E5A52] tabular-nums">
                        {archivalDestinations.length} 處
                      </span>
                    </div>

                    <div className="divide-y divide-[#E4DFD5] border-b border-[#E4DFD5]">
                      {archivalDestinations.map((dest) => {
                        const saved = savedMap.get(dest.id);
                        return (
                          <article
                            key={dest.id}
                            className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                          >
                            <div className="lg:col-span-4 space-y-1">
                              <div className="flex items-center gap-2 text-xs text-[#5E5A52]">
                                <span className="font-mono tabular-nums">{dest.index}</span>
                                <span aria-hidden="true">·</span>
                                <span>{dest.regionLabel}</span>
                                <span aria-hidden="true">·</span>
                                <span>{dest.category}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setActiveDestination(dest)}
                                className="text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B55]"
                              >
                                <h4 className="font-serif text-xl font-medium text-[#1C1B18] group-hover:text-[#243B55] transition-colors">
                                  {dest.name}
                                </h4>
                              </button>
                            </div>

                            <p className="lg:col-span-5 text-sm leading-relaxed text-[#4E4A43]">
                              {dest.summary}
                            </p>

                            <div className="lg:col-span-3 flex items-center lg:justify-end gap-5 pt-1">
                              <button
                                type="button"
                                onClick={() => setActiveDestination(dest)}
                                className="text-xs text-[#1C1B18] hover:text-[#243B55] underline underline-offset-4 decoration-[#E4DFD5] hover:decoration-[#243B55] whitespace-nowrap shrink-0"
                              >
                                檢視詳情
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleSave(dest, 'Day 2')}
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
              </>
            )}
          </div>
        </section>

        {/* Japanese Gastronomy Section */}
        <CulinarySection
          savedMap={savedMap}
          onSelectDestination={setActiveDestination}
          onToggleSave={handleToggleSave}
        />

        {/* Seasonal Philosophy Tabbed Section */}
        <SeasonalPhilosophy
          destinations={DESTINATIONS}
          onSelectDestination={setActiveDestination}
        />

        {/* Zen Essays Section */}
        <ZenEssays />

        {/* Quiet Travel Etiquette Section */}
        <section id="etiquette" className="py-20 sm:py-28 border-t border-[#E4DFD5] bg-[#F2EFE9]/55">
          <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xs tracking-widest text-[#5E5A52]">
                  行前手札 · 旅の作法
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1B18]">
                  融入風景的靜默禮儀
                </h2>
              </div>
              <p className="text-sm text-[#5E5A52] max-w-md leading-relaxed">
                守住日本空間裡的分寸感，本身就是對建築師、守寺僧侶與當地居民最溫柔的致意。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pt-4">
              {ETIQUETTE_GROUPS.map((group) => (
                <div key={group.number} className="space-y-6">
                  <div className="pb-3 border-b border-[#E4DFD5] flex items-baseline justify-between">
                    <h3 className="font-serif text-2xl font-medium text-[#1C1B18]">
                      {group.number}. {group.title}
                    </h3>
                    <span className="font-serif text-xs text-[#5E5A52]">
                      {group.japaneseTitle}
                    </span>
                  </div>

                  <dl className="space-y-5">
                    {group.items.map((item) => (
                      <div key={item.term} className="space-y-1">
                        <dt className="text-sm font-medium text-[#1C1B18]">{item.term}</dt>
                        <dd className="text-sm leading-relaxed text-[#5E5A52]">
                          {item.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4DFD5] bg-[#F9F7F3] py-12">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-serif text-lg text-[#1C1B18] block">餘白日本 · YOHAKU</span>
            <p className="text-xs text-[#5E5A52]">
              為靜心旅人編纂的日本建築、禪寺與四季指南。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#5E5A52]">
            <a href="#destinations" className="hover:text-[#1C1B18] transition-colors whitespace-nowrap">
              目的地目錄
            </a>
            <a href="#gastronomy" className="hover:text-[#1C1B18] transition-colors whitespace-nowrap">
              旬味食帖
            </a>
            <a href="#seasons" className="hover:text-[#1C1B18] transition-colors whitespace-nowrap">
              四季哲學
            </a>
            <a href="#journal" className="hover:text-[#1C1B18] transition-colors whitespace-nowrap">
              旅途隨筆
            </a>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="text-[#243B55] hover:underline underline-offset-4 whitespace-nowrap"
            >
              開啟我的行程手帳 ({itinerary.length})
            </button>
          </div>
        </div>
      </footer>

      {/* Destination Detail Monograph Modal */}
      <DestinationDetailModal
        destination={activeDestination}
        onClose={() => setActiveDestination(null)}
        isSaved={activeDestination ? savedMap.has(activeDestination.id) : false}
        savedDay={activeDestination ? savedMap.get(activeDestination.id)?.day : 'Day 1'}
        onToggleSave={handleToggleSave}
        onUpdateDay={handleUpdateDay}
      />

      {/* Personal Itinerary Slide-Over Drawer */}
      <ItineraryDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={itinerary}
        destinations={ALL_STOPS}
        onUpdateDay={handleUpdateDay}
        onUpdateNote={handleUpdateNote}
        onRemove={handleRemoveItem}
        onClearAll={handleClearAll}
        onSelectDestination={setActiveDestination}
      />
    </div>
  );
}
