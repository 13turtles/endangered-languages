import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import type { LanguageData } from '@/data/types';
import { EGIDS_CONFIG, EGIDS_ORDER, REGION_JUMPS, type RegionJump } from '@/data/types';
import { formatSpeakers } from '@/lib/stats';
import { Navigation2, Globe2, ChevronDown, ChevronUp } from 'lucide-react';

interface MapViewProps {
  languages: LanguageData[];
  onSelect: (lang: LanguageData) => void;
  selectedId: string | null;
}

function markerRadius(speakers: number | null, zoom: number): number {
  const base =
    speakers === null || speakers === 0 ? 5 : speakers < 100 ? 6 : speakers < 1000 ? 7 : speakers < 10000 ? 8 : speakers < 100000 ? 10 : 12;
  // Smaller at world view so neighbouring languages stay distinguishable.
  return zoom <= 2 ? base * 0.75 : zoom <= 4 ? base : base * 1.25;
}

function ZoomWatcher({ onZoom }: { onZoom: (zoom: number) => void }) {
  const map = useMapEvents({
    zoomend: () => onZoom(map.getZoom()),
  });
  return null;
}

function FlyController({ target }: { target: { coords: [number, number]; zoom: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) {
      map.flyTo(target.coords, target.zoom, { duration: 1.1 });
    }
  }, [target, map]);
  return null;
}

export function MapView({ languages, onSelect, selectedId }: MapViewProps) {
  const [flyTarget, setFlyTarget] = useState<{ coords: [number, number]; zoom: number } | null>(null);
  const [zoom, setZoom] = useState(2);
  const [flyCollapsed, setFlyCollapsed] = useState(true);
  const [legendOpen, setLegendOpen] = useState(() => window.innerWidth >= 1024);
  const mapRef = useRef<L.Map | null>(null);

  const handleJump = useCallback((jump: RegionJump) => {
    setFlyTarget({ coords: jump.coordinates, zoom: jump.zoom });
  }, []);

  const handleSelectAndFly = useCallback(
    (lang: LanguageData) => {
      onSelect(lang);
      setFlyTarget({ coords: lang.coordinates, zoom: Math.max(5, mapRef.current?.getZoom() ?? 4) });
    },
    [onSelect],
  );

  // Largest first, so small circles are drawn on top and stay clickable.
  const markers = useMemo(
    () => [...languages].sort((a, b) => (b.speakerCount ?? 0) - (a.speakerCount ?? 0)),
    [languages],
  );

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-ink-700/70">
      <MapContainer
        center={[20, 10]}
        zoom={2}
        minZoom={2}
        maxZoom={8}
        zoomControl={true}
        worldCopyJump
        preferCanvas
        scrollWheelZoom
        className="h-full w-full"
        ref={(m) => {
          if (m) mapRef.current = m;
        }}
      >
        <TileLayer
          className="base-tiles"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxNativeZoom={19}
        />
        <ZoomWatcher onZoom={setZoom} />

        {markers.map((lang) => {
          const cfg = EGIDS_CONFIG[lang.egidsLevel];
          const r = markerRadius(lang.speakerCount, zoom);
          const selected = selectedId === lang.id;
          return (
            <CircleMarker
              key={lang.id}
              center={lang.coordinates}
              radius={selected ? r + 3 : r}
              pathOptions={{
                color: cfg.hex,
                weight: selected ? 3 : 1.5,
                fillColor: cfg.hex,
                fillOpacity: selected ? 0.85 : 0.6,
              }}
              eventHandlers={{
                click: () => handleSelectAndFly(lang),
              }}
            >
              <Tooltip direction="top" offset={[0, -r]} opacity={1}>
                <div className="leading-tight">
                  <div className="font-semibold text-slate-100">{lang.name}</div>
                  <div className="text-[10px] text-slate-400">
                    {cfg.label} · {formatSpeakers(lang.speakerCount)}
                  </div>
                </div>
              </Tooltip>
            </CircleMarker>
          );
        })}

        <FlyController target={flyTarget} />
      </MapContainer>

      {/* Region jump control */}
      <div className="absolute right-3 top-3 z-500 flex flex-col items-end gap-2">
        <div className="rounded-xl border border-ink-600/70 bg-ink-900/90 p-1.5 shadow-xl backdrop-blur-sm">
          <button
            onClick={() => setFlyCollapsed((c) => !c)}
            className="flex w-full items-center gap-1.5 px-1.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 transition hover:text-slate-300"
          >
            <Navigation2 className="h-3 w-3" />
            Fly to
            {flyCollapsed ? (
              <ChevronDown className="ml-auto h-3.5 w-3.5" />
            ) : (
              <ChevronUp className="ml-auto h-3.5 w-3.5" />
            )}
          </button>
          {!flyCollapsed && (
            <div className="mt-0.5 grid grid-cols-2 gap-1">
              {REGION_JUMPS.map((jump) => (
                <button
                  key={jump.label}
                  onClick={() => handleJump(jump)}
                  className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition hover:bg-ink-700 hover:text-slate-100"
                >
                  {jump.label}
                </button>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Legend */}
      <div className="absolute bottom-16 left-3 z-500 lg:bottom-3 rounded-xl border border-ink-600/70 bg-ink-900/90 p-3 shadow-xl backdrop-blur-sm">
        <button
          onClick={() => setLegendOpen((o) => !o)}
          aria-expanded={legendOpen}
          className={`flex w-full items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 ${legendOpen ? 'mb-2' : ''}`}
        >
          <Globe2 className="h-3 w-3" />
          Legend
          {legendOpen ? <ChevronDown className="ml-auto h-3.5 w-3.5" /> : <ChevronUp className="ml-auto h-3.5 w-3.5" />}
        </button>
        {legendOpen && (
          <>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
          {EGIDS_ORDER.map((lvl) => {
            const cfg = EGIDS_CONFIG[lvl];
            return (
              <div key={lvl} className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: cfg.hex, boxShadow: `0 0 5px ${cfg.hex}77` }}
                />
                <span className="text-[11px] text-slate-300">
                  <span className="font-mono font-semibold text-slate-200">{cfg.level}</span> {cfg.label}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-2 border-t border-ink-700/60 pt-2 text-[10px] text-slate-500">
          Bigger circle = more speakers
        </div>
          </>
        )}
      </div>

      {/* Empty state */}
      {languages.length === 0 && (
        <div className="pointer-events-none absolute inset-0 z-400 flex items-center justify-center">
          <div className="rounded-xl border border-ink-600/70 bg-ink-900/90 px-6 py-4 text-center backdrop-blur-sm">
            <p className="text-sm font-medium text-slate-300">No languages match your filters</p>
            <p className="mt-1 text-xs text-slate-500">Adjust the EGIDS or region filters to see markers.</p>
          </div>
        </div>
      )}
    </div>
  );
}
