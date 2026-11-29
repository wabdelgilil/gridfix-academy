import { useState, useEffect, useCallback, useRef } from 'react';
import type {
  VisualDeckData,
  VisualSlide,
  CurveGraphicData,
  PFCurveMarker,
} from '../../../data/visualDeck';

interface VisualDeckProps {
  deck: VisualDeckData;
  initialCollapsed?: boolean;
}

// SVG Path definitions for the 6 failure patterns
const curvePathCoords: Record<string, string> = {
  F: 'M 10 12 C 25 15, 35 48, 55 52 L 140 52', // Infant mortality: sharp drop then flat
  E: 'M 10 35 L 140 35', // Pure random: flat line throughout
  D: 'M 10 52 C 25 50, 40 38, 60 35 L 140 35', // Low start then stable
  C: 'M 10 52 C 40 48, 80 35, 140 12', // Fatigue: gradual increase with hours
  A: 'M 10 15 C 25 45, 45 52, 90 52 C 115 52, 130 35, 140 12', // Bathtub: drop, flat, sharp rise
  B: 'M 10 52 L 95 52 C 110 50, 125 35, 140 12', // Wear-out: flat, then sudden surge
};

export default function VisualDeck({
  deck,
  initialCollapsed = false,
}: VisualDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(initialCollapsed);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Interactive selection state for curves or markers inside a slide
  const [selectedCurve, setSelectedCurve] = useState<string | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<PFCurveMarker | null>(
    null
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const totalSlides = deck.slides.length;
  const currentSlide: VisualSlide = deck.slides[currentIndex] ?? deck.slides[0];

  // Reset internal selection when moving to another slide
  useEffect(() => {
    setSelectedCurve(null);
    setSelectedMarker(null);
  }, [currentIndex]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : 0));
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : totalSlides - 1));
  }, [totalSlides]);

  // Keyboard navigation
  useEffect(() => {
    if (isCollapsed) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;
      if (e.key === 'ArrowLeft' || e.key === 'Space') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev, isCollapsed]);

  // Autoplay
  useEffect(() => {
    if (!isPlaying || isCollapsed) return;
    const interval = setInterval(() => {
      goToNext();
    }, 7500);
    return () => clearInterval(interval);
  }, [isPlaying, isCollapsed, goToNext]);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  };

  if (isCollapsed) {
    return (
      <div className="my-6 rounded-2xl border border-brand-500/40 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-4 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/20 text-2xl text-brand-400 border border-brand-500/40 shadow-inner">
              📊
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  Visual Focus Deck • المسرح البصري الهندسي
                </span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
                  {totalSlides} شرائح هندسية حية
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-100">
                {deck.deckTitle}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCollapsed(false)}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all hover:bg-brand-500 shadow-md hover:shadow-brand-500/30 cursor-pointer"
          >
            <span>فتح المسرح البصري</span>
            <span>←</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`my-6 flex flex-col rounded-3xl border border-slate-700/80 bg-slate-950 text-slate-100 shadow-2xl transition-all duration-300 overflow-hidden ${
        isFullscreen
          ? 'fixed inset-0 z-50 m-0 rounded-none h-screen w-screen p-6 sm:p-10 justify-between'
          : ''
      }`}
      dir="rtl"
    >
      {/* 1. Header & Segmented Progress Bar */}
      <div className="border-b border-slate-800/80 bg-slate-900/90 px-4 sm:px-6 py-3.5 backdrop-blur-md">
        <div className="mb-3 flex items-center gap-1.5 w-full">
          {deck.slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className="group relative h-2 flex-1 rounded-full bg-slate-800 transition-all hover:h-2.5 cursor-pointer overflow-hidden"
              title={`شريحة ${idx + 1}: ${slide.title}`}
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'bg-gradient-to-r from-cyan-400 to-brand-500 w-full shadow-[0_0_12px_rgba(56,189,248,0.6)]'
                    : idx < currentIndex
                      ? 'bg-brand-600/70 w-full'
                      : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 text-sm text-cyan-300 border border-cyan-500/40">
              📐
            </span>
            <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-bold text-slate-200 border border-slate-700">
              {currentSlide.badge}
            </span>
            {currentSlide.badgeEn && (
              <span className="hidden sm:inline-block text-[11px] font-mono text-slate-400">
                {currentSlide.badgeEn}
              </span>
            )}
            <span className="rounded-lg bg-cyan-950/80 px-2.5 py-1 text-xs font-mono font-bold text-cyan-300 border border-cyan-800/60">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(totalSlides).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all border cursor-pointer ${
                isPlaying
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <span>{isPlaying ? '⏸ إيقاف' : '▶ تشغيل تلقائي'}</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-300 border border-slate-700 hover:bg-slate-700 transition-all cursor-pointer"
            >
              {isFullscreen ? '✕ تصغير' : '⛶ ملء الشاشة'}
            </button>

            {!isFullscreen && (
              <button
                type="button"
                onClick={() => setIsCollapsed(true)}
                className="rounded-xl bg-slate-800/80 px-2.5 py-1.5 text-xs text-slate-400 hover:bg-slate-700 hover:text-slate-200 border border-slate-700/50 cursor-pointer"
              >
                طي ▴
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Visual Stage Canvas */}
      <div className="flex-1 flex flex-col justify-between px-4 sm:px-10 py-6 sm:py-8 min-h-[440px]">
        {/* Title & Principle */}
        <div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-relaxed text-right mb-2">
            {currentSlide.title}
          </h2>
          <div className="mb-6 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/50 to-slate-900/60 p-3.5 sm:p-4 text-cyan-100 flex items-start gap-3">
            <span className="text-xl shrink-0">🔬</span>
            <p className="text-xs sm:text-sm font-bold leading-relaxed text-right">
              {currentSlide.technicalPrinciple}
            </p>
          </div>
        </div>

        {/* ================= DYNAMIC VISUAL GRAPHICS ================= */}
        <div className="my-auto">
          {/* A. 6 Curves SVG Visualizer */}
          {currentSlide.type === 'curves-graph' &&
            currentSlide.curvesPayload && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {currentSlide.curvesPayload.curves.map(
                    (curve: CurveGraphicData) => {
                      const isSelected =
                        selectedCurve === curve.letter ||
                        (!selectedCurve && curve.highlight);
                      const isRandom = curve.group === 'random';
                      const strokeColor = isRandom ? '#f43f5e' : '#14b8a6';

                      return (
                        <button
                          key={curve.letter}
                          type="button"
                          onClick={() => setSelectedCurve(curve.letter)}
                          className={`rounded-2xl border p-3 text-right transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? 'border-cyan-400 bg-cyan-950/40 shadow-[0_0_20px_rgba(56,189,248,0.2)] ring-1 ring-cyan-400'
                              : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between w-full mb-1">
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-lg text-xs font-black font-mono text-white ${
                                isRandom ? 'bg-rose-500' : 'bg-teal-500'
                              }`}
                            >
                              {curve.letter}
                            </span>
                            <span
                              className={`text-xs font-black font-mono ${isRandom ? 'text-rose-400' : 'text-teal-400'}`}
                            >
                              {curve.percent}
                            </span>
                          </div>

                          {/* Real Vector SVG Curve */}
                          <svg
                            viewBox="0 0 150 65"
                            className="w-full h-12 overflow-visible my-1"
                          >
                            <line
                              x1="8"
                              y1="58"
                              x2="142"
                              y2="58"
                              stroke="#334155"
                              strokeWidth="1"
                              strokeDasharray="3 3"
                            />
                            <line
                              x1="8"
                              y1="8"
                              x2="8"
                              y2="58"
                              stroke="#334155"
                              strokeWidth="1"
                            />
                            <path
                              d={curvePathCoords[curve.letter]}
                              fill="none"
                              stroke={strokeColor}
                              strokeWidth="3.5"
                              strokeLinecap="round"
                            />
                          </svg>

                          <div className="text-[11px] font-bold text-slate-200 truncate mt-1">
                            {curve.label}
                          </div>
                        </button>
                      );
                    }
                  )}
                </div>

                {/* Detailed Technical Insight of Selected Curve */}
                {(() => {
                  const active = currentSlide.curvesPayload.curves.find(
                    (c) =>
                      c.letter ===
                      (selectedCurve ||
                        currentSlide.curvesPayload?.curves.find(
                          (x) => x.highlight
                        )?.letter ||
                        'F')
                  );
                  if (!active) return null;
                  return (
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 text-right grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-1 border-b md:border-b-0 md:border-l border-slate-800 pb-3 md:pb-0 md:pl-4">
                        <div className="text-xs text-slate-400 mb-1">
                          النمط المفحوص:
                        </div>
                        <div className="text-base font-black text-white flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-xs text-white ${active.group === 'random' ? 'bg-rose-600' : 'bg-teal-600'}`}
                          >
                            النمط {active.letter} ({active.percent})
                          </span>
                          <span>{active.label}</span>
                        </div>
                        <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                          {active.description}
                        </p>
                      </div>
                      <div className="md:col-span-1 border-b md:border-b-0 md:border-l border-slate-800 pb-3 md:pb-0 md:pl-4">
                        <div className="text-xs text-slate-400 mb-1">
                          فيزياء وآلية الفشل (Failure Mechanism):
                        </div>
                        <div className="text-xs font-bold text-rose-300 bg-rose-950/30 p-2.5 rounded-xl border border-rose-900/50 leading-relaxed">
                          {active.failureMechanism}
                        </div>
                      </div>
                      <div className="md:col-span-1">
                        <div className="text-xs text-slate-400 mb-1">
                          الاستراتيجية الهندسية الصائبة:
                        </div>
                        <div className="text-xs font-bold text-emerald-300 bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-900/50 leading-relaxed">
                          {active.suitableStrategy}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

          {/* B. Full Interactive P-F Curve SVG Graph */}
          {currentSlide.type === 'pf-curve-graph' &&
            currentSlide.pfCurvePayload && (
              <div className="space-y-4">
                {/* Actual P-F Curve SVG */}
                <div
                  className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 sm:p-6 relative overflow-hidden"
                  dir="ltr"
                >
                  <svg
                    viewBox="0 0 600 240"
                    className="w-full h-48 sm:h-60 overflow-visible"
                  >
                    <defs>
                      <linearGradient
                        id="pfGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#14b8a6"
                          stopOpacity="0.4"
                        />
                        <stop
                          offset="60%"
                          stopColor="#f59e0b"
                          stopOpacity="0.3"
                        />
                        <stop
                          offset="100%"
                          stopColor="#f43f5e"
                          stopOpacity="0.4"
                        />
                      </linearGradient>
                    </defs>

                    {/* Axes */}
                    <line
                      x1="40"
                      y1="210"
                      x2="580"
                      y2="210"
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="40"
                      y1="20"
                      x2="40"
                      y2="210"
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                    <text
                      x="540"
                      y="230"
                      fill="#94a3b8"
                      fontSize="12"
                      fontWeight="bold"
                    >
                      Time (الزمن) →
                    </text>
                    <text
                      x="45"
                      y="25"
                      fill="#94a3b8"
                      fontSize="12"
                      fontWeight="bold"
                    >
                      Condition (الحالة التشغيلية)
                    </text>

                    {/* P-F Interval Fill Band */}
                    <rect
                      x="180"
                      y="20"
                      width="360"
                      height="190"
                      fill="url(#pfGradient)"
                      opacity="0.15"
                    />
                    <line
                      x1="180"
                      y1="20"
                      x2="180"
                      y2="210"
                      stroke="#14b8a6"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="540"
                      y1="20"
                      x2="540"
                      y2="210"
                      stroke="#f43f5e"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />

                    {/* Point Labels */}
                    <text
                      x="180"
                      y="15"
                      fill="#14b8a6"
                      fontSize="12"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      Point P
                    </text>
                    <text
                      x="535"
                      y="15"
                      fill="#f43f5e"
                      fontSize="12"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      Point F
                    </text>

                    {/* The Decaying Curve Path */}
                    <path
                      d="M 40 45 C 100 45, 180 50, 260 85 C 340 120, 420 170, 540 205"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />

                    {/* Interactive Tech Markers along the curve */}
                    {currentSlide.pfCurvePayload.markers.map(
                      (marker: PFCurveMarker, idx: number) => {
                        const cx = 40 + (marker.x / 100) * 500;
                        // Approximate curve Y coordinate
                        const t = marker.x / 100;
                        const cy = 45 + Math.pow(t, 2.2) * 160;
                        const isSelected = selectedMarker?.name === marker.name;

                        return (
                          <g
                            key={idx}
                            className="cursor-pointer group"
                            onClick={() => setSelectedMarker(marker)}
                          >
                            <circle
                              cx={cx}
                              cy={cy}
                              r={isSelected ? 9 : 6}
                              fill={marker.color}
                              stroke="#ffffff"
                              strokeWidth={isSelected ? 3 : 1.5}
                              className="transition-all duration-200 group-hover:scale-125"
                            />
                            <text
                              x={cx}
                              y={cy - 12}
                              fill="#ffffff"
                              fontSize="10"
                              fontWeight="bold"
                              textAnchor="middle"
                              className="bg-slate-900"
                            >
                              {marker.nameEn}
                            </text>
                          </g>
                        );
                      }
                    )}
                  </svg>

                  <div className="mt-2 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-2">
                    <span>
                      💡 انقر على أي نقطة ملونة على المنحنى لاستكشاف تقنية الفحص
                      وتصاعد التكلفة المالية
                    </span>
                    <span className="font-mono font-bold text-cyan-400">
                      {currentSlide.pfCurvePayload.intervalFormula}
                    </span>
                  </div>
                </div>

                {/* Marker Detail Card */}
                {selectedMarker && (
                  <div className="rounded-2xl border border-cyan-500/40 bg-slate-900/90 p-4 sm:p-5 text-right grid grid-cols-1 sm:grid-cols-4 gap-4 animate-fadeIn">
                    <div>
                      <div className="text-xs text-slate-400 mb-0.5">
                        التقنية المستخدمة:
                      </div>
                      <div className="text-sm font-black text-cyan-300">
                        {selectedMarker.name}
                      </div>
                      <div className="text-xs text-slate-300 mt-1">
                        {selectedMarker.technology}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-0.5">
                        مضاعف التكلفة:
                      </div>
                      <div className="text-lg font-black text-amber-400 font-mono">
                        {selectedMarker.costMultiplier}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-0.5">
                        التكلفة المالية التقديرية:
                      </div>
                      <div className="text-base font-black text-rose-400 font-mono">
                        {selectedMarker.estimatedCost}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-0.5">
                        المهلة المتبقية قبل الانهيار:
                      </div>
                      <div className="text-sm font-bold text-emerald-300">
                        {selectedMarker.timeRemaining}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

          {/* C. Mathematical Formula Board */}
          {currentSlide.type === 'formula-board' &&
            currentSlide.formulaPayload && (
              <div className="space-y-4">
                <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-b from-slate-900 to-slate-950 p-6 sm:p-8 text-center shadow-2xl">
                  <div className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-2">
                    {currentSlide.formulaPayload.formulaName}
                  </div>
                  {/* Mathematical equation in Cambria Math */}
                  <div
                    className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-white py-4 tracking-wide font-mono"
                    dir="ltr"
                  >
                    {currentSlide.formulaPayload.expression}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
                    {currentSlide.formulaPayload.context}
                  </p>
                </div>

                {/* Variables Breakdown Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {currentSlide.formulaPayload.variables.map((v, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 text-right"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="font-mono font-black text-sm text-cyan-400 px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800"
                          dir="ltr"
                        >
                          {v.symbol}
                        </span>
                        <span className="text-xs font-bold text-slate-200">
                          {v.name}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {v.meaning}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Operational Rule */}
                <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-3.5 sm:p-4 text-amber-200 text-xs sm:text-sm font-bold flex items-center gap-3 text-right">
                  <span className="text-lg">⚖️</span>
                  <span>{currentSlide.formulaPayload.operationalRule}</span>
                </div>
              </div>
            )}

          {/* D. Proportion Bar */}
          {currentSlide.type === 'proportion-bar' &&
            currentSlide.proportionPayload && (
              <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 text-right">
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                  📊 {currentSlide.proportionPayload.title}
                </h3>

                {/* Dual Visual Bar */}
                <div className="h-10 w-full rounded-2xl overflow-hidden flex border border-slate-700 shadow-inner font-mono font-black text-sm">
                  <div
                    className="bg-rose-500 flex items-center justify-center text-white transition-all shadow-[inset_0_0_15px_rgba(0,0,0,0.3)]"
                    style={{
                      width: `${currentSlide.proportionPayload.left.percent}%`,
                    }}
                  >
                    {currentSlide.proportionPayload.left.percent}% عشوائي
                  </div>
                  <div
                    className="bg-teal-500 flex items-center justify-center text-white transition-all shadow-[inset_0_0_15px_rgba(0,0,0,0.3)] text-xs font-bold"
                    style={{
                      width: `${currentSlide.proportionPayload.right.percent}%`,
                    }}
                  >
                    {currentSlide.proportionPayload.right.percent}%
                  </div>
                </div>

                {/* Two Column Context Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-rose-500/40 bg-rose-950/20 p-4">
                    <div className="text-rose-400 font-bold text-sm mb-1">
                      {currentSlide.proportionPayload.left.label}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {currentSlide.proportionPayload.left.desc}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-teal-500/40 bg-teal-950/20 p-4">
                    <div className="text-teal-400 font-bold text-sm mb-1">
                      {currentSlide.proportionPayload.right.label}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {currentSlide.proportionPayload.right.desc}
                    </p>
                  </div>
                </div>

                {/* Implications */}
                <div className="border-t border-slate-800 pt-4">
                  <div className="text-xs font-bold text-slate-400 mb-2">
                    الاستنتاجات الهندسية المترتبة:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {currentSlide.proportionPayload.implications.map(
                      (imp, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800"
                        >
                          <span className="text-cyan-400 font-black">←</span>
                          <span>{imp}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}

          {/* E. Morph Contrast */}
          {currentSlide.type === 'morph-contrast' &&
            currentSlide.contrastPayload && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Bad side */}
                <div className="rounded-3xl border border-rose-500/40 bg-gradient-to-b from-rose-950/30 to-slate-900/80 p-5 sm:p-6 text-right">
                  <div className="flex items-center gap-2 mb-2 text-rose-400 font-black text-base">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/20 border border-rose-500/40 text-xs">
                      ✕
                    </span>
                    <span>{currentSlide.contrastPayload.bad.title}</span>
                  </div>
                  <div className="text-sm font-bold text-white mb-3">
                    {currentSlide.contrastPayload.bad.subtitle}
                  </div>
                  <div className="space-y-2 mb-4">
                    {currentSlide.contrastPayload.bad.practices.map(
                      (p, idx) => (
                        <div
                          key={idx}
                          className="text-xs text-slate-300 flex items-start gap-2"
                        >
                          <span className="text-rose-400 shrink-0">•</span>
                          <span>{p}</span>
                        </div>
                      )
                    )}
                  </div>
                  <div className="rounded-xl border border-rose-800 bg-rose-950/40 p-2.5 text-xs font-bold text-rose-200">
                    الأثر المالي:{' '}
                    {currentSlide.contrastPayload.bad.financialImpact}
                  </div>
                </div>

                {/* Good side */}
                <div className="rounded-3xl border border-emerald-500/40 bg-gradient-to-b from-emerald-950/30 to-slate-900/80 p-5 sm:p-6 text-right shadow-[0_0_25px_rgba(16,185,129,0.1)]">
                  <div className="flex items-center gap-2 mb-2 text-emerald-400 font-black text-base">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/40 text-xs">
                      ✓
                    </span>
                    <span>{currentSlide.contrastPayload.good.title}</span>
                  </div>
                  <div className="text-sm font-bold text-white mb-3">
                    {currentSlide.contrastPayload.good.subtitle}
                  </div>
                  <div className="space-y-2 mb-4">
                    {currentSlide.contrastPayload.good.practices.map(
                      (p, idx) => (
                        <div
                          key={idx}
                          className="text-xs text-slate-300 flex items-start gap-2"
                        >
                          <span className="text-emerald-400 shrink-0">•</span>
                          <span>{p}</span>
                        </div>
                      )
                    )}
                  </div>
                  <div className="rounded-xl border border-emerald-800 bg-emerald-950/40 p-2.5 text-xs font-bold text-emerald-200">
                    الأثر المالي:{' '}
                    {currentSlide.contrastPayload.good.financialImpact}
                  </div>
                </div>
              </div>
            )}

          {/* F. Decision Flow */}
          {currentSlide.type === 'decision-flow' &&
            currentSlide.flowPayload && (
              <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 text-right">
                <h3 className="text-base sm:text-lg font-bold text-white mb-3">
                  🔄 {currentSlide.flowPayload.title}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {currentSlide.flowPayload.nodes.map((node) => (
                    <div
                      key={node.step}
                      className={`rounded-2xl border p-4 text-right flex flex-col justify-between ${
                        node.outcomeType === 'danger'
                          ? 'border-rose-500/40 bg-rose-950/20'
                          : node.outcomeType === 'success'
                            ? 'border-emerald-500/40 bg-emerald-950/20'
                            : node.outcomeType === 'warning'
                              ? 'border-amber-500/40 bg-amber-950/20'
                              : 'border-slate-800 bg-slate-950'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-xs font-mono font-bold text-cyan-300">
                            {node.step}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                            محطة فحص
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-white mb-1.5">
                          {node.questionOrAction}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {node.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>

        {/* Bilingual Term Footer Badge */}
        {currentSlide.bilingualTerm && (
          <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-4 border-t border-slate-900 text-xs">
            <span className="text-slate-400">المصطلح المعتمد في المنهج:</span>
            <span className="rounded-lg bg-slate-800 px-2.5 py-1 font-bold text-slate-200 border border-slate-700">
              {currentSlide.bilingualTerm.ar}
            </span>
            <span
              className="rounded-lg bg-slate-800/60 px-2.5 py-1 font-mono text-cyan-400 border border-slate-700/60"
              dir="ltr"
            >
              ({currentSlide.bilingualTerm.en})
            </span>
          </div>
        )}
      </div>

      {/* 3. Navigation Controls Bar */}
      <div className="border-t border-slate-800/80 bg-slate-900/90 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={goToPrev}
          disabled={currentIndex === 0}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-xs sm:text-sm font-bold text-slate-200 transition-all hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-700/60 cursor-pointer"
        >
          <span>→</span>
          <span>السابق</span>
        </button>

        <div className="hidden sm:flex items-center gap-1.5">
          {deck.slides.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={() => setCurrentIndex(dotIdx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                dotIdx === currentIndex
                  ? 'w-6 bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.5)]'
                  : 'w-2 bg-slate-700 hover:bg-slate-600'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goToNext}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 px-5 py-2 text-xs sm:text-sm font-bold text-white transition-all hover:from-brand-500 hover:to-cyan-500 shadow-md hover:shadow-cyan-500/20 border border-cyan-500/40 cursor-pointer"
        >
          <span>
            {currentIndex === totalSlides - 1 ? 'إعادة العرض ↺' : 'التالي'}
          </span>
          <span>←</span>
        </button>
      </div>
    </div>
  );
}
