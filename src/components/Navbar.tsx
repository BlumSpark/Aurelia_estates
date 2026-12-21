import { useEffect, useState } from 'react';
import { ArrowUpRight, Database, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  onNavigate: (id: string) => void;
  onOpenCms: () => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Overview' },
  { id: 'about', label: 'Philosophy' },
  { id: 'properties', label: 'Residences' },
  { id: 'highlights', label: '3D Anatomy' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Enquire' },
];

export function Navbar({
  activeSection,
  scrollProgress,
  onNavigate,
  onOpenCms,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* =========================================================
     ACTION EFFECT 8: Navbar transparent at top, blur(14px) after 60px
     ========================================================= */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        style={
          scrolled
            ? {
                backgroundColor: 'rgba(247, 243, 235, 0.88)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
              }
            : { backgroundColor: 'rgba(247, 243, 235, 0.35)' }
        }
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#1c1713]/10 py-2.5 shadow-[0_10px_30px_rgba(28,23,19,0.08)]'
            : 'py-3 sm:py-4'
        }`}
      >
        {/* 2px Accent Scroll Progress Bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#1c1713]/8">
          <div
            className="h-full bg-gradient-to-r from-[#b68425]/60 via-[#d4a64a] to-[#9a6b16] transition-[width] duration-150 ease-out"
            style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
          />
        </div>

        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Brand Crest */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNav('hero');
            }}
            className="group flex min-h-[44px] items-center gap-3 text-left focus:outline-none"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#b68425]/45 bg-[#fffdf9]/90 shadow-sm transition-colors duration-300 group-hover:border-[#b68425]">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="h-5 w-5 text-[#9a6b16] transition-transform duration-500 group-hover:scale-110"
                aria-hidden="true"
              >
                <path
                  d="M16 4L27 25H5L16 4Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 11L21.5 22H10.5L16 11Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="leading-none">
              <span className="font-serif-display block text-xl font-semibold tracking-[0.16em] text-[#1c1713]">
                AURELIA
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.34em] text-[#9a6b16]">
                ESTATES
              </span>
            </div>
          </a>

          {/* Desktop Navigation with Link Hover + Smooth Anchor Scroll */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={`link-hover min-h-[44px] text-xs font-semibold uppercase tracking-[0.16em] ${
                    isActive ? 'is-active text-[#9a6b16]' : 'text-[#443b31]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + CMS Studio + Mobile Hamburger (44px min tap targets) */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenCms}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#1c1713]/15 bg-[#fffdf9]/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1c1713] shadow-sm transition-colors hover:border-[#b68425] hover:text-[#9a6b16]"
            >
              <Database className="h-3.5 w-3.5 text-[#b68425]" />
              <span className="hidden md:inline">CMS</span>
            </button>

            <a
              href="#contact"
              data-magnetic
              onClick={(e) => {
                e.preventDefault();
                handleNav('contact');
              }}
              className="btn-sweep hidden min-h-[44px] items-center gap-2 rounded-full border border-[#b68425] bg-[#fffdf9]/90 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#9a6b16] shadow-sm sm:inline-flex"
            >
              <span>Private Viewing</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1c1713]/15 bg-[#fffdf9]/90 text-[#1c1713] transition-colors hover:border-[#b68425] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Glassmorphic Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#f7f3eb]/96 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-5 pb-10 pt-24">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={`flex min-h-[52px] items-center justify-between border-b border-[#1c1713]/10 py-3 text-left transition-colors ${
                    isActive ? 'text-[#9a6b16]' : 'text-[#1c1713]'
                  }`}
                >
                  <span className="font-serif-display text-3xl font-medium tracking-wide">
                    {item.label}
                  </span>
                  <span className="text-xs font-medium tracking-[0.2em] text-[#7a6d5e] tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCms();
              }}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#b68425]/45 bg-[#fffdf9] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#9a6b16]"
            >
              <Database className="h-4 w-4" />
              <span>Open CMS Studio</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="btn-sweep btn-sweep-gold flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#b68425] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#fffdf9]"
            >
              <span>Schedule Private Consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <p className="text-center text-xs tracking-widest text-[#7a6d5e] uppercase">
              Mumbai · New Delhi · Bengaluru
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
