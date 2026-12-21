import { ArrowUpRight, Bath, BedDouble, MapPin, Maximize2 } from 'lucide-react';
import { PropertyItem } from '../data/estates';

interface PropertyCard3DProps {
  property: PropertyItem;
  onInspect: (property: PropertyItem) => void;
}

export function PropertyCard3D({ property, onInspect }: PropertyCard3DProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#1c1713]/10 bg-[#fffdf9] shadow-[0_14px_38px_rgba(28,23,19,0.07)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#b68425]/55 hover:shadow-[0_24px_56px_rgba(182,132,37,0.16)]">
      {/* Image Hover Zoom (scale 1.08 over 1.1s) */}
      <div className="img-zoom-wrap relative aspect-[16/10] w-full bg-[#efe8dc]">
        <img
          src={property.image}
          alt={`${property.title} in ${property.location}`}
          decoding="async"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c1713]/75 via-[#1c1713]/15 to-transparent" />

        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/25 bg-[#1c1713]/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#fffdf9] backdrop-blur-md">
            {property.category}
          </span>
          <span className="rounded-full border border-[#ebd38d]/50 bg-[#1c1713]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ebd38d] backdrop-blur-md">
            {property.status}
          </span>
        </div>

        <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-xs font-medium text-[#fffdf9]">
          <MapPin className="h-3.5 w-3.5 text-[#ebd38d]" />
          <span>
            {property.location}, {property.country}
          </span>
        </div>
      </div>

      {/* Aligned Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="font-serif-display text-2xl font-medium leading-tight text-[#1c1713] transition-colors group-hover:text-[#9a6b16]">
            {property.title}
          </h3>
          <p className="mt-1 text-xs font-medium tracking-wide text-[#574d42]">
            {property.subtitle}
          </p>
          <div className="mt-3.5 flex items-baseline justify-between">
            <span className="font-serif-display text-2xl font-semibold tracking-tight text-[#9a6b16] tabular-nums">
              {property.price}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7a6d5e]">
              {property.year}
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-3 divide-x divide-[#1c1713]/10 rounded-xl border border-[#1c1713]/8 bg-[#f5efe4] py-2.5">
            <div className="flex flex-col items-center justify-center px-2 text-center">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1c1713] tabular-nums">
                <BedDouble className="h-3.5 w-3.5 text-[#b68425]" />
                <span>{property.beds}</span>
              </div>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-widest text-[#7a6d5e]">
                Beds
              </span>
            </div>

            <div className="flex flex-col items-center justify-center px-2 text-center">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1c1713] tabular-nums">
                <Bath className="h-3.5 w-3.5 text-[#b68425]" />
                <span>{property.baths}</span>
              </div>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-widest text-[#7a6d5e]">
                Baths
              </span>
            </div>

            <div className="flex flex-col items-center justify-center px-2 text-center">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1c1713] tabular-nums">
                <Maximize2 className="h-3.5 w-3.5 text-[#b68425]" />
                <span>{property.areaSqFt}</span>
              </div>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-widest text-[#7a6d5e]">
                Sq.Ft.
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onInspect(property)}
            className="btn-sweep flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#1c1713]/15 bg-[#faf6ee] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1c1713]"
          >
            <span>Inspect Residence</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
