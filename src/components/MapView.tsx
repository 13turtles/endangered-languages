import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import type { LanguageData } from '@/data/types';
import { EGIDS_CONFIG, EGIDS_ORDER, REGION_JUMPS, type RegionJump, type EgidsLevel } from '@/data/types';
import { formatSpeakers } from '@/lib/stats';
import { Navigation2, Globe2, ChevronDown, ChevronUp } from 'lucide-react';
import type { Theme } from '@/components/Header';

delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface MapViewProps {
  languages: LanguageData[];
  onSelect: (lang: LanguageData) => void;
  selectedId: string | null;
  theme: Theme;
}

function markerRadius(speakers: number): number {
  if (speakers === 0) return 5;
  if (speakers < 10) return 6;
  if (speakers < 100) return 7;
  if (speakers < 1000) return 9;
  if (speakers < 10000) return 11;
  if (speakers < 100000) return 14;
  return 17;
}

function clusterRadius(count: number): number {
  if (count <= 3) return 14;
  if (count <= 8) return 18;
  if (count <= 20) return 24;
  if (count <= 50) return 30;
  return 36;
}

interface Cluster {
  lat: number;
  lng: number;
  level: EgidsLevel;
  langs: LanguageData[];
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

const CLUSTER_ZOOM_THRESHOLD = 4;

function clusterLanguages(languages: LanguageData[], zoom: number): {
  clusters: Cluster[];
  singles: LanguageData[];
} {
  if (zoom > CLUSTER_ZOOM_THRESHOLD) {
    return { clusters: [], singles: languages };
  }

  const gridSize = zoom <= 2 ? 18 : 12;
  const buckets = new Map<string, Cluster>();

  for (const lang of languages) {
    const [lat, lng] = lang.coordinates;
    const cellLat = Math.round(lat / gridSize);
    const cellLng = Math.round(lng / gridSize);
    const key = `${lang.egidsLevel}:${cellLat}:${cellLng}`;

    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { lat: 0, lng: 0, level: lang.egidsLevel, langs: [] };
      buckets.set(key, bucket);
    }
    bucket.langs.push(lang);
    bucket.lat += lat;
    bucket.lng += lng;
  }

  const clusters: Cluster[] = [];
  const singles: LanguageData[] = [];

  for (const bucket of buckets.values()) {
    if (bucket.langs.length <= 1) {
      singles.push(...bucket.langs);
    } else {
      bucket.lat /= bucket.langs.length;
      bucket.lng /= bucket.langs.length;
      clusters.push(bucket);
    }
  }

  return { clusters, singles };
}

export function MapView({ languages, onSelect, selectedId, theme }: MapViewProps) {
  const [flyTarget, setFlyTarget] = useState<{ coords: [number, number]; zoom: number } | null>(null);
  const [zoom, setZoom] = useState(2);
  const [flyCollapsed, setFlyCollapsed] = useState(false);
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

  const { clusters, singles } = useMemo(
    () => clusterLanguages(languages, zoom),
    [languages, zoom],
  );

  const tileUrl =
    theme === 'dark'
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-ink-700/70">
      <MapContainer
        center={[20, 10]}
        zoom={2}
        minZoom={2}
        maxZoom={8}
        zoomControl={true}
        worldCopyJump
        scrollWheelZoom
        className="h-full w-full"
        ref={(m) => {
          if (m) mapRef.current = m;
        }}
      >
        <TileLayer
          key={theme}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url={tileUrl}
        />
        <ZoomWatcher onZoom={setZoom} />

        {clusters.map((cluster, i) => {
          const cfg = EGIDS_CONFIG[cluster.level];
          const r = clusterRadius(cluster.langs.length);
          return (
            <CircleMarker
              key={`cluster-${i}-${cluster.level}`}
              center={[cluster.lat, cluster.lng]}
              radius={r}
              pathOptions={{
                color: cfg.hex,
                weight: 2,
                fillColor: cfg.hex,
                fillOpacity: 0.35,
              }}
              eventHandlers={{
                click: () => {
                  setFlyTarget({
                    coords: [cluster.lat, cluster.lng],
                    zoom: CLUSTER_ZOOM_THRESHOLD + 2,
                  });
                },
              }}
            >
              <Tooltip direction="top" offset={[0, -r]} opacity={1}>
                <div className="leading-tight">
                  <div className="font-semibold text-slate-100">
                    {cluster.langs.length} languages
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {cfg.label} · click to expand
                  </div>
                </div>
              </Tooltip>
            </CircleMarker>
          );
        })}

        {singles.map((lang) => {
          const cfg = EGIDS_CONFIG[lang.egidsLevel];
          const r = markerRadius(lang.speakerCount);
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
      <div className="absolute right-3 top-3 z-[500] flex flex-col items-end gap-2">
        <div className="rounded-xl border border-ink-600/70 bg-ink-900/90 p-1.5 shadow-xl backdrop-blur">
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

        {zoom <= CLUSTER_ZOOM_THRESHOLD && (
          <div className="rounded-lg border border-ink-600/50 bg-ink-900/85 px-2.5 py-1.5 text-[10px] text-slate-500 backdrop-blur">
            Zoom in or click a cluster to see individual languages
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 z-[500] rounded-xl border border-ink-600/70 bg-ink-900/90 p-3 shadow-xl backdrop-blur">
        <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          <Globe2 className="h-3 w-3" />
          EGIDS Status
        </div>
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
        {zoom <= CLUSTER_ZOOM_THRESHOLD && (
          <div className="mt-2 border-t border-ink-700/60 pt-2 text-[10px] text-slate-500">
            Larger circles = clustered languages (click to expand)
          </div>
        )}
      </div>

      {/* Empty state */}
      {languages.length === 0 && (
        <div className="pointer-events-none absolute inset-0 z-[400] flex items-center justify-center">
          <div className="rounded-xl border border-ink-600/70 bg-ink-900/90 px-6 py-4 text-center backdrop-blur">
            <p className="text-sm font-medium text-slate-300">No languages match your filters</p>
            <p className="mt-1 text-xs text-slate-500">Adjust the EGIDS or region filters to see markers.</p>
          </div>
        </div>
      )}
    </div>
  );
}
