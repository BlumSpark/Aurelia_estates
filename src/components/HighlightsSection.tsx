import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box, Layers, Pause, Play, Rotate3d, ScanLine } from 'lucide-react';
import { HIGHLIGHT_ZONES } from '../data/estates';
import { Anatomy3DCanvas, AnatomyViewMode } from './Anatomy3DCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HighlightsSectionProps {
  reducedMotion: boolean;
}

export function HighlightsSection({ reducedMotion }: HighlightsSectionProps) {
  const [activeZoneId, setActiveZoneId] = useState<string>(HIGHLIGHT_ZONES[0].id);
  const [exploded, setExploded] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<AnatomyViewMode>('solid');
  const listRef = useRef<HTMLDivElement>(null);

  const activeZone =
    HIGHLIGHT_ZONES.find((z) => z.id === activeZoneId) ?? HIGHLIGHT_ZONES[0];

  // Scroll-driven camera focus only on side-by-side desktop layout (lg: 1024px+)
  // so mobile vertical scrolling past feature cards below the 3D stage never fights touch orbit
  useEffect(() => {
    if (reducedMotion || !listRef.current) return;
    if (window.innerWidth < 1024) return;

    const triggers: ScrollTrigger[] = [];
    const blocks = listRef.current.querySelectorAll<HTMLElement>('[data-zone-id]');

    blocks.forEach((block) => {
      const zoneId = block.dataset.zoneId;
      if (!zoneId) return;
      const st = ScrollTrigger.create({
        trigger: block,
        start: 'top 60%',
        end: 'bottom 60%',
        onEnter: () => setActiveZoneId(zoneId),
        onEnterBack: () => setActiveZoneId(zoneId),
      });
      triggers.push(st);
    });

    return () => triggers.forEach((t) => t.kill());
  }, [reducedMotion]);

  return (
    <section
      id="highlights"
      className="relative overflow-hidden border-t border-[#1c1713]/10 bg-[#efe8dc] py-12 sm:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-60" />

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 lg:mb-10 lg:flex-row lg:items-end">
          <div data-heading-parallax className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#b68425]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6b16]">
                Property Highlights &amp; 3D Anatomy
              </span>
            </div>
            <h2 className="font-serif-display text-4xl font-medium leading-[1.08] tracking-tight text-[#1c1713] sm:text-5xl">
              Engineered Precision in <span className="italic text-[#9a6b16]">Every Plane</span>
            </h2>
            <p className="text-base leading-relaxed text-[#574d42]">
              Drag inside the 3D viewport to rotate 360°, toggle <strong>X-Ray Blueprint</strong>{' '}
              wireframe mode, separate structural tiers in Exploded View, or tap any
              numbered beacon to inspect signature amenities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setViewMode((prev) => (prev === 'solid' ? 'xray' : 'solid'))
              }
              className={`btn-sweep inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] shadow-sm ${
                viewMode === 'xray'
                  ? 'border-[#b68425] bg-[#b68425] text-[#fffdf9]'
                  : 'border-[#1c1713]/15 bg-[#fffdf9] text-[#9a6b16]'
              }`}
            >
              {viewMode === 'xray' ? (
                <>
                  <Box className="h-4 w-4" />
                  <span>Solid Massing</span>
                </>
              ) : (
                <>
                  <ScanLine className="h-4 w-4" />
                  <span>X-Ray Blueprint</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setExploded((prev) => !prev)}
              className={`btn-sweep inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] shadow-sm ${
                exploded
                  ? 'border-[#b68425] bg-[#b68425] text-[#fffdf9]'
                  : 'border-[#b68425]/45 bg-[#fffdf9] text-[#9a6b16]'
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>{exploded ? 'Assemble Layers' : 'Explode 3D Layers'}</span>
            </button>

            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#1c1713]/15 bg-[#fffdf9] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1c1713] shadow-sm transition-colors hover:border-[#b68425]"
            >
              {autoRotate ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#b68425]" />
                  <span>Pause Spin</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#b68425]" />
                  <span>Auto Spin</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Aligned Split Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
          <div
            data-reveal
            className="relative flex flex-col overflow-hidden rounded-2xl border border-[#1c1713]/12 bg-gradient-to-b from-[#ebe1cf] via-[#f6f0e4] to-[#e7dbc6] shadow-[0_18px_46px_rgba(28,23,19,0.08)] lg:col-span-7"
          >
            <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1c1713]/12 bg-[#fffdf9]/85 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#443b31] backdrop-blur-md">
                <Rotate3d className="h-3.5 w-3.5 text-[#b68425]" />
                <span>Drag 360° inside model</span>
              </div>
              <span className="rounded-full border border-[#b68425]/40 bg-[#fffdf9]/88 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9a6b16] backdrop-blur-md">
                {viewMode === 'xray' ? 'Blueprint' : 'Solid'} ·{' '}
                {exploded ? 'Exploded' : 'Assembled'}
              </span>
            </div>

            <div className="relative h-[320px] sm:h-[400px] lg:flex-1 lg:min-h-[420px]">
              <Anatomy3DCanvas
                activeZoneId={activeZoneId}
                onSelectZone={(id) => {
                  setActiveZoneId(id);
                  setAutoRotate(false);
                }}
                exploded={exploded}
                autoRotate={autoRotate}
                viewMode={viewMode}
                reducedMotion={reducedMotion}
              />
            </div>

            <div className="border-t border-[#1c1713]/10 bg-[#fffdf9]/95 p-5 sm:px-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9a6b16]">
                    Zone {activeZone.code} · {activeZone.subtitle}
                  </span>
                  <h3 className="font-serif-display mt-0.5 text-2xl font-medium leading-tight text-[#1c1713]">
                    {activeZone.title}
                  </h3>
                </div>
                <div className="flex shrink-0 items-center justify-between gap-3 rounded-xl border border-[#b68425]/35 bg-[#fbf4e4] px-4 py-2.5 text-left sm:min-w-[172px] sm:flex-col sm:items-start sm:justify-center sm:gap-0.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] leading-tight text-[#7a6d5e]">
                    {activeZone.metricLabel}
                  </span>
                  <span className="font-serif-display block whitespace-nowrap text-xl font-semibold leading-tight text-[#9a6b16] tabular-nums">
                    {activeZone.metricValue}
                  </span>
                </div>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#574d42]">
                {activeZone.description}
              </p>
            </div>
          </div>

          {/* Right Column: Focus-on-Scroll Feature Blocks */}
          <div ref={listRef} className="flex flex-col justify-between gap-2.5 lg:col-span-5">
            {HIGHLIGHT_ZONES.map((zone) => {
              const active = zone.id === activeZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  data-focus-block
                  data-zone-id={zone.id}
                  onClick={() => {
                    setActiveZoneId(zone.id);
                    setAutoRotate(false);
                  }}
                  className={`focus-block group flex min-h-[72px] w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left sm:gap-4 sm:p-4 ${
                    active
                      ? 'on border-[#b68425] bg-[#fffdf9] shadow-[0_10px_28px_rgba(182,132,37,0.14)]'
                      : 'border-[#1c1713]/10 bg-[#faf6ee] hover:border-[#b68425]/45 hover:bg-[#fffdf9]'
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-3.5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold tracking-wider tabular-nums transition-colors ${
                        active
                          ? 'border-[#b68425] bg-[#b68425] text-[#fffdf9]'
                          : 'border-[#1c1713]/12 bg-[#efe8dc] text-[#9a6b16] group-hover:border-[#b68425]/50'
                      }`}
                    >
                      {zone.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate text-sm font-semibold tracking-wide text-[#1c1713] sm:text-[15px]">
                        {zone.title}
                      </h4>
                      <p className="truncate text-xs text-[#574d42]">{zone.subtitle}</p>
                    </div>
                  </div>

                  <div
                    className={`flex w-[134px] shrink-0 flex-col justify-center rounded-lg border px-2.5 py-1.5 text-left sm:w-[154px] sm:px-3 ${
                      active
                        ? 'border-[#b68425]/40 bg-[#fbf4e4]'
                        : 'border-[#1c1713]/10 bg-[#f3ece0] group-hover:border-[#b68425]/30'
                    }`}
                  >
                    <span className="block whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.08em] leading-tight text-[#7a6d5e]">
                      {zone.metricLabel}
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap text-xs font-bold leading-tight text-[#9a6b16] tabular-nums sm:text-[13px]">
                      {zone.metricValue}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
