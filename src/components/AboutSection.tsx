import { Award, Compass, KeyRound, ShieldCheck } from 'lucide-react';

const PILLARS = [
  {
    icon: Compass,
    code: '01',
    title: 'Bespoke Architectural Curation',
    desc: 'Every property in our portfolio is vetted for structural provenance, natural light choreography, and enduring materiality.',
  },
  {
    icon: KeyRound,
    code: '02',
    title: 'Discreet Off-Market Mandates',
    desc: 'Over 65% of our landmark transactions occur privately between verified principals prior to public dossier release.',
  },
  {
    icon: ShieldCheck,
    code: '03',
    title: 'Turnkey Global Concierge',
    desc: 'From cross-border acquisition structuring to bespoke art curation and smart-home commissioning, every detail is handled.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#1c1713]/10 bg-[#faf6ee] py-12 sm:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-70" />

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clip-Path Reveal + Image Hover Zoom */}
          <div data-reveal className="lg:col-span-6">
            <div className="group relative rounded-2xl border border-[#1c1713]/10 bg-[#fffdf9] p-3 shadow-[0_24px_60px_rgba(28,23,19,0.09)]">
              <div
                data-clip-reveal
                className="img-zoom-wrap relative aspect-[4/3] rounded-xl"
              >
                <img
                  src="images/sculptural-atrium.jpg"
                  alt="Hand-carved sculptural travertine spiral staircase inside an Aurelia residence"
                  decoding="async"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c1713]/80 via-transparent to-transparent" />
              </div>

              {/* Top Coordinate Chip */}
              <div className="pointer-events-none absolute left-6 top-6 rounded-full border border-white/30 bg-[#1c1713]/75 px-3.5 py-1.5 backdrop-blur-md">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ebd38d] tabular-nums">
                  28.6001° N · 77.2194° E
                </span>
              </div>

              {/* Bottom Overlay */}
              <div className="pointer-events-none absolute inset-x-7 bottom-7 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#ebd38d]">
                    Private Atelier · Est. 2012
                  </span>
                  <p className="font-serif-display mt-1 text-2xl font-medium text-[#fffdf9] drop-shadow-md">
                    Atrium Residence IX, New Delhi
                  </p>
                </div>

                <div className="glass-gold flex items-center gap-2 rounded-full px-3.5 py-1.5 shadow-lg">
                  <Award className="h-3.5 w-3.5 text-[#9a6b16]" />
                  <span className="text-[11px] font-semibold tracking-wider text-[#1c1713]">
                    Design Laureate 2026
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Heading Parallax + Focus-on-Scroll Pillars + Animated Counters */}
          <div className="space-y-6 lg:col-span-6">
            <div data-heading-parallax className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#b68425]" />
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a6b16]">
                  Our Philosophy
                </span>
              </div>

              <h2 className="font-serif-display text-4xl font-medium leading-[1.08] tracking-tight text-[#1c1713] sm:text-5xl">
                Architecture Designed as <br />
                <span className="italic text-[#9a6b16]">Generational Legacy.</span>
              </h2>

              <p className="text-base leading-relaxed text-[#574d42]">
                Founded across Mumbai, New Delhi, and Bengaluru, Aurelia Estates
                bridges museum-grade architectural brokerage with immersive spatial
                technology. We represent singular Indian residences where topography,
                light, and engineering converge without compromise.
              </p>
            </div>

            <div className="space-y-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.code}
                    data-focus-block
                    className="focus-block group flex items-start gap-4 rounded-xl border border-[#1c1713]/10 bg-[#fffdf9] p-4 shadow-sm hover:border-[#b68425]/45 hover:bg-[#fffaf0]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#b68425]/35 bg-[#b68425]/10 text-[#9a6b16] transition-colors duration-300 group-hover:bg-[#b68425] group-hover:text-[#fffdf9]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold tracking-wide text-[#1c1713] sm:text-base">
                          {pillar.title}
                        </h3>
                        <span className="text-[11px] font-semibold tracking-[0.2em] text-[#8a7d6e] tabular-nums">
                          {pillar.code}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#574d42]">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div data-reveal className="grid grid-cols-3 gap-4 border-t border-[#1c1713]/10 pt-5">
              <div>
                <span
                  data-counter
                  data-counter-target="140"
                  data-counter-suffix="+"
                  className="font-serif-display block text-3xl font-semibold text-[#1c1713] tabular-nums"
                >
                  140+
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7a6d5e]">
                  Delivered Estates
                </span>
              </div>
              <div>
                <span
                  data-counter
                  data-counter-target="28"
                  className="font-serif-display block text-3xl font-semibold text-[#1c1713] tabular-nums"
                >
                  28
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7a6d5e]">
                  Partner Studios
                </span>
              </div>
              <div>
                <span
                  data-counter
                  data-counter-target="24"
                  data-counter-suffix="/7"
                  className="font-serif-display block text-3xl font-semibold text-[#9a6b16] tabular-nums"
                >
                  24/7
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7a6d5e]">
                  Private Advisory
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
