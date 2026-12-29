import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  HISTORICAL_RIVERS,
  UZBEKISTAN_FEATURE,
  WORLD_COUNTRIES,
  buildGeoPathGenerator,
  projectLatLonPolygon,
} from '../utils/geoAtlas';

const W = 540;
const H = 300;

export function MiniAtlasPreview({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { db, lt, t } = useStore();
  const map = db.historical_maps[0];
  const [selectedId, setSelectedId] = useState(map?.markers[0]?.id ?? '');

  const { projection, pathGen, graticule } = useMemo(
    () => buildGeoPathGenerator(W, H, [58.5, 37.8], 660),
    []
  );

  if (!map) return null;
  const activeMarker = map.markers.find((m) => m.id === selectedId) ?? map.markers[0];

  return (
    <div className="rounded-xl bg-[#0F274D] text-[#F6F1E7] overflow-hidden border border-[#1E3A66]">
      <div className="p-6 pb-3 flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-mono text-[#DFC787]/90 tabular-nums">
            {lt(map.approximateDate)} · {t(`maps.status_${map.verificationStatus}`)}
          </p>
          <h3 className="font-serif text-2xl font-medium leading-tight">
            {t('home.mapPreviewTitle')}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/xaritalar')}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#C49F47] px-3.5 text-xs font-medium text-[#071120] hover:bg-[#DFC787] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{t('home.exploreMap')}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="px-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-auto block rounded-lg bg-[#0A1F38] border border-white/10"
          role="img"
          aria-label={lt(map.title)}
        >
          <path d={graticule} fill="none" stroke="#183354" strokeWidth="0.5" />

          {/* Real Natural Earth 1:50m countries */}
          {WORLD_COUNTRIES.features.map((f, idx) => (
            <path
              key={`${String(f.id ?? 'c')}-${idx}`}
              d={pathGen(f) || ''}
              fill="#112847"
              stroke="#244068"
              strokeWidth="0.55"
            />
          ))}

          {/* Real Uzbekistan outline */}
          {UZBEKISTAN_FEATURE && (
            <path
              d={pathGen(UZBEKISTAN_FEATURE) || ''}
              fill="none"
              stroke="#DFC787"
              strokeWidth="1.1"
              strokeDasharray="3 2"
              strokeOpacity="0.85"
            />
          )}

          {/* Rivers */}
          {HISTORICAL_RIVERS.slice(0, 2).map((r) => (
            <path
              key={r.name}
              d={projectLatLonPolygon(r.points, projection, false)}
              fill="none"
              stroke="#4881BA"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          ))}

          {/* Approximate empire sphere */}
          {map.polygons.map((poly) => (
            <path
              key={poly.id}
              d={projectLatLonPolygon(poly.points, projection, true)}
              fill="#C49F47"
              fillOpacity="0.14"
              stroke="#C49F47"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeDasharray={poly.certainty === 'approximate_disputed' ? '5 3' : 'none'}
            />
          ))}

          {/* Silk Road */}
          {map.routes
            .filter((r) => r.kind === 'trade')
            .map((route) => (
              <path
                key={route.id}
                d={projectLatLonPolygon(route.points, projection, false)}
                fill="none"
                stroke="#DFC787"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                strokeOpacity="0.8"
              />
            ))}

          {/* Markers */}
          {map.markers.map((mk) => {
            const pt = projection([mk.lon, mk.lat]);
            if (!pt) return null;
            const [x, y] = pt;
            if (x < 8 || x > W - 8 || y < 8 || y > H - 8) return null;
            const active = activeMarker?.id === mk.id;
            return (
              <g key={mk.id} onClick={() => setSelectedId(mk.id)} className="cursor-pointer">
                {active && <circle cx={x} cy={y} r={8.5} fill="none" stroke="#DFC787" strokeWidth="1.3" />}
                <circle
                  cx={x}
                  cy={y}
                  r={mk.type === 'capital' ? 4.5 : 3.2}
                  fill={active ? '#DFC787' : '#F6F1E7'}
                  stroke="#081529"
                  strokeWidth="1"
                />
                <text
                  x={x + 7}
                  y={y + 3.5}
                  fill={active ? '#DFC787' : '#D2D9E5'}
                  fontSize="9.5"
                  fontWeight={active ? '600' : '400'}
                >
                  {lt(mk.name)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {activeMarker && (
        <div className="px-6 py-4 flex flex-col gap-1">
          <p className="text-xs text-[#DFC787] font-mono tabular-nums">
            {lt(activeMarker.name)} · {lt(activeMarker.periodNote)} · {activeMarker.lat.toFixed(2)}°N, {activeMarker.lon.toFixed(2)}°E
          </p>
          <p className="text-xs leading-relaxed text-[#CED7E5] line-clamp-2">
            {lt(activeMarker.description)}
          </p>
        </div>
      )}
    </div>
  );
}
