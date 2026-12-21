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
  color: '#3B82F6',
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
    color: '#10B981',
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
    color: '#3B82F6',
  },
  {
    id: 'traffic',
    label: 'Signal timing fault',
    category: 'Traffic',
    department: 'Traffic & Public Safety',
    location: 'Ring Road Roundabout',
    stage: 'In Progress',
    progressPct: 66,
    x: 56,
    y: 30,
    color: '#3B82F6',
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
    color: '#10B981',
  },
] as const;

const DISPATCH_HUB = { x: 50, y: 50 };

const STAGE_STYLES: Record<
  MapIssueMarker['stage'],
  { pill: string; dot: string; bar: string }
> = {
  Reported: {
    pill: 'bg-[#2563EB]/15 text-[#93C5FD] border-[#D9D1FF]',
    dot: 'bg-[#2563EB]',
    bar: 'bg-[#2563EB]',
  },
  'In Progress': {
    pill: 'bg-[#F0EEFF] text-[#3B82F6] border-[#D5CDFF]',
    dot: 'bg-[#2563EB]',
    bar: 'bg-gradient-to-r from-[#3B82F6] to-[#7F70FF]',
  },
  Resolved: {
    pill: 'bg-[#10B981]/15 text-[#6EE7B7] border-[#B7EFD8]',
    dot: 'bg-[#10B981]',
    bar: 'bg-[#10B981]',
  },
};

export function LandingHeroVisual() {
  const [activeId, setActiveId] = useState<string>(DEFAULT_MARKER.id);
  const activeIssue = MAP_MARKERS.find((m) => m.id === activeId) ?? DEFAULT_MARKER;
  const stageStyle = STAGE_STYLES[activeIssue.stage];

  return (
    <div className="relative mx-auto w-full max-w-[740px] lg:max-w-none">
      {/* Soft glow behind the map stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[44px] bg-gradient-to-tr from-[#3B82F6]/14 via-[#8F80FF]/8 to-[#10B981]/8 blur-3xl"
      />

      {/* Layered decorative offset frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 -bottom-3 top-6 -z-10 rounded-[28px] border border-[#3B82F6]/10 bg-[#2563EB]/15/50"
      />

      {/* Outer glass shell */}
      <div className="relative rounded-[28px] border border-white/[0.1] bg-[#141418]/90 p-2.5 shadow-[0_32px_72px_-24px_rgba(20,23,43,0.2),0_4px_16px_-4px_rgba(91,69,245,0.08)] backdrop-blur-xl sm:p-3">
        {/* Subtle top application bar */}
        <div className="flex items-center justify-between gap-3 px-2.5 pt-1 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_0_3px_rgba(18,184,134,0.18)]" />
            <span className="text-[11px] font-semibold tracking-[0.04em] text-[#FAFAFA] uppercase">
              Civic Operations Map
            </span>
          </div>
          <div className="hidden items-center gap-1.5 sm:flex">
            {(['roads', 'traffic', 'water', 'electricity', 'waste'] as const).map((id) => {
              const marker = MAP_MARKERS.find((m) => m.id === id);
              if (!marker) return null;
              const isSelected = marker.id === activeId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveId(id)}
                  className={`cl-focusable rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#09090B] text-[#FFFFFF]'
                      : 'bg-[#F4F5FA] text-[#A1A1AA] hover:bg-[#2563EB]/15 hover:text-[#3B82F6]'
                  }`}
                >
                  {marker.category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive stylized city map */}
        <div className="cl-map-surface relative aspect-[16/11] w-full overflow-hidden rounded-[20px] border border-white/[0.08] sm:aspect-[16/10]">
          {/* Cartographic SVG layer */}
          <svg
            viewBox="0 0 800 500"
            className="h-full w-full object-cover"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="cl-river-grad" x1="0" y1="0" x2="800" y2="500" gradientUnits="userSpaceOnUse">
                <stop stopColor="#D6E4FB" />
                <stop offset="0.55" stopColor="#DCE8FC" />
                <stop offset="1" stopColor="#CFE2F7" />
              </linearGradient>
              <linearGradient id="cl-park-grad" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#DFF4EB" />
                <stop offset="1" stopColor="#EAF8F1" />
              </linearGradient>
              <pattern id="cl-block-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="#09090B"
                  strokeOpacity="0.035"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            {/* Fine cartographic reference grid */}
            <rect width="800" height="500" fill="url(#cl-block-grid)" />

            {/* Urban parklands & green belts */}
            <path
              d="M36 310 C60 280 132 272 178 308 C210 334 198 394 148 416 C92 440 24 410 22 360 C21 338 26 322 36 310 Z"
              fill="url(#cl-park-grad)"
              stroke="#B7E6D2"
              strokeWidth="1"
            />
            <path
              d="M590 22 C634 16 704 28 738 66 C760 90 744 132 700 138 C652 144 592 126 582 88 C574 60 572 26 590 22 Z"
              fill="url(#cl-park-grad)"
              stroke="#B7E6D2"
              strokeWidth="1"
            />
            <circle cx="96" cy="348" r="14" fill="#CBEEDB" />
            <circle cx="132" cy="368" r="10" fill="#CBEEDB" />
            <circle cx="118" cy="332" r="8" fill="#D5F3E3" />
            <circle cx="656" cy="76" r="13" fill="#CBEEDB" />
            <circle cx="690" cy="88" r="9" fill="#CBEEDB" />

            {/* Subtle city building footprints / parcels */}
            <g fill="#E6EAF3" fillOpacity="0.9">
              <rect x="34" y="28" width="76" height="44" rx="5" />
              <rect x="128" y="28" width="54" height="44" rx="5" />
              <rect x="202" y="24" width="90" height="48" rx="5" />
              <rect x="312" y="28" width="66" height="44" rx="5" />
              <rect x="398" y="24" width="72" height="48" rx="5" />
              <rect x="492" y="34" width="68" height="38" rx="5" />

              <rect x="34" y="96" width="62" height="62" rx="5" />
              <rect x="116" y="96" width="66" height="34" rx="5" />
              <rect x="116" y="138" width="66" height="46" rx="5" />
              <rect x="206" y="96" width="50" height="84" rx="5" />
              <rect x="268" y="96" width="60" height="42" rx="5" />
              <rect x="268" y="148" width="44" height="32" rx="5" />
              <rect x="348" y="98" width="54" height="72" rx="5" />
              <rect x="418" y="96" width="54" height="44" rx="5" />
              <rect x="492" y="98" width="68" height="58" rx="5" />

              <rect x="42" y="206" width="68" height="54" rx="5" />
              <rect x="128" y="206" width="56" height="54" rx="5" />
              <rect x="208" y="206" width="76" height="44" rx="5" />
              <rect x="208" y="264" width="76" height="48" rx="5" />
              <rect x="304" y="210" width="66" height="58" rx="5" />
              <rect x="304" y="282" width="66" height="46" rx="5" />
              <rect x="488" y="198" width="70" height="54" rx="5" />
              <rect x="580" y="168" width="58" height="56" rx="5" />
              <rect x="656" y="168" width="58" height="42" rx="5" />
              <rect x="728" y="168" width="52" height="62" rx="5" />

              <rect x="224" y="346" width="70" height="52" rx="5" />
              <rect x="312" y="350" width="62" height="66" rx="5" />
              <rect x="394" y="354" width="68" height="58" rx="5" />
              <rect x="588" y="256" width="60" height="52" rx="5" />
              <rect x="668" y="256" width="58" height="52" rx="5" />
              <rect x="738" y="256" width="44" height="72" rx="5" />
              <rect x="652" y="356" width="66" height="58" rx="5" />
              <rect x="730" y="356" width="52" height="58" rx="5" />
              <rect x="222" y="424" width="84" height="50" rx="5" />
              <rect x="328" y="432" width="78" height="42" rx="5" />
              <rect x="424" y="430" width="84" height="44" rx="5" />
              <rect x="654" y="434" width="80" height="42" rx="5" />
            </g>

            {/* Winding urban waterway / canal */}
            <path
              d="M-10 472 C130 432 230 426 320 398 C416 368 470 326 534 278 C602 226 672 222 812 198"
              stroke="url(#cl-river-grad)"
              strokeWidth="30"
              strokeLinecap="round"
            />
            <path
              d="M-10 472 C130 432 230 426 320 398 C416 368 470 326 534 278 C602 226 672 222 812 198"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="10 14"
              strokeLinecap="round"
            />

            {/* Minor residential street grid */}
            <g stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round">
              <path d="M0 84 H800" />
              <path d="M0 192 H800" />
              <path d="M0 326 H800" />
              <path d="M0 416 H800" />
              <path d="M116 0 V500" />
              <path d="M294 0 V500" />
              <path d="M480 0 V500" />
              <path d="M642 0 V500" />
              <path d="M722 0 V500" />
            </g>

            {/* Secondary street border definition */}
            <g stroke="#D5DCE9" strokeWidth="1" fill="none">
              <path d="M0 81 H800" />
              <path d="M0 87 H800" />
              <path d="M0 189 H800" />
              <path d="M0 195 H800" />
              <path d="M0 323 H800" />
              <path d="M0 329 H800" />
              <path d="M192 0 V500" />
              <path d="M386 0 V500" />
              <path d="M570 0 V500" />
            </g>

            {/* Primary arterial roads + highway curve */}
            <g stroke="#CFD7E6" strokeWidth="16" strokeLinecap="round">
              <path d="M192 0 V500" />
              <path d="M386 0 V500" />
              <path d="M0 250 H800" />
              <path d="M64 0 C220 110 380 148 448 150 C542 152 628 112 790 22" />
            </g>
            <g stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round">
              <path d="M192 0 V500" />
              <path d="M386 0 V500" />
              <path d="M0 250 H800" />
              <path d="M64 0 C220 110 380 148 448 150 C542 152 628 112 790 22" />
            </g>
            {/* Subtle lane center markings */}
            <g stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="7 9">
              <path d="M0 250 H800" />
              <path d="M386 0 V500" />
              <path d="M64 0 C220 110 380 148 448 150 C542 152 628 112 790 22" />
            </g>

            {/* Featured Roundabout Intersection */}
            <circle cx="448" cy="150" r="24" fill="#FFFFFF" stroke="#CFD7E6" strokeWidth="2.5" />
            <circle cx="448" cy="150" r="11" fill="#DFF4EB" stroke="#B7E6D2" strokeWidth="1.5" />

            {/* Pedestrian crosswalk details at key intersections */}
            <g fill="#DDE3EF">
              <rect x="378" y="238" width="16" height="2" rx="1" />
              <rect x="378" y="242" width="16" height="2" rx="1" />
              <rect x="378" y="256" width="16" height="2" rx="1" />
              <rect x="378" y="260" width="16" height="2" rx="1" />
              <rect x="184" y="238" width="16" height="2" rx="1" />
              <rect x="184" y="258" width="16" height="2" rx="1" />
            </g>

            {/* Cartographic sector labels */}
            <g fill="#8D95AA" fontSize="9.5" fontWeight="600" letterSpacing="1.1">
              <text x="40" y="76">SECTOR N-01</text>
              <text x="588" y="158">EAST DISTRICT</text>
              <text x="46" y="388">WEST PARK</text>
              <text x="646" y="424">CANAL WARD</text>
            </g>

            {/* Soft routing zone halo around central dispatch hub */}
            <circle
              cx={DISPATCH_HUB.x * 8}
              cy={DISPATCH_HUB.y * 5}
              r="116"
              fill="#3B82F6"
              fillOpacity="0.035"
              stroke="#3B82F6"
              strokeOpacity="0.14"
              strokeDasharray="4 6"
            />
            <circle
              cx={DISPATCH_HUB.x * 8}
              cy={DISPATCH_HUB.y * 5}
              r="58"
              fill="#3B82F6"
              fillOpacity="0.045"
            />

            {/* Animated dashed connecting lines between markers and dispatch hub */}
            {MAP_MARKERS.map((marker) => {
              const isSelected = marker.id === activeId;
              const mx = marker.x * 8;
              const my = marker.y * 5;
              const hx = DISPATCH_HUB.x * 8;
              const hy = DISPATCH_HUB.y * 5;
              const cx = (mx + hx) / 2;
              const cy = (my + hy) / 2 - (marker.y > 50 ? -24 : 24);
              return (
                <path
                  key={marker.id}
                  d={`M ${mx} ${my} Q ${cx} ${cy} ${hx} ${hy}`}
                  stroke={isSelected ? marker.color : '#3B82F6'}
                  strokeOpacity={isSelected ? 0.72 : 0.24}
                  strokeWidth={isSelected ? 2.25 : 1.25}
                  strokeDasharray="5 5"
                  className={isSelected ? 'cl-animate-dash-flow' : undefined}
                  fill="none"
                />
              );
            })}
          </svg>

          {/* Subtle vignette for map depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_54px_rgba(20,23,43,0.06)]"
          />

          {/* Central municipal dispatch hub node */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${DISPATCH_HUB.x}%`, top: `${DISPATCH_HUB.y}%` }}
          >
            <span className="cl-animate-pin-pulse absolute -inset-3 rounded-full bg-[#2563EB]/20" />
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFFFFF] bg-[#09090B] shadow-[0_8px_20px_-4px_rgba(20,23,43,0.45)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#7C6BFF]" />
            </div>
          </div>

          {/* Interactive civic issue markers */}
          {MAP_MARKERS.map((marker) => {
            const isSelected = marker.id === activeId;
            const isResolved = marker.stage === 'Resolved';
            return (
              <button
                key={marker.id}
                type="button"
                aria-label={`Inspect ${marker.category} issue: ${marker.label}`}
                aria-pressed={isSelected}
                onClick={() => setActiveId(marker.id)}
                onMouseEnter={() => setActiveId(marker.id)}
                style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                className="cl-focusable group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 transition-transform duration-200 hover:scale-110"
              >
                {isSelected ? (
                  <span
                    aria-hidden="true"
                    className={`cl-animate-pin-pulse absolute inset-0 rounded-full ${
                      isResolved ? 'bg-[#10B981]/35' : 'bg-[#2563EB]/30'
                    }`}
                  />
                ) : null}
                <span
                  className={`relative flex items-center justify-center rounded-full border-2 border-[#FFFFFF] shadow-[0_6px_16px_-3px_rgba(20,23,43,0.3)] transition-all duration-200 ${
                    isSelected ? 'h-5 w-5 scale-110' : 'h-3.5 w-3.5'
                  } ${isResolved ? 'bg-[#10B981]' : 'bg-[#2563EB]'}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#141418]" />
                </span>
                {/* Compact marker tooltip chip on desktop */}
                <span
                  className={`pointer-events-none absolute top-full left-1/2 mt-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/[0.08] bg-[#141418]/95 px-2 py-0.5 text-[10px] font-semibold text-[#FAFAFA] shadow-sm backdrop-blur transition-all duration-200 sm:block ${
                    isSelected
                      ? 'translate-y-0 opacity-100'
                      : '-translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
                  }`}
                >
                  {marker.category}
                </span>
              </button>
            );
          })}

          {/* Top-left floating mini status chip */}
          <div className="cl-animate-float-slow pointer-events-none absolute top-3 left-3 hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141418]/92 px-3 py-2 shadow-[0_12px_28px_-12px_rgba(20,23,43,0.22)] backdrop-blur-md sm:flex">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#3B82F6]">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="9.5" r="2.2" fill="currentColor" />
              </svg>
            </span>
            <div className="leading-tight">
              <div className="text-[10px] font-semibold text-[#71717A]">Citizen Report</div>
              <div className="text-[11px] font-bold text-[#FAFAFA]">Auto-routed to queue</div>
            </div>
          </div>

          {/* Top-right floating routing chip */}
          <div className="cl-animate-float-alt pointer-events-none absolute top-3 right-3 hidden items-center gap-2 rounded-full border border-[#B7EFD8] bg-[#10B981]/15/95 px-3 py-1.5 shadow-[0_10px_24px_-12px_rgba(18,184,134,0.35)] backdrop-blur-md lg:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            <span className="text-[10px] font-semibold text-[#6EE7B7]">Connected departments</span>
          </div>
        </div>

        {/* Floating / overlapping issue-tracking panel */}
        <div className="relative z-10 mx-2 -mt-6 rounded-2xl border border-white/[0.1] bg-[#141418]/95 p-4 shadow-[0_20px_48px_-16px_rgba(20,23,43,0.22)] backdrop-blur-xl sm:mx-4 sm:-mt-10 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-5">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${stageStyle.pill}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${stageStyle.dot}`} />
                {activeIssue.stage}
              </span>
              <span className="text-[11px] font-medium text-[#71717A]">
                {activeIssue.department}
              </span>
            </div>
            <div className="truncate text-sm font-bold tracking-[-0.01em] text-[#FAFAFA] sm:text-[15px]">
              {activeIssue.label}
            </div>
            <div className="truncate text-xs text-[#A1A1AA]">{activeIssue.location}</div>
          </div>

          <div className="mt-3.5 shrink-0 sm:mt-0 sm:w-52">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#71717A]">
              <span className="text-[#FAFAFA]">Reported</span>
              <span
                className={
                  activeIssue.stage === 'In Progress' || activeIssue.stage === 'Resolved'
                    ? 'text-[#FAFAFA]'
                    : undefined
                }
              >
                In Progress
              </span>
              <span className={activeIssue.stage === 'Resolved' ? 'text-[#6EE7B7]' : undefined}>
                Resolved
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#ECEFF6]">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${stageStyle.bar}`}
                style={{ width: `${activeIssue.progressPct}%` }}
              />
            </div>
            <div className="mt-2 text-[10px] font-medium text-[#71717A]">
              Select a map marker to preview tracking
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
