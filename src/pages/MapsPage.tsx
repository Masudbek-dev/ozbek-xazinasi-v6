import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Compass, ExternalLink, Info, Minus, Plus, RotateCcw, ShieldAlert } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MapMarkerRecord, MapVerificationStatus } from '../types/heritage';
import {
  ATLAS_VIEW_H,
  ATLAS_VIEW_W,
  HISTORICAL_RIVERS,
  UZBEKISTAN_FEATURE,
  WORLD_COUNTRIES,
  buildGeoPathGenerator,
  projectLatLonPolygon,
} from '../utils/geoAtlas';

export function MapsPage({ initialMapSlug }: { initialMapSlug?: string }) {
  const { db, t, lt } = useStore();
  const [activeMapId, setActiveMapId] = useState(() => {
    if (initialMapSlug) {
      const matched = db.historical_maps.find((m) => m.slug === initialMapSlug);
      if (matched) return matched.id;
    }
    return db.historical_maps[0]?.id ?? '';
  });
  const [selectedMarkerId, setSelectedMarkerId] = useState<string>(() => {
    const startMap =
      (initialMapSlug && db.historical_maps.find((m) => m.slug === initialMapSlug)) ||
      db.historical_maps[0];
    return startMap?.markers[0]?.id ?? '';
  });

  useEffect(() => {
    if (!initialMapSlug) return;
    const matched = db.historical_maps.find((m) => m.slug === initialMapSlug);
    if (matched && matched.id !== activeMapId) {
      setActiveMapId(matched.id);
      setSelectedMarkerId(matched.markers[0]?.id ?? '');
      setZoom(1);
      setPan({ x: 0, y: 0 });
    }
  }, [initialMapSlug, db.historical_maps, activeMapId]);
  const [showBorders, setShowBorders] = useState(true);
  const [showModernUz, setShowModernUz] = useState(true);
  const [showTrade, setShowTrade] = useState(true);
  const [showCampaigns, setShowCampaigns] = useState(true);
  const [showCities, setShowCities] = useState(true);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const { projection, pathGen, graticule } = useMemo(
    () => buildGeoPathGenerator(ATLAS_VIEW_W, ATLAS_VIEW_H, [56.5, 36.2], 960),
    []
  );

  const activeMap = useMemo(
    () => db.historical_maps.find((m) => m.id === activeMapId) ?? db.historical_maps[0],
    [db.historical_maps, activeMapId]
  );

  const selectedMarker = useMemo(
    () => activeMap?.markers.find((m) => m.id === selectedMarkerId) ?? activeMap?.markers[0] ?? null,
    [activeMap, selectedMarkerId]
  );

  const handleSelectMap = (id: string) => {
    setActiveMapId(id);
    const next = db.historical_maps.find((m) => m.id === id);
    setSelectedMarkerId(next?.markers[0]?.id ?? '');
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    setDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    setPan({
      x: Math.max(-360, Math.min(360, e.clientX - dragStart.x)),
      y: Math.max(-220, Math.min(220, e.clientY - dragStart.y)),
    });
  };

  const handlePointerUp = () => setDragging(false);

  const markerTypeLabel: Record<MapMarkerRecord['type'], string> = {
    capital: t('maps.markerCapital'),
    city: t('maps.markerCity'),
    observatory: t('maps.markerObservatory'),
    battle: t('maps.markerBattle'),
    trade: t('maps.markerTrade'),
  };

  const verificationMeta: Record<
    MapVerificationStatus,
    { label: string; Icon: typeof CheckCircle2; cls: string }
  > = {
    verified: {
      label: t('maps.status_verified'),
      Icon: CheckCircle2,
      cls: 'text-[#1E5F54] bg-[#1E5F54]/10 border-[#1E5F54]/30 dark:text-[#7CD3C1]',
    },
    partially_verified: {
      label: t('maps.status_partially_verified'),
      Icon: AlertTriangle,
      cls: 'text-[#8A6118] bg-[#C8A555]/15 border-[#C8A555]/45 dark:text-[#DFC787]',
    },
    needs_research: {
      label: t('maps.status_needs_research'),
      Icon: ShieldAlert,
      cls: 'text-[#8F2D3B] bg-[#8F2D3B]/10 border-[#8F2D3B]/35 dark:text-[#E598A3]',
    },
  };

  const vMeta = activeMap ? verificationMeta[activeMap.verificationStatus] : verificationMeta.partially_verified;
  const StatusIcon = vMeta.Icon;

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16">
      <header className="max-w-3xl space-y-3 mb-10">
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
          {t('maps.title')}
        </h1>
        <p className="text-base sm:text-lg text-[#4B586E] dark:text-[#AEBBD0] leading-relaxed">
          {t('maps.subtitle')}
        </p>
      </header>

      {/* Period selector tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#E6E0D3] dark:border-[#1A2D49]">
        {db.historical_maps.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => handleSelectMap(m.id)}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap border ${
              activeMap?.id === m.id
                ? 'border-[#0E274E] bg-[#0E274E] text-[#FAF8F4] dark:border-[#C8A555] dark:bg-[#C8A555] dark:text-[#071120]'
                : 'border-[#DCD5C6] dark:border-[#23395B] text-[#35445C] dark:text-[#CBD4E1] hover:bg-[#F1ECE2] dark:hover:bg-[#10213A]'
            }`}
          >
            <span className="font-mono text-xs mr-2 opacity-75 tabular-nums">{m.period}</span>
            <span>{lt(m.title)}</span>
          </button>
        ))}
      </div>

      {activeMap && (
        <div className="mt-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Map Viewport */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Layer toggles */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[#647187] dark:text-[#8E9EB5] mr-1">{t('maps.layers')}:</span>
                  {[
                    { active: showBorders, toggle: () => setShowBorders((v) => !v), label: t('maps.borders') },
                    { active: showTrade, toggle: () => setShowTrade((v) => !v), label: t('maps.tradeRoutes') },
                    { active: showCampaigns, toggle: () => setShowCampaigns((v) => !v), label: t('maps.campaigns') },
                    { active: showCities, toggle: () => setShowCities((v) => !v), label: t('maps.cities') },
                    { active: showModernUz, toggle: () => setShowModernUz((v) => !v), label: t('maps.legendModernBase').split('(')[0].trim() },
                  ].map((layer) => (
                    <button
                      key={layer.label}
                      type="button"
                      onClick={layer.toggle}
                      className={`px-3 py-1.5 rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                        layer.active
                          ? 'border-[#193D75] bg-[#193D75]/10 text-[#0E274E] dark:border-[#C8A555] dark:bg-[#C8A555]/15 dark:text-[#DFC787]'
                          : 'border-[#E0D9CA] dark:border-[#1E314F] text-[#647187] dark:text-[#8495AC]'
                      }`}
                    >
                      {layer.label}
                    </button>
                  ))}
                </div>

                {/* Zoom controls */}
                <div className="inline-flex items-center rounded-lg border border-[#DCD5C6] dark:border-[#23395B] overflow-hidden bg-white dark:bg-[#0D1E38]">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.25).toFixed(2))))}
                    aria-label={t('maps.zoomOut')}
                    className="h-9 w-9 flex items-center justify-center hover:bg-[#F3EFE6] dark:hover:bg-[#14294A] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setZoom(1);
                      setPan({ x: 0, y: 0 });
                    }}
                    aria-label={t('maps.resetView')}
                    className="h-9 w-9 flex items-center justify-center border-x border-[#E6E0D3] dark:border-[#1E314F] hover:bg-[#F3EFE6] dark:hover:bg-[#14294A] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(2.6, Number((z + 0.25).toFixed(2))))}
                    aria-label={t('maps.zoomIn')}
                    className="h-9 w-9 flex items-center justify-center hover:bg-[#F3EFE6] dark:hover:bg-[#14294A] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative rounded-xl border border-[#DFD8C8] dark:border-[#1E314F] bg-[#CFE0EE] dark:bg-[#081A30] overflow-hidden select-none shadow-xs">
                <svg
                  viewBox={`0 0 ${ATLAS_VIEW_W} ${ATLAS_VIEW_H}`}
                  className={`w-full h-auto block ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  role="img"
                  aria-label={`${lt(activeMap.title)} — ${lt(activeMap.approximateDate)}`}
                >
                  <g transform={`translate(${pan.x}, ${pan.y}) translate(${ATLAS_VIEW_W / 2}, ${ATLAS_VIEW_H / 2}) scale(${zoom}) translate(${-ATLAS_VIEW_W / 2}, ${-ATLAS_VIEW_H / 2})`}>
                    <rect x={-500} y={-500} width={ATLAS_VIEW_W + 1000} height={ATLAS_VIEW_H + 1000} className="fill-[#D0E1EE] dark:fill-[#0A1F38]" />
                    <path d={graticule} fill="none" className="stroke-[#B4C9DC]/70 dark:stroke-[#183354]" strokeWidth="0.6" />

                    {/* Real Natural Earth 1:50m countries */}
                    {WORLD_COUNTRIES.features.map((f, idx) => (
                      <path
                        key={`${String(f.id ?? 'c')}-${idx}`}
                        d={pathGen(f) || ''}
                        className="fill-[#F3EEE3] stroke-[#C9C0AC] dark:fill-[#10243F] dark:stroke-[#233B5E]"
                        strokeWidth="0.7"
                      />
                    ))}

                    {/* Modern Uzbekistan reference outline */}
                    {showModernUz && UZBEKISTAN_FEATURE && (
                      <path
                        d={pathGen(UZBEKISTAN_FEATURE) || ''}
                        fill="none"
                        className="stroke-[#99762C] dark:stroke-[#DFC787]"
                        strokeWidth="1.4"
                        strokeDasharray="4 3"
                      />
                    )}

                    {/* Major rivers (WGS84 courses) */}
                    {HISTORICAL_RIVERS.map((river) => (
                      <path
                        key={river.name}
                        d={projectLatLonPolygon(river.points, projection, false)}
                        fill="none"
                        className="stroke-[#5F92BC] dark:stroke-[#3D72A8]"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    ))}

                    {/* Historical Polygons (solid = established core, dashed = approximate/disputed) */}
                    {showBorders &&
                      activeMap.polygons.map((poly) => (
                        <path
                          key={poly.id}
                          d={projectLatLonPolygon(poly.points, projection, true)}
                          fill={poly.color}
                          fillOpacity={poly.opacity}
                          stroke={poly.color}
                          strokeWidth="1.8"
                          strokeOpacity="0.82"
                          strokeDasharray={poly.certainty === 'approximate_disputed' ? '7 4' : 'none'}
                        />
                      ))}

                    {/* Trade & Campaign Routes */}
                    {activeMap.routes.map((route) => {
                      if (route.kind === 'trade' && !showTrade) return null;
                      if (route.kind === 'campaign' && !showCampaigns) return null;
                      return (
                        <path
                          key={route.id}
                          d={projectLatLonPolygon(route.points, projection, false)}
                          fill="none"
                          stroke={route.kind === 'trade' ? '#B48F3E' : '#8F2D3B'}
                          strokeWidth={route.kind === 'trade' ? '2.2' : '2'}
                          strokeDasharray={route.kind === 'trade' ? '6 4' : 'none'}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      );
                    })}

                    {/* City & Event Markers at exact WGS84 coordinates */}
                    {showCities &&
                      activeMap.markers.map((marker) => {
                        const pt = projection([marker.lon, marker.lat]);
                        if (!pt) return null;
                        const [x, y] = pt;
                        const isSelected = selectedMarker?.id === marker.id;
                        const isCapital = marker.type === 'capital';
                        return (
                          <g
                            key={marker.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedMarkerId(marker.id);
                            }}
                            className="cursor-pointer"
                          >
                            {isSelected && (
                              <circle
                                cx={x}
                                cy={y}
                                r={isCapital ? 12 : 9.5}
                                fill="none"
                                stroke="#C8A555"
                                strokeWidth="1.6"
                              />
                            )}
                            <circle
                              cx={x}
                              cy={y}
                              r={isCapital ? 5.8 : 4.2}
                              className={
                                marker.type === 'battle'
                                  ? 'fill-[#8F2D3B] stroke-[#FAF8F4]'
                                  : isCapital
                                  ? 'fill-[#0E274E] dark:fill-[#C8A555] stroke-[#FAF8F4]'
                                  : 'fill-[#193D75] dark:fill-[#DFC787] stroke-[#FAF8F4]'
                              }
                              strokeWidth="1.4"
                            />
                            <text
                              x={x + 8}
                              y={y + 4}
                              className={`text-[10.5px] font-sans ${
                                isSelected
                                  ? 'fill-[#0E274E] dark:fill-[#F6F1E7] font-semibold'
                                  : 'fill-[#1E2C42] dark:fill-[#DCE3EE] font-medium'
                              }`}
                            >
                              {lt(marker.name)}
                            </text>
                          </g>
                        );
                      })}
                  </g>
                </svg>

                {/* Legend bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DFD8C8] dark:border-[#1E314F] bg-[#FAF8F4]/95 dark:bg-[#0B1B34]/95 px-4 py-2.5 text-[11px] text-[#4B586E] dark:text-[#A4B2C6]">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-4 h-0 border-t-2 border-solid border-[#193D75]" />
                      {t('maps.legendEstablished')}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-4 h-0 border-t-2 border-dashed border-[#193D75]" />
                      {t('maps.legendApprox')}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-4 h-0 border-t-2 border-dashed border-[#B48F3E]" />
                      {t('maps.tradeRoutes')}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-4 h-0 border-t-2 border-solid border-[#8F2D3B]" />
                      {t('maps.campaigns')}
                    </span>
                  </div>
                  <span className="font-mono tabular-nums">{Math.round(zoom * 100)}%</span>
                </div>
              </div>
            </div>

            {/* Right Dossier Panel */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-xl border border-[#E6E0D3] dark:border-[#1A2D49] bg-white dark:bg-[#0D1E38] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#99762C] dark:text-[#C8A555] tabular-nums">
                    <Compass className="w-4 h-4" />
                    <span>{activeMap.period}</span>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium ${vMeta.cls}`}>
                    <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>{vMeta.label}</span>
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                  {lt(activeMap.title)}
                </h2>
                <p className="text-sm leading-relaxed text-[#4B586E] dark:text-[#AEBBD0]">
                  {lt(activeMap.description)}
                </p>

                {activeMap.polygons.length > 0 && (
                  <div className="pt-4 border-t border-[#EDE8DD] dark:border-[#172A46] space-y-2">
                    {activeMap.polygons.map((p) => (
                      <div key={p.id} className="flex items-start gap-2.5 text-xs text-[#35445C] dark:text-[#C4CEDD]">
                        <span
                          className="w-3 h-3 rounded-xs shrink-0 mt-0.5 border"
                          style={{
                            backgroundColor: p.color,
                            borderColor: p.color,
                            borderStyle: p.certainty === 'approximate_disputed' ? 'dashed' : 'solid',
                            opacity: 0.78,
                          }}
                        />
                        <span>{lt(p.label)}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeMap.routes.length > 0 && (
                  <div className="pt-3 border-t border-[#EDE8DD] dark:border-[#172A46] space-y-1.5">
                    {activeMap.routes.map((r) => (
                      <p key={r.id} className="text-[11px] text-[#55637A] dark:text-[#98A7BE] flex items-center gap-2">
                        <span
                          className={`inline-block w-3.5 h-0 border-t-2 ${
                            r.kind === 'trade' ? 'border-dashed border-[#B48F3E]' : 'border-solid border-[#8F2D3B]'
                          }`}
                        />
                        <span>{lt(r.name)}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {selectedMarker ? (
                <div className="rounded-xl border border-[#E6E0D3] dark:border-[#1A2D49] bg-[#FAF8F4] dark:bg-[#0B1B34] p-6 space-y-3">
                  <p className="text-xs text-[#647187] dark:text-[#98A7BE]">
                    {markerTypeLabel[selectedMarker.type]} · {lt(selectedMarker.periodNote)}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#DFC787]">
                    {lt(selectedMarker.name)}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#35445C] dark:text-[#CBD4E1]">
                    {lt(selectedMarker.description)}
                  </p>
                  <p className="pt-2 font-mono text-[11px] text-[#647187] dark:text-[#8E9EB5] tabular-nums">
                    {t('maps.coordinates')}: {selectedMarker.lat.toFixed(2)}°N, {selectedMarker.lon.toFixed(2)}°E
                  </p>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[#DCD5C6] p-5 text-xs text-[#647187]">
                  {t('maps.selectPointHint')}
                </div>
              )}

              <div className="divide-y divide-[#E6E0D3] dark:divide-[#1A2D49] border-t border-b border-[#E6E0D3] dark:border-[#1A2D49]">
                {activeMap.markers.map((marker) => (
                  <button
                    key={marker.id}
                    type="button"
                    onClick={() => setSelectedMarkerId(marker.id)}
                    className={`w-full py-3 px-2 flex items-center justify-between text-left text-sm transition-colors cursor-pointer ${
                      selectedMarker?.id === marker.id
                        ? 'text-[#0E274E] dark:text-[#DFC787] font-medium bg-[#F1ECE2]/70 dark:bg-[#10213A]'
                        : 'text-[#435169] dark:text-[#A8B6CA] hover:text-[#0E274E] dark:hover:text-[#F4EFE4]'
                    }`}
                  >
                    <span>{lt(marker.name)}</span>
                    <span className="text-xs text-[#647187] dark:text-[#8495AC]">
                      {lt(marker.periodNote)}
                    </span>
                  </button>
                ))}
              </div>
            </aside>
          </div>

          {/* Dedicated Sources & Methodology Transparency Section */}
          <section className="rounded-xl border border-[#E6E0D3] dark:border-[#1A2D49] bg-[#F4F0E7]/70 dark:bg-[#0B1B34] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DFD8C8] dark:border-[#1E314F] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#0E274E] dark:text-[#DFC787]">
                  <Info className="w-4 h-4 text-[#99762C] dark:text-[#C8A555]" />
                  <h2 className="font-serif text-2xl font-medium">
                    {t('maps.sourcesHeading')}
                  </h2>
                </div>
                <p className="text-xs text-[#55637A] dark:text-[#98A7BE]">
                  {activeMap.isReconstruction ? t('maps.reconstructionLabel') : t('maps.originalLabel')}
                </p>
              </div>
              <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${vMeta.cls}`}>
                <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{t('maps.verificationStatus')}: {vMeta.label}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#647187] dark:text-[#8E9EB5]">
                  {t('maps.approximateDateLabel')}
                </p>
                <p className="text-[#142033] dark:text-[#E5E9F0]">{lt(activeMap.approximateDate)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#647187] dark:text-[#8E9EB5]">
                  {t('maps.geographicAreaLabel')}
                </p>
                <p className="text-[#142033] dark:text-[#E5E9F0]">{lt(activeMap.geographicArea)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#647187] dark:text-[#8E9EB5]">
                  {t('maps.creatorLabel')}
                </p>
                <p className="text-[#142033] dark:text-[#E5E9F0]">{activeMap.creatorCredit}</p>
              </div>
              <div className="space-y-1 md:col-span-2 lg:col-span-3 pt-2 border-t border-[#E6E0D3] dark:border-[#1A2D49]">
                <p className="text-xs font-medium text-[#647187] dark:text-[#8E9EB5]">
                  {t('maps.methodologyLabel')}
                </p>
                <p className="leading-relaxed text-[#2F3D54] dark:text-[#CBD4E1]">
                  {lt(activeMap.methodologyNote)}
                </p>
              </div>
              <div className="space-y-1 md:col-span-2 lg:col-span-3">
                <p className="text-xs font-medium text-[#647187] dark:text-[#8E9EB5]">
                  {t('maps.uncertaintyLabel')}
                </p>
                <p className="leading-relaxed text-[#2F3D54] dark:text-[#CBD4E1]">
                  {lt(activeMap.uncertaintyNote)}
                </p>
              </div>
            </div>

            {activeMap.references.length > 0 && (
              <div className="pt-4 border-t border-[#E6E0D3] dark:border-[#1A2D49] space-y-3">
                <p className="text-xs font-medium text-[#647187] dark:text-[#8E9EB5]">
                  {t('maps.referencesLabel')}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {activeMap.references.map((ref, idx) => (
                    <li
                      key={`${ref.label}-${idx}`}
                      className="rounded-lg border border-[#E0D9CA] dark:border-[#1E314F] bg-white/80 dark:bg-[#0D1E38] px-3.5 py-2.5 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <p className="font-medium text-[#0E274E] dark:text-[#F4EFE4] truncate">
                          {ref.label}
                        </p>
                        <p className="text-[#647187] dark:text-[#98A7BE]">
                          {ref.institution} · {ref.type}
                        </p>
                      </div>
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#193D75] hover:text-[#0E274E] dark:text-[#DFC787] shrink-0 mt-0.5"
                          aria-label={ref.label}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
