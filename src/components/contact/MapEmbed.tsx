'use client';
import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { mapsQuery, site } from '@/content/site';

// Google Maps sets its own cookies, so the iframe loads only when the visitor asks for it.
export function MapEmbed({ className = '' }: { className?: string }) {
  const [show, setShow] = useState(false);
  if (show) {
    return (
      <iframe
        title={`Map showing ${site.name}`}
        src={`https://maps.google.com/maps?q=${mapsQuery}&z=16&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`h-full w-full border-0 ${className}`}
      />
    );
  }
  return (
    <div className={`relative grid h-full w-full place-items-center overflow-hidden bg-green-deep text-cream ${className}`}>
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.12]" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <path d="M-10 210 C 80 190, 150 230, 240 170 S 360 120, 420 140" />
          <path d="M60 -10 C 90 80, 70 160, 120 310" />
          <path d="M-10 90 L 420 60" />
          <path d="M250 -10 C 230 90, 280 200, 260 310" />
          <path d="M-10 140 C 100 130, 200 110, 420 230" strokeDasharray="4 6" />
        </g>
      </svg>
      <div className="relative text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-cream text-green-deep shadow-lg">
          <MapPin className="size-6" aria-hidden />
        </span>
        <p className="mt-4 font-display text-2xl">Park Avenue, Gymkhana Road</p>
        <button type="button" onClick={() => setShow(true)} className="mt-4 min-h-11 rounded-full border border-cream/40 px-5 text-sm font-semibold transition-colors hover:bg-cream hover:text-green-deep">
          Load Google Map
        </button>
        <p className="mt-2 text-xs text-cream/60">Loads content and cookies from Google.</p>
      </div>
    </div>
  );
}
