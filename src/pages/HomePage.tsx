import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { GoldWaveDivider } from '../components/GoldWaveDivider';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CATEGORIES } from '../data/products';
import { BRANCHES, buildWhatsAppUrl, FAQ_ITEMS, PAGE_PATHS, PageId } from '../data/siteInfo';

interface HomePageProps {
  onNavigate: (page: PageId, categoryFilter?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const kundliBranch = BRANCHES.find((b) => b.id === 'kundli')!;
  const delhiBranch = BRANCHES.find((b) => b.id === 'delhi')!;

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
    categoryFilter?: string
  ) => {
    e.preventDefault();
    onNavigate(page, categoryFilter);
  };

  return (
    <div>
      {/* 1. Hero Section — Near-black luxury showcase */}
      <section className="bg-[#111111] text-[#FAF7F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#D4AF37]">
                  Pyare Handicraft · Kundli, Sonipat &amp; Chandni Chowk, Delhi
                </p>
                <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-[#FAF7F0] text-balance">
                  Shaping your home needs
                </h1>
              </div>

              <p className="text-base sm:text-lg text-[#FAF7F0]/80 leading-relaxed max-w-xl">
                An initiative by the wholesalers of Chandni Chowk, with the latest variety of handloom items — bedsheets, blankets, mattresses, and curtains in TDI City, Kundli, Sonipat.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Pyare Handicraft, I would like to enquire about bedsheets, blankets, and home furnishings.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-md bg-[#D4AF37] text-[#111111] text-sm font-semibold hover:bg-[#E2C25B] transition-colors duration-200 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <a
                  href={PAGE_PATHS.branches}
                  onClick={(e) => handleLink(e, 'branches')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-md border border-[#D4AF37]/60 text-[#FAF7F0] text-sm font-medium hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-200 whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span>Visit Our Store</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[#D4AF37]/30">
                <img
                  src="/images/hero-handloom.webp"
                  alt="Bedroom styled with cotton bedsheets, quilted blanket, and curtains from Pyare Handicraft"
                  width={1280}
                  height={720}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#111111]/65 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 text-xs text-[#FAF7F0]/90 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>Bedsheets &amp; Blankets in Kundli</span>
                  <span aria-hidden="true" className="text-[#D4AF37]">·</span>
                  <span>Wholesale Bedsheets in Delhi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldWaveDivider topColor="#111111" bottomColor="#FAF7F0" />

      {/* 2. Categories & Starting Prices */}
      <section className="bg-[#FAF7F0] py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#111111]/10">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B59024]">
                Handloom &amp; Home Furnishing Range
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#111111] text-balance">
                Shop by Category
              </h2>
            </div>

            <a
              href={PAGE_PATHS.products}
              onClick={(e) => handleLink(e, 'products', 'All')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#B59024] transition-colors py-2 self-start sm:self-auto"
            >
              <span>Explore Full Catalogue</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
            {CATEGORIES.map((category) => (
              <article
                key={category.name}
                className="group bg-[#FAF7F0] border border-[#111111]/12 rounded-lg overflow-hidden hover:border-[#D4AF37] transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
              >
                <a
                  href={`${PAGE_PATHS.products}?category=${encodeURIComponent(category.name)}`}
                  onClick={(e) => handleLink(e, 'products', category.name)}
                  className="text-left flex flex-col flex-1 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                >
                  <ImageWithFallback
                    src={category.image}
                    alt={category.alt}
                    width={category.width}
                    height={category.height}
                    aspectClass="aspect-square"
                    fit="contain"
                  />
                  <div className="p-5 flex flex-col flex-1 justify-between gap-3 border-t border-[#111111]/8">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-serif-display text-2xl font-semibold text-[#111111] group-hover:text-[#B59024] transition-colors">
                          {category.name}
                        </h3>
                        <span className="text-sm font-semibold text-[#B59024] tabular-nums whitespace-nowrap">
                          {category.startingPrice}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#111111]/70 leading-relaxed">
                        {category.shortNote}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#111111]/8 flex items-center justify-between text-xs font-medium text-[#111111]/80">
                      <span>View {category.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GoldWaveDivider topColor="#FAF7F0" bottomColor="#F2ECE0" flip />

      {/* 3. Visit Our Store & Branch Preview */}
      <section className="bg-[#F2ECE0] py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B59024]">
                Visit Our Store
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#111111] text-balance">
                Retail Showroom in Kundli &amp; Wholesale Hub in Delhi
              </h2>
            </div>

            <a
              href={PAGE_PATHS.branches}
              onClick={(e) => handleLink(e, 'branches')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#B59024] transition-colors py-2 self-start sm:self-auto"
            >
              <span>Inside Our Store &amp; Directions</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            </a>
          </div>

          {/* Kundli Storefront Spotlight */}
          <div className="bg-[#FAF7F0] border border-[#111111]/12 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 bg-[#F2ECE0]">
              <ImageWithFallback
                src="/images/shopfront-wide.webp"
                alt="Wide storefront view of Pyare Handicraft at Shop No. 18, Rodeo Drive Mall, TDI City, Sector-61, Kundli, Sonipat"
                width={1000}
                height={1000}
                aspectClass="aspect-square"
                fit="contain"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#B59024]">
                  {kundliBranch.roleLabel}
                </p>
                <h3 className="font-serif-display text-3xl font-semibold text-[#111111]">
                  {kundliBranch.name}
                </h3>
                <p className="text-sm text-[#111111]/80">{kundliBranch.subtitle}</p>
                <p className="text-sm text-[#111111]/75 leading-relaxed flex items-start gap-2 pt-1">
                  <MapPin className="w-4 h-4 text-[#B59024] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{kundliBranch.address}</span>
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm tabular-nums text-[#111111]/85 pt-1">
                  {kundliBranch.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/[^0-9+]/g, '')}`}
                      className="hover:text-[#B59024] hover:underline"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#111111]/10 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${kundliBranch.telPrimary}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md bg-[#111111] text-[#FAF7F0] text-sm font-medium hover:bg-[#262626] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Call Showroom</span>
                </a>
                <a
                  href={kundliBranch.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md border border-[#111111]/25 text-[#111111] text-sm font-medium hover:border-[#D4AF37] hover:text-[#B59024] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#B59024]" aria-hidden="true" />
                  <span>Directions</span>
                </a>
                <a
                  href={PAGE_PATHS.branches}
                  onClick={(e) => handleLink(e, 'branches')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B59024] hover:underline py-2 sm:ml-auto"
                >
                  <span>View Inside Our Store</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Second Branch Card: Balaji Handlooms */}
          <div className="bg-[#FAF7F0] border border-[#111111]/12 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#B59024]">
                {delhiBranch.roleLabel}
              </p>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#111111]">
                {delhiBranch.name}{' '}
                <span className="text-base font-normal text-[#111111]/75">
                  ({delhiBranch.proprietor})
                </span>
              </h3>
              <p className="text-sm text-[#111111]/80">{delhiBranch.subtitle}</p>
              <p className="text-sm text-[#111111]/75 flex items-start gap-2 pt-1">
                <MapPin className="w-4 h-4 text-[#B59024] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{delhiBranch.address}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`tel:${delhiBranch.telPrimary}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md bg-[#111111] text-[#FAF7F0] text-sm font-medium hover:bg-[#262626] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Call Delhi Branch</span>
              </a>
              <a
                href={delhiBranch.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md border border-[#111111]/25 text-[#111111] text-sm font-medium hover:border-[#D4AF37] hover:text-[#B59024] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#B59024]" aria-hidden="true" />
                <span>Directions</span>
              </a>
              <a
                href={PAGE_PATHS.wholesale}
                onClick={(e) => handleLink(e, 'wholesale')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B59024] hover:underline py-2"
              >
                <span>Wholesale Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <GoldWaveDivider topColor="#F2ECE0" bottomColor="#FAF7F0" />

      {/* 4. About Section (GEO) + FAQ Section (AEO) */}
      <section className="bg-[#FAF7F0] py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
          {/* About Pyare Handicraft */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#111111]/10">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B59024]">
                About Us
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#111111] text-balance">
                About Pyare Handicraft &amp; Balaji Handlooms
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-[#111111]/80 leading-relaxed">
              <p>
                <strong>Pyare Handicraft</strong> is a home furnishing showroom located at Shop No. 18, Rodeo Drive Mall, TDI City, Sector-61, Kundli, Distt. Sonipat, Haryana. It is an initiative by the wholesalers of Chandni Chowk, bringing wholesale-backed handloom variety directly to retail and family shoppers in Kundli and Sonipat.
              </p>
              <p>
                Our showroom carries bedsheets, blankets, mattresses, folding mattresses, pillows, towels, curtains, foot mats, carpets, table linen, and cushion covers. For bulk and trade buyers looking for wholesale bedsheets in Delhi, our second branch, <strong>Balaji Handlooms</strong> (Prop. Rajeev Kochar), operates from 4524, Krishna Bazar, Cloth Market, Delhi-110006 as wholesale dealers in bed sheets, blankets, and towel sets.
              </p>
              <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <a
                  href={PAGE_PATHS.products}
                  onClick={(e) => handleLink(e, 'products', 'All')}
                  className="text-[#B59024] hover:underline"
                >
                  Browse All Products
                </a>
                <a
                  href={PAGE_PATHS.wholesale}
                  onClick={(e) => handleLink(e, 'wholesale')}
                  className="text-[#B59024] hover:underline"
                >
                  Wholesale at Balaji Handlooms
                </a>
                <a
                  href={PAGE_PATHS.contact}
                  onClick={(e) => handleLink(e, 'contact')}
                  className="text-[#B59024] hover:underline"
                >
                  Contact &amp; Store Maps
                </a>
              </div>
            </div>
          </div>

          {/* Frequently Asked Questions */}
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B59024]">
                Quick Answers
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#111111] text-balance">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {FAQ_ITEMS.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-[#F2ECE0] border border-[#111111]/10 rounded-lg p-5 sm:p-6 space-y-2"
                >
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#111111]">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#111111]/80 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GoldWaveDivider topColor="#FAF7F0" bottomColor="#111111" flip />
    </div>
  );
}
