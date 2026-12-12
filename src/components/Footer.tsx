import { Mail, MapPin, Phone } from 'lucide-react';
import { BRANCHES, PAGE_LABELS, PAGE_PATHS, PageId, STORE_EMAIL } from '../data/siteInfo';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#111111] text-[#FAF7F0] border-t border-[#D4AF37]/30">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF7F0]/10">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo variant="dark" size="md" />
              <div>
                <h2 className="font-serif-display text-2xl font-semibold text-[#FAF7F0]">
                  Pyare Handicraft
                </h2>
                <p className="text-xs text-[#D4AF37] tracking-wide">
                  Shaping your home needs
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF7F0]/75 leading-relaxed max-w-sm">
              An initiative by the wholesalers of Chandni Chowk, with the latest variety of handloom items.
            </p>
            <a
              href={`mailto:${STORE_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:underline py-1"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{STORE_EMAIL}</span>
            </a>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-serif-display text-lg font-semibold text-[#D4AF37]">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              {(['home', 'products', 'wholesale', 'branches', 'contact'] as PageId[]).map((id) => (
                <li key={id}>
                  <a
                    href={PAGE_PATHS[id]}
                    onClick={(e) => handleLinkClick(e, id)}
                    className="text-[#FAF7F0]/80 hover:text-[#D4AF37] transition-colors py-1 inline-block"
                  >
                    {PAGE_LABELS[id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Both Branches */}
          {BRANCHES.map((branch) => (
            <div key={branch.id} className="md:col-span-3 space-y-2.5">
              <p className="text-xs text-[#D4AF37] font-medium">{branch.roleLabel}</p>
              <h3 className="font-serif-display text-lg font-semibold text-[#FAF7F0]">
                {branch.name}
              </h3>
              {branch.proprietor && (
                <p className="text-xs text-[#FAF7F0]/70">{branch.proprietor}</p>
              )}
              <p className="text-xs text-[#FAF7F0]/75 leading-relaxed flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{branch.address}</span>
              </p>
              <div className="flex items-start gap-2 text-xs text-[#FAF7F0]/85 pt-1">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-2 gap-y-1 tabular-nums">
                  {branch.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                      className="hover:text-[#D4AF37] transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FAF7F0]/60">
          <p>© {new Date().getFullYear()} Pyare Handicraft &amp; Balaji Handlooms. All rights reserved.</p>
          <p>Bedsheets, Blankets, Mattresses &amp; Curtains in Kundli · Wholesale Bedsheets Delhi</p>
        </div>
      </div>
    </footer>
  );
}
