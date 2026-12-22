'use client';

import { useState } from 'react';

interface MapIssueMarker {
  id: string;
  label: string;
  category: string;
  department: string;
  location: string;
  stage: 'Reported' | 'In Progress' | 'Resolved';
  progressPct: number;
  x: number;
  y: number;
  color: string;
}

const DEFAULT_MARKER: MapIssueMarker = {
  id: 'roads',
  label: 'Pothole & curb repair',
  category: 'Roads',
  department: 'Roads & Infrastructure',
  location: 'Central Ave & 4th Cross',
  stage: 'In Progress',
  progressPct: 66,
  x: 34,
  y: 38,
  color: '#0047FF',
};

const MAP_MARKERS: readonly MapIssueMarker[] = [
  DEFAULT_MARKER,
  {
    id: 'water',
    label: 'Storm drain blockage',
    category: 'Water',
    department: 'Water & Drainage',
    location: 'Canal Road Junction',
    stage: 'Resolved',
    progressPct: 100,
    x: 68,
    y: 62,
    color: '#059669',
  },
  {
    id: 'electricity',
    label: 'Streetlight outage',
    category: 'Electricity',
    department: 'Electricity & Streetlights',
    location: 'West Park Boulevard',
    stage: 'Reported',
    progressPct: 33,
    x: 24,
    y: 68,
    color: '#0047FF',
  },
  {
    id: 'traffic',
    label: 'Signal timing fault',
    category: 'Traffic',
    department: 'Traffic & Mobility',
    location: 'Ring Road Roundabout',
    stage: 'In Progress',
    progressPct: 66,
    x: 56,
    y: 30,
    color: '#0047FF',
  },
  {
    id: 'waste',
    label: 'Overflowing public bin',
    category: 'Waste',
    department: 'Waste Management',
    location: 'Market Street East',
    stage: 'Resolved',
    progressPct: 100,
    x: 78,
    y: 36,
    color: '#059669',
  },
] as const;

const DISPATCH_HUB = { x: 50, y: 50 };

const STAGE_STYLES: Record<
  MapIssueMarker['stage'],
  { pill: string; dot: string; bar: string }
> = {
  Reported: {
    pill: 'bg-[#E8EDFF] text-[#00228A] border-[#0047FF]/25',
    dot: 'bg-[#0047FF]',
    bar: 'bg-[#0047FF]',
  },
  'In Progress': {
    pill: 'bg-[#FEF3C7] text-[#92400E] border-[#D97706]/25',
    dot: 'bg-[#D97706]',
    bar: 'bg-gradient-to-r from-[#0047FF] to-[#5B45F5]',
  },
  Resolved: {
    pill: 'bg-[#ECFDF5] text-[#065F46] border-[#059669]/25',
    dot: 'bg-[#059669]',
    bar: 'bg-[#059669]',
  },
};

export function LandingHeroVisual() {
  const [selectedId, setSelectedId] = useState<string>('roads');
  const activeMarker = MAP_MARKERS.find((m) => m.id === selectedId) ?? DEFAULT_MARKER;
  const stageStyle = STAGE_STYLES[activeMarker.stage];

  return (
    <div className="liquid-glass-strong relative mx-auto w-full max-w-[560px] rounded-[24px] p-4 sm:p-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5D7E6]/60 pb-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#0047FF]" aria-hidden="true" />
          <span className="font-display text-sm font-bold text-[#191B25]">Live Civic Map</span>
        </div>
        <span className="rounded-full bg-[#E8EDFF] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#00228A]">
          LIVE TELEMETRY
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter map issues">
        {MAP_MARKERS.map((marker) => {
          const isSelected = marker.id === activeMarker.id;
          return (
            <button
              key={marker.id}
              type="button"
              onClick={() => setSelectedId(marker.id)}
              aria-pressed={isSelected}
              className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-all ${
                isSelected
                  ? 'bg-[#0047FF] text-white shadow-[0_6px_14px_-4px_rgba(0,71,255,0.45)]'
                  : 'border border-[#D5D7E6] bg-white/75 text-[#434657] hover:border-[#0047FF]/40 hover:text-[#191B25]'
              }`}
            >
              {marker.category}
            </button>
          );
        })}
      </div>

      {/* Map Canvas */}
      <div className="cl-map-surface relative mt-3.5 h-[260px] w-full overflow-hidden rounded-2xl border border-[#D5D7E6]/80 sm:h-[285px]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Subtle street grid */}
          <path
            d="M0 22 H100 M0 50 H100 M0 78 H100 M20 0 V100 M50 0 V100 M80 0 V100"
            stroke="rgba(25, 27, 37, 0.07)"
            strokeWidth="0.45"
          />
          <path
            d="M8 86 Q 42 52 92 14"
            fill="none"
            stroke="rgba(0, 71, 255, 0.16)"
            strokeWidth="1.2"
          />
          {/* Animated route line from Dispatch Hub to selected marker */}
          <line
            x1={DISPATCH_HUB.x}
            y1={DISPATCH_HUB.y}
            x2={activeMarker.x}
            y2={activeMarker.y}
            stroke="#0047FF"
            strokeWidth="0.8"
            strokeDasharray="2.5 2"
            className="cl-animate-dash-flow"
          />
        </svg>

        {/* Central Dispatch Hub */}
        <div
          style={{ left: `${DISPATCH_HUB.x}%`, top: `${DISPATCH_HUB.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#0B1228] font-mono text-[9px] font-bold text-[#EFFF00] shadow-md">
            HUB
          </div>
        </div>

        {/* Interactive Pins */}
        {MAP_MARKERS.map((marker) => {
          const isSelected = marker.id === activeMarker.id;
          return (
            <button
              key={marker.id}
              type="button"
              onClick={() => setSelectedId(marker.id)}
              aria-label={`Inspect ${marker.category} issue: ${marker.label}`}
              style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
              className="cl-focusable absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1"
            >
              {isSelected ? (
                <span
                  aria-hidden="true"
                  className="cl-animate-pin-pulse absolute inset-0 rounded-full"
                  style={{ backgroundColor: marker.color }}
                />
              ) : null}
              <span
                className={`relative block rounded-full border-2 border-white shadow-md transition-transform ${
                  isSelected ? 'h-4 w-4 scale-110' : 'h-3 w-3 opacity-80 hover:scale-110'
                }`}
                style={{ backgroundColor: marker.color }}
              />
            </button>
          );
        })}
      </div>

      {/* Active Issue Dossier Card */}
      <div className="liquid-glass mt-3.5 rounded-2xl p-3.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#747688] uppercase">
              {activeMarker.department}
            </p>
            <p className="mt-0.5 font-display text-sm font-bold text-[#191B25]">
              {activeMarker.label}
            </p>
            <p className="text-xs text-[#434657]">{activeMarker.location}</p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold ${stageStyle.pill}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${stageStyle.dot}`} aria-hidden="true" />
            {activeMarker.stage}
          </span>
        </div>

        <div className="mt-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#747688]">
            <span>RESOLUTION PROGRESS</span>
            <span>{activeMarker.progressPct}%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#D5D7E6]/70">
            <div
              className={`h-full rounded-full transition-all duration-300 ${stageStyle.bar}`}
              style={{ width: `${activeMarker.progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
