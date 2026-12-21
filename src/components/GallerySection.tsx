import { useEffect, useRef, useState } from 'react';
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Expand,
  LayoutGrid,
  MapPin,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/estates';

interface GallerySectionProps {
  onLockScroll: (locked: boolean) => void;
}

/* =========================================================
   ACTION EFFECT 10: Gallery Lightbox
   Blurred backdrop, prev/next buttons, Arrow/Esc keys,
   focus moved into viewer & restored on close, lenis.stop()
   ========================================================= */
export function GallerySection({ onLockScroll }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [galleryMode, setGalleryMode] = useState<'bento' | 'coverflow3d'>('bento');
  const [coverIndex, setCoverIndex] = useState<number>(0);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const swipeStartXRef = useRef<number | null>(null);

  const openLightbox = (index: number, triggerEl: HTMLElement) => {
    triggerRef.current = triggerEl;
    setSelectedIndex(index);
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    onLockScroll(true);
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((idx) =>
          idx === null ? null : (idx + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((idx) =>
          idx === null
            ? null
            : (idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      onLockScroll(false);
      triggerRef.current?.focus();
    };
  }, [selectedIndex, onLockScroll]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const getCoverflowTransform = (idx: number) => {
    const total = GALLERY_ITEMS.length;
    let diff = idx - coverIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const abs = Math.abs(diff);
    if (abs > 2) {
      return {
        transform: `translateX(${diff * 260}px) translateZ(-420px) scale(0.65)`,
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none' as const,
      };
    }

    const translateX = diff * 255;
    const translateZ = -abs * 150;
    const rotateY = -diff * 24;
    const scale = 1 - abs * 0.14;
    const opacity = 1 - abs * 0.3;

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex: 20 - abs,
      pointerEvents: 'auto' as const,
    };
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-t border-[#1c1713]/10 bg-[#f7f3eb] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Header + Mode Switcher */}
        <div className="mb-8 flex flex-col justify-between gap-5 lg:mb-10 lg:flex-row lg:items-end">
          <div data-heading-parallax className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#b68425]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6b16]">
                Visual Immersion
              </span>
            </div>
            <h2 className="font-serif-display text-4xl font-medium leading-[1.08] tracking-tight text-[#1c1713] sm:text-5xl">
              Architectural <span className="italic text-[#9a6b16]">Gallery</span>
            </h2>
          </div>

          <div className="glass-panel inline-flex items-center gap-1.5 self-start rounded-full p-1.5 lg:self-end">
            <button
              type="button"
              onClick={() => setGalleryMode('bento')}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition-all ${
                galleryMode === 'bento'
                  ? 'bg-[#b68425] text-[#fffdf9]'
                  : 'text-[#574d42] hover:text-[#1c1713]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Bento Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setGalleryMode('coverflow3d')}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition-all ${
                galleryMode === 'coverflow3d'
                  ? 'bg-[#b68425] text-[#fffdf9]'
                  : 'text-[#574d42] hover:text-[#1c1713]'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D Depth Stage</span>
            </button>
          </div>
        </div>

        {galleryMode === 'bento' ? (
          /* Symmetrical 12-Column Bento Grid with Clip-Path Reveal + 1.08/1.1s Image Zoom */
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:auto-rows-[215px] lg:auto-rows-[240px]">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                data-clip-reveal
                onClick={(e) => openLightbox(idx, e.currentTarget)}
                className={`img-zoom-wrap group relative min-h-[220px] overflow-hidden rounded-2xl border border-[#1c1713]/10 bg-[#efe8dc] text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-[#b68425] md:min-h-0 ${item.spanClass}`}
              >
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.location}`}
                  decoding="async"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#09090b]/70 text-[#f5f2eb] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:border-[#d4af37]/60 group-hover:opacity-100">
                  <Expand className="h-4 w-4 text-[#ebd38d]" />
                </div>
                <div className="absolute inset-x-5 bottom-5 space-y-1.5">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
                    {item.category}
                  </span>
                  <h3 className="font-serif-display text-xl font-medium text-[#f5f2eb] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="flex items-center gap-1.5 text-xs text-[#c4c4cc]">
                    <MapPin className="h-3.5 w-3.5 text-[#d4af37]" />
                    <span>{item.location}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* Interactive 3D Perspective Coverflow Stage */
          <div className="space-y-6">
            <div
              className="relative flex h-[360px] touch-pan-y items-center justify-center overflow-hidden rounded-2xl border border-[#1c1713]/10 bg-gradient-to-b from-[#ebe2d2] to-[#f7f2e8] sm:h-[420px]"
              style={{ perspective: '1300px' }}
              onTouchStart={(e) => {
                swipeStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (swipeStartXRef.current === null) return;
                const endX = e.changedTouches[0]?.clientX ?? swipeStartXRef.current;
                const dx = endX - swipeStartXRef.current;
                swipeStartXRef.current = null;
                if (Math.abs(dx) > 40) {
                  setCoverIndex((prev) =>
                    dx < 0
                      ? (prev + 1) % GALLERY_ITEMS.length
                      : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  );
                }
              }}
            >
              <div
                className="relative flex h-full w-full items-center justify-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {GALLERY_ITEMS.map((item, idx) => {
                  const styleObj = getCoverflowTransform(idx);
                  const isCenter = idx === coverIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={(e) =>
                        isCenter
                          ? openLightbox(idx, e.currentTarget)
                          : setCoverIndex(idx)
                      }
                      style={{
                        transform: styleObj.transform,
                        opacity: styleObj.opacity,
                        zIndex: styleObj.zIndex,
                        pointerEvents: styleObj.pointerEvents,
                      }}
                      className={`img-zoom-wrap group absolute w-[78%] max-w-[540px] overflow-hidden rounded-2xl border bg-[#fffdf9] text-left shadow-[0_26px_70px_rgba(28,23,19,0.28)] transition-all duration-500 ease-out ${
                        isCenter
                          ? 'border-[#b68425]'
                          : 'border-[#1c1713]/15 hover:border-[#b68425]/50'
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/90 via-transparent to-transparent" />
                        <div className="absolute inset-x-5 bottom-4">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
                            {item.category} · {item.location}
                          </span>
                          <h3 className="font-serif-display mt-0.5 text-xl font-medium text-[#f5f2eb] sm:text-2xl">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  setCoverIndex(
                    (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                aria-label="Previous 3D slide"
                className="absolute left-4 top-1/2 z-30 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[#1c1713]/15 bg-[#fffdf9]/90 text-[#1c1713] shadow-md backdrop-blur-md transition-colors hover:border-[#b68425] hover:text-[#9a6b16]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setCoverIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Next 3D slide"
                className="absolute right-4 top-1/2 z-30 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[#1c1713]/15 bg-[#fffdf9]/90 text-[#1c1713] shadow-md backdrop-blur-md transition-colors hover:border-[#b68425] hover:text-[#9a6b16]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="text-xs text-[#574d42]">
                Click side panels to rotate in 3D space, or click the center frame to
                expand.
              </p>
              <div className="flex items-center gap-2">
                {GALLERY_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Focus ${item.title}`}
                    onClick={() => setCoverIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === coverIndex
                        ? 'w-8 bg-[#b68425]'
                        : 'w-2.5 bg-[#1c1713]/20 hover:bg-[#1c1713]/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Architectural Lightbox */}
      {activeItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1713]/80 p-4 backdrop-blur-2xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close gallery lightbox"
            className="absolute right-5 top-5 z-20 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#1c1713]/15 bg-[#fffdf9]/95 text-[#1c1713] shadow-lg transition-colors hover:border-[#b68425] hover:text-[#9a6b16]"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              );
            }}
            aria-label="Previous gallery image"
            className="absolute left-3 top-1/2 z-20 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[#1c1713]/15 bg-[#fffdf9]/90 text-[#1c1713] shadow-lg transition-colors hover:border-[#b68425] hover:text-[#9a6b16] sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length);
            }}
            aria-label="Next gallery image"
            className="absolute right-3 top-1/2 z-20 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[#1c1713]/15 bg-[#fffdf9]/90 text-[#1c1713] shadow-lg transition-colors hover:border-[#b68425] hover:text-[#9a6b16] sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className="w-full max-w-5xl overflow-hidden rounded-2xl border border-[#1c1713]/15 bg-[#fffdf9] shadow-[0_32px_96px_rgba(28,23,19,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-[#efe8dc]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1c1713]/10 p-5 sm:px-7">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9a6b16]">
                  {activeItem.category} · {activeItem.location}
                </span>
                <h3 className="font-serif-display mt-1 text-2xl font-medium text-[#1c1713]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#574d42]">
                  {activeItem.architecturalNote}
                </p>
              </div>
              <span className="rounded-full border border-[#1c1713]/10 bg-[#f5efe4] px-3.5 py-1.5 text-xs font-semibold text-[#574d42] tabular-nums">
                0{selectedIndex + 1} / 0{GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
