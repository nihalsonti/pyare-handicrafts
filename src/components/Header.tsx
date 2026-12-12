import { Menu, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppUrl, PAGE_LABELS, PAGE_PATHS, PageId } from '../data/siteInfo';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string; href: string }[] = [
  { id: 'home', label: PAGE_LABELS.home, href: PAGE_PATHS.home },
  { id: 'products', label: PAGE_LABELS.products, href: PAGE_PATHS.products },
  { id: 'wholesale', label: PAGE_LABELS.wholesale, href: PAGE_PATHS.wholesale },
  { id: 'branches', label: PAGE_LABELS.branches, href: PAGE_PATHS.branches },
  { id: 'contact', label: PAGE_LABELS.contact, href: PAGE_PATHS.contact },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#111111]/95 backdrop-blur-sm border-b border-[#D4AF37]/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          <BrandLogo variant="dark" size="sm" />
          <span className="font-serif-display text-xl sm:text-2xl font-semibold tracking-wide text-[#FAF7F0] whitespace-nowrap shrink-0">
            Pyare Handicraft
          </span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${
                  isActive
                    ? 'text-[#D4AF37]'
                    : 'text-[#FAF7F0]/85 hover:text-[#D4AF37]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#D4AF37]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={buildWhatsAppUrl('Hello Pyare Handicraft, I would like to enquire about your products.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-md bg-[#D4AF37] text-[#111111] text-xs font-semibold tracking-wide hover:bg-[#E2C25B] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F0]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#D4AF37]/35 text-[#FAF7F0] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#111111] border-t border-[#D4AF37]/20 px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3 py-3 min-h-[44px] rounded-md text-base font-medium transition-colors block ${
                    isActive
                      ? 'bg-[#D4AF37]/15 text-[#D4AF37]'
                      : 'text-[#FAF7F0] hover:bg-[#FAF7F0]/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={buildWhatsAppUrl('Hello Pyare Handicraft, I would like to enquire about your products.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-md bg-[#D4AF37] text-[#111111] text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
