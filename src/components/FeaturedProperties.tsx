import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PropertyCategory, PropertyItem } from '../data/estates';
import { PropertyCard3D } from './PropertyCard3D';
import { useMotionPreferences } from '../hooks/useMotionPreferences';

gsap.registerPlugin(ScrollTrigger);

interface FeaturedPropertiesProps {
  projects: PropertyItem[];
  onSelectProperty: (property: PropertyItem) => void;
}

const CATEGORIES: PropertyCategory[] = [
  'All',
  'Coastal Villa',
  'Penthouse',
  'Himalayan Retreat',
];

export function FeaturedProperties({
  projects,
  onSelectProperty,
}: FeaturedPropertiesProps) {
  const [activeCategory, setActiveCategory] = useState<PropertyCategory>('All');
  const gridRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [projects.length]);

  /* =========================================================
     ACTION EFFECT 9: Filter Chips
     Hide non-matching via `hidden` attribute; animate matching
     cards with fromTo y: 36, scale: .96, stagger .07 + refresh
     ========================================================= */
  const handleSelectCategory = (category: PropertyCategory) => {
    setActiveCategory(category);

    requestAnimationFrame(() => {
      if (!gridRef.current) return;
      const visibleCards = Array.from(
        gridRef.current.querySelectorAll<HTMLElement>('[data-batch-card]:not([hidden])')
      );

      if (!reducedMotion && visibleCards.length) {
        gsap.fromTo(
          visibleCards,
          { y: 36, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }
      ScrollTrigger.refresh();
    });
  };

  return (
    <section
      id="properties"
      className="relative border-t border-[#1c1713]/10 bg-[#f7f3eb] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Aligned Section Header with Heading Parallax + Filter Chips */}
        <div className="mb-8 flex flex-col justify-between gap-6 lg:mb-10 lg:flex-row lg:items-end">
          <div data-heading-parallax className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#b68425]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6b16]">
                Featured Residences
              </span>
            </div>
            <h2 className="font-serif-display text-4xl font-medium leading-[1.08] tracking-tight text-[#1c1713] sm:text-5xl">
              Curated Architectural <span className="italic text-[#9a6b16]">Portfolio</span>
            </h2>
            <p className="text-base leading-relaxed text-[#574d42]">
              Explore curated residences across India’s premier coastlines, skylines, and
              mountain ridges, or open any dossier for architectural specs and 3D models.
            </p>
          </div>

          <div
            className="glass-panel grid w-full grid-cols-2 gap-1.5 rounded-2xl p-1.5 sm:inline-flex sm:w-auto sm:flex-nowrap sm:items-center sm:rounded-full lg:self-end"
            role="tablist"
            aria-label="Filter properties by architectural style"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(category)}
                  className={`min-h-[44px] w-full rounded-xl px-3 py-2 text-center text-xs font-semibold tracking-wider transition-all duration-300 sm:w-auto sm:whitespace-nowrap sm:rounded-full sm:px-4 ${
                    active
                      ? 'bg-[#b68425] text-[#fffdf9] shadow-sm'
                      : 'text-[#574d42] hover:text-[#1c1713]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 3-Column Grid with Staggered Batch Entrance + hidden attribute filtering */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {projects.map((property) => {
            const isHidden =
              activeCategory !== 'All' && property.category !== activeCategory;
            return (
              <div
                key={property.id}
                data-batch-card
                hidden={isHidden}
                className="h-full"
              >
                <PropertyCard3D property={property} onInspect={onSelectProperty} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
