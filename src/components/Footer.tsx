import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (id: string) => void;
}

const FOOTER_LINKS = [
  { id: 'hero', label: 'Overview' },
  { id: 'about', label: 'Philosophy' },
  { id: 'properties', label: 'Residences' },
  { id: 'highlights', label: '3D Anatomy' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Enquire' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#1c1713]/10 bg-[#e5dccb] py-8 sm:py-10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#1c1713]/10 pb-7 md:flex-row md:items-center">
          <div>
            <span className="font-serif-display block text-2xl font-semibold tracking-[0.16em] text-[#1c1713]">
              AURELIA ESTATES
            </span>
            <p className="mt-1 text-xs font-medium tracking-[0.2em] text-[#6d6153] uppercase">
              Living Sculptures · Mumbai · New Delhi · Bengaluru
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6" aria-label="Footer Navigation">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="link-hover min-h-[40px] text-xs font-semibold uppercase tracking-[0.16em] text-[#4f453a]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            data-magnetic
            onClick={() => onNavigate('hero')}
            aria-label="Scroll back to top"
            className="btn-sweep inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#b68425]/45 bg-[#fffdf9] text-[#9a6b16] shadow-sm"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#6d6153] sm:flex-row sm:items-center">
          <p>© 2026 Aurelia Architectural Estates. All rights reserved.</p>
          <p>
            Interactive 3D Real Estate Experience · Crafted with WebGL &amp; Precision
            Design
          </p>
        </div>
      </div>
    </footer>
  );
}
