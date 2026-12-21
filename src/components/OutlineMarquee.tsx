/* =========================================================
   TEXT EFFECT 3: Outline Marquee Text
   Transparent -webkit-text-stroke: 1px, every 3rd word solid
   ========================================================= */
const WORDS = [
  'ARCHITECTURAL',
  'SANCTUARIES',
  'MUMBAI',
  'TRAVERTINE',
  'HORIZON',
  'HIMALAYA',
  'CANTILEVER',
  'SOLARIS',
  'ALIBAUG',
  'PENTHOUSE',
  'INFINITY',
  'NEW DELHI',
];

export function OutlineMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-t border-[#1c1713]/10 bg-[#efe8dc] py-6 sm:py-8 select-none"
    >
      <div
        data-marquee-track
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {[...WORDS, ...WORDS].map((word, idx) => {
          const isSolid = (idx + 1) % 3 === 0;
          return (
            <span
              key={`${word}-${idx}`}
              className={`font-serif-display text-4xl font-semibold tracking-[0.06em] uppercase sm:text-6xl lg:text-7xl ${
                isSolid ? 'text-[#b68425]' : 'marquee-outline'
              }`}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
}
