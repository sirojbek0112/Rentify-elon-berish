import { useState } from 'react';
import { CategoryConfig } from '../../types/rentify';

function MotifArtwork({
  motif,
  label,
}: {
  motif: CategoryConfig['motif'];
  label: string;
}) {
  const palette: Record<
    CategoryConfig['motif'],
    { bg: string; stroke: string; accent: string; indexLabel: string }
  > = {
    villa: { bg: 'from-[#101A2E] via-[#162238] to-[#0B1220]', stroke: '#477BFF', accent: '#D6B36A', indexLabel: 'HOME' },
    auto: { bg: 'from-[#0E1626] via-[#192438] to-[#0B1220]', stroke: '#477BFF', accent: '#D6B36A', indexLabel: 'AUTO' },
    cinema: { bg: 'from-[#0F172A] via-[#172133] to-[#0B1220]', stroke: '#477BFF', accent: '#94A3B8', indexLabel: 'TECH' },
    crane: { bg: 'from-[#141C2B] via-[#1E2534] to-[#0B1220]', stroke: '#D6B36A', accent: '#477BFF', indexLabel: 'TOOLS' },
    studio: { bg: 'from-[#172033] via-[#1E293B] to-[#0F172A]', stroke: '#94A3B8', accent: '#D6B36A', indexLabel: 'SPACE' },
    fashion: { bg: 'from-[#1B1926] via-[#221F30] to-[#0B1220]', stroke: '#D6B36A', accent: '#E2E8F0', indexLabel: 'FASHION' },
    events: { bg: 'from-[#111930] via-[#192647] to-[#0B1220]', stroke: '#477BFF', accent: '#D6B36A', indexLabel: 'EVENTS' },
    sport: { bg: 'from-[#0E1929] via-[#152840] to-[#0B1220]', stroke: '#477BFF', accent: '#E2E8F0', indexLabel: 'SPORT' },
    living: { bg: 'from-[#191E2A] via-[#212838] to-[#0B1220]', stroke: '#D6B36A', accent: '#94A3B8', indexLabel: 'LIVING' },
    storage: { bg: 'from-[#121926] via-[#1B2537] to-[#0B1220]', stroke: '#64748B', accent: '#477BFF', indexLabel: 'STORAGE' },
    lifestyle: { bg: 'from-[#0F1A2C] via-[#182742] to-[#0B1220]', stroke: '#D6B36A', accent: '#477BFF', indexLabel: 'LIFESTYLE' },
    business: { bg: 'from-[#101828] via-[#192438] to-[#0B1220]', stroke: '#D6B36A', accent: '#477BFF', indexLabel: 'BUSINESS' },
  };
  const theme = palette[motif];

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${theme.bg} flex items-center justify-center`}
      role="img"
      aria-label={label}
    >
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 w-full h-full opacity-90"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`glow-${motif}`} cx="70%" cy="28%" r="65%">
            <stop offset="0%" stopColor={theme.stroke} stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#glow-${motif})`} />

        {/* Architectural perspective grid */}
        <path
          d="M0 230 H400 M0 190 H400 M0 150 H400 M80 0 V300 M200 0 V300 M320 0 V300"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />

        {motif === 'fashion' && (
          <g transform="translate(200 150)">
            <path d="M-28 -78 C-14 -92 14 -92 28 -78 L58 68 L-58 68 Z" stroke={theme.stroke} strokeWidth="1.25" />
            <path d="M0 -88 V68" stroke="rgba(255,255,255,0.22)" strokeDasharray="3 5" />
            <circle cx="0" cy="-35" r="34" stroke={theme.accent} strokeOpacity="0.35" strokeWidth="1" />
          </g>
        )}

        {motif === 'events' && (
          <g transform="translate(200 155)">
            <path d="M-120 -55 Q0 -115 120 -55 V45 Q0 -15 -120 45 Z" stroke={theme.stroke} strokeWidth="1.4" />
            <path d="M-85 -38 V32 M-42 -50 V20 M0 -56 V14 M42 -50 V20 M85 -38 V32" stroke="rgba(255,255,255,0.22)" />
            <path d="M-110 75 L-45 -18 M110 75 L45 -18" stroke={theme.accent} strokeOpacity="0.4" strokeWidth="1" />
          </g>
        )}

        {motif === 'sport' && (
          <g transform="translate(200 165)">
            <path d="M-150 55 L-65 -45 L-15 12 L42 -78 L150 55" stroke={theme.stroke} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M-15 12 L25 -50 L68 18" stroke={theme.accent} strokeOpacity="0.55" strokeWidth="1" />
            <line x1="-150" y1="55" x2="150" y2="55" stroke="rgba(255,255,255,0.2)" />
          </g>
        )}

        {motif === 'living' && (
          <g transform="translate(200 162)">
            <rect x="-112" y="-12" width="224" height="58" rx="10" stroke={theme.stroke} strokeWidth="1.35" />
            <path d="M-86 -12 V-44 C-86 -52 -78 -56 -68 -56 H68 C78 -56 86 -52 86 -44 V-12" stroke="rgba(255,255,255,0.35)" />
            <line x1="-90" y1="46" x2="-90" y2="62" stroke={theme.stroke} />
            <line x1="90" y1="46" x2="90" y2="62" stroke={theme.stroke} />
          </g>
        )}

        {motif === 'storage' && (
          <g transform="translate(200 155)">
            <polygon points="-95,-42 0,-78 95,-42 95,48 0,84 -95,48" stroke={theme.stroke} strokeWidth="1.3" />
            <path d="M0 -78 V84 M-95 -42 L0 -6 L95 -42" stroke="rgba(255,255,255,0.28)" />
            <path d="M-65 -2 L-65 36 M-35 10 L-35 48 M35 10 L35 48 M65 -2 L65 36" stroke={theme.accent} strokeOpacity="0.55" />
          </g>
        )}

        {motif === 'lifestyle' && (
          <g transform="translate(200 162)">
            <path d="M-118 22 L112 22 L88 52 L-92 52 Z" stroke={theme.stroke} strokeWidth="1.4" />
            <path d="M-60 22 L-10 -38 L78 -12 L92 22" stroke="rgba(255,255,255,0.35)" />
            <path d="M-140 68 Q-70 58 0 68 T140 68" stroke={theme.accent} strokeOpacity="0.45" />
          </g>
        )}

        {(motif === 'business' || motif === 'villa' || motif === 'auto' || motif === 'cinema' || motif === 'crane' || motif === 'studio') && (
          <g transform="translate(200 150)">
            <rect x="-82" y="-62" width="164" height="124" stroke={theme.stroke} strokeWidth="1.25" strokeOpacity="0.7" />
            <rect x="-54" y="-34" width="108" height="68" stroke={theme.accent} strokeWidth="1" strokeOpacity="0.5" />
            <line x1="-82" y1="-62" x2="82" y2="62" stroke="rgba(255,255,255,0.12)" />
            <line x1="82" y1="-62" x2="-82" y2="62" stroke="rgba(255,255,255,0.12)" />
          </g>
        )}
      </svg>

      <div className="relative z-10 text-center px-6">
        <div className="font-mono text-[11px] tracking-[0.26em] text-white/55 mb-2">
          {theme.indexLabel}
        </div>
        <div className="font-display text-xl sm:text-2xl text-white/92 font-medium tracking-tight max-w-[16ch] mx-auto leading-snug">
          {label}
        </div>
      </div>
    </div>
  );
}

export function CategoryVisual({
  src,
  alt,
  motif,
  className = '',
  imgClassName = '',
}: {
  src?: string;
  alt: string;
  motif: CategoryConfig['motif'];
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`w-full h-full ${className}`}>
        <MotifArtwork motif={motif} label={alt} />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#141C2B] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
