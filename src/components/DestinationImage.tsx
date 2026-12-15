import { useState } from 'react';
import type { Destination } from '../data/travelData';

interface DestinationImageProps {
  destination: Destination;
  className?: string;
  aspectClass?: string;
}

function ArchivalMotifSvg({ motif }: { motif: Destination['archivalMotif'] }) {
  switch (motif) {
    case 'torii':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#5E5A52]/60" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M12 24 C28 20, 52 20, 68 24" />
          <path d="M18 32 H62" />
          <path d="M26 24 V66" />
          <path d="M54 24 V66" />
          <path d="M40 22 V32" />
        </svg>
      );
    case 'lattice':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#5E5A52]/60" fill="none" stroke="currentColor" strokeWidth="1.1">
          <rect x="16" y="16" width="48" height="48" />
          <path d="M32 16 V64 M48 16 V64 M16 32 H64 M16 48 H64" />
        </svg>
      );
    case 'horizon':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#5E5A52]/60" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="14" y="20" width="52" height="36" />
          <path d="M14 42 H66" />
          <circle cx="48" cy="31" r="4" />
        </svg>
      );
    case 'mountain':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#5E5A52]/60" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M10 58 L32 24 L48 46 L58 34 L70 58 Z" />
          <path d="M10 64 H70" />
        </svg>
      );
    case 'waves':
      return (
        <svg viewBox="0 0 80 80" className="w-12 h-12 text-[#5E5A52]/60" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="40" cy="40" r="24" />
          <circle cx="40" cy="40" r="15" />
          <circle cx="40" cy="40" r="6" />
        </svg>
      );
  }
}

export function DestinationImage({
  destination,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: DestinationImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!destination.imageUrl || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#EFECE4] border border-[#E4DFD5] flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
      >
        <ArchivalMotifSvg motif={destination.archivalMotif} />
        <span className="mt-4 font-serif text-lg text-[#1C1B18] tracking-wide">
          {destination.japaneseName}
        </span>
        <span className="mt-1 font-mono text-[11px] text-[#5E5A52] tabular-nums">
          {destination.coordinates}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EBE6DC] ${aspectClass} ${className}`}>
      <img
        src={destination.imageUrl}
        alt={`${destination.name} — ${destination.regionLabel}`}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
