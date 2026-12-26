import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useApp } from '../components/layout/AppContext';
import { CATEGORIES, CITIES } from '../data/categories';
import { formatShortUZS, formatUZS } from '../i18n/translations';
import { CategoryVisual } from '../components/visuals/CategoryVisual';
import { CategorySlug } from '../types/rentify';
import { CINEMATIC_EASE } from '../components/motion/MotionPrimitives';

const HUB_LABELS = [
  { name: 'Bukhara', x: 24, y: 60 },
  { name: 'Samarkand', x: 42, y: 63 },
  { name: 'Tashkent', x: 60, y: 40 },
  { name: 'Chimgan', x: 76, y: 24 },
  { name: 'Fergana', x: 86, y: 50 },
];

export function MapExplorerPage() {
  const { listings, language, navigate } = useApp();
  const [city, setCity] = useState<string>('All Uzbekistan');
  const [category, setCategory] = useState<CategorySlug | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>(listings[0]?.id || '');

  const visible = useMemo(() => {
    return listings.filter((l) => {
      if (city !== 'All Uzbekistan' && l.city !== city) return false;
      if (category !== 'all' && l.category !== category) return false;
      return true;
    });
  }, [listings, city, category]);

  const selected = visible.find((l) => l.id === selectedId) || visible[0];

  return (
    <div className="min-h-screen pt-20 pb-20 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#477BFF]">
              Regional discovery
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#101828] dark:text-white mt-1">
              Rentify Map Explorer
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-10 px-3.5 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.1] dark:border-white/[0.1] text-xs font-medium text-[#101828] dark:text-white"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as CategorySlug | 'all')}
              className="h-10 px-3.5 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.1] dark:border-white/[0.1] text-xs font-medium text-[#101828] dark:text-white"
            >
              <option value="all">All categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name[language]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-start">
          {/* Interactive Stylized Regional Map Canvas */}
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden bg-[#0E1626] border border-[#101828]/[0.1] dark:border-white/[0.1] aspect-[16/10] sm:aspect-[16/9]">
            {/* Cartographic grid & stylized Uzbekistan silhouette */}
            <svg
              viewBox="0 0 100 72"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
              aria-label="Interactive regional map of Uzbekistan rental hubs"
            >
              <defs>
                <radialGradient id="mapGlow" cx="62%" cy="40%" r="55%">
                  <stop offset="0%" stopColor="#477BFF" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="100" height="72" fill="#0B1220" />
              <rect width="100" height="72" fill="url(#mapGlow)" />

              {/* Subtle graticule lines */}
              {[12, 24, 36, 48, 60].map((y) => (
                <line key={`h-${y}`} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="0.2" />
              ))}
              {[20, 40, 60, 80].map((x) => (
                <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="72" stroke="rgba(255,255,255,0.05)" strokeWidth="0.2" />
              ))}

              {/* Simplified stylized territory contour */}
              <path
                d="M6,26 L18,22 L30,30 L42,32 L54,24 L66,18 L82,20 L88,36 L94,48 L82,58 L70,50 L56,56 L42,68 L28,66 L14,54 L8,42 Z"
                fill="#141C2B"
                stroke="rgba(71,123,255,0.38)"
                strokeWidth="0.45"
              />

              {/* Subtle route links between hubs */}
              <path
                d="M24,60 Q33,56 42,63 T60,40 L76,24 M60,40 L86,50"
                fill="none"
                stroke="rgba(214,179,106,0.28)"
                strokeDasharray="1 1.2"
                strokeWidth="0.35"
              />

              {/* Hub labels */}
              {HUB_LABELS.map((hub) => (
                <g key={hub.name} transform={`translate(${hub.x} ${hub.y})`}>
                  <circle r="0.9" fill="#D6B36A" opacity="0.6" />
                  <text
                    x="1.6"
                    y="0.5"
                    fill="rgba(255,255,255,0.48)"
                    fontSize="2.1"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {hub.name.toUpperCase()}
                  </text>
                </g>
              ))}
            </svg>

            {/* Interactive Listing Price Markers */}
            {visible.map((item) => {
              const active = selected?.id === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: active ? 1.12 : 1, opacity: 1 }}
                  transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
                  style={{ left: `${item.coordinates.x}%`, top: `${item.coordinates.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full font-mono text-[10px] font-medium whitespace-nowrap shadow-lg transition-colors ${
                    active
                      ? 'bg-[#477BFF] text-white z-20 ring-4 ring-[#477BFF]/30'
                      : 'bg-white text-[#101828] hover:bg-[#D6B36A] z-10'
                  }`}
                >
                  {formatShortUZS(item.pricePerDay)}
                </motion.button>
              );
            })}

            {/* Selected Asset Floating Preview */}
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
                onClick={() => navigate('listing', selected.id)}
                className="hidden sm:flex absolute bottom-4 left-4 right-4 max-w-md rounded-2xl bg-[#0B1220]/92 backdrop-blur-xl border border-white/15 p-3 gap-3.5 cursor-pointer hover:border-[#477BFF] transition-colors"
              >
                <div className="w-24 aspect-[4/3] rounded-xl overflow-hidden shrink-0">
                  <CategoryVisual
                    src={selected.image}
                    alt={selected.title[language]}
                    motif={selected.motif}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5 text-white">
                  <div>
                    <div className="text-[10px] font-mono text-[#D6B36A] uppercase tracking-wider">
                      {selected.city} · {selected.district}
                    </div>
                    <div className="text-sm font-semibold truncate mt-0.5">
                      {selected.title[language]}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono tabular-nums">
                      {formatUZS(selected.pricePerDay)}/d
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#477BFF] font-medium">
                      View <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="absolute top-3.5 left-4 text-[10px] font-mono text-white/50 tracking-wider uppercase">
              Schematic hub coordinates · Click a price marker
            </div>
          </div>

          {/* Right Split List */}
          <div className="lg:col-span-4 space-y-3 max-h-[540px] overflow-y-auto pr-1">
            {visible.map((item) => {
              const active = selected?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full p-3.5 rounded-2xl text-left flex gap-3 border transition-colors ${
                    active
                      ? 'bg-white dark:bg-[#192438] border-[#477BFF]'
                      : 'bg-white dark:bg-[#141C2B] border-[#101828]/[0.08] dark:border-white/[0.08] hover:border-[#477BFF]/40'
                  }`}
                >
                  <div className="w-20 aspect-[4/3] rounded-lg overflow-hidden shrink-0">
                    <CategoryVisual
                      src={item.image}
                      alt={item.title[language]}
                      motif={item.motif}
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-semibold text-[#101828] dark:text-white line-clamp-1">
                        {item.title[language]}
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-[#667085] mt-0.5">
                        <MapPin className="w-3 h-3" />
                        <span>
                          {item.city}, {item.district}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-mono text-xs font-medium text-[#101828] dark:text-slate-200 tabular-nums">
                        {formatShortUZS(item.pricePerDay)}/d
                      </span>
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('listing', item.id);
                        }}
                        className="text-[11px] font-medium text-[#477BFF] hover:underline"
                      >
                        Open →
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
