import { ArrowRight, MessageCircle } from 'lucide-react';
import { GoldWaveDivider } from '../components/GoldWaveDivider';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { buildWhatsAppUrl, PAGE_PATHS, PageId } from '../data/siteInfo';

interface ProductsPageProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onNavigate?: (page: PageId) => void;
}

export function ProductsPage({
  selectedCategory,
  onSelectCategory,
  onNavigate,
}: ProductsPageProps) {
  const categoryOptions = ['All', ...CATEGORIES.map((c) => c.name)];

  const priceByCategory = Object.fromEntries(
    CATEGORIES.map((c) => [c.name, c.startingPrice])
  );

  const filteredProducts =
    selectedCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === selectedCategory);

  const activeCategoryMeta = CATEGORIES.find((c) => c.name === selectedCategory);

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#111111] text-[#FAF7F0] py-10 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
            Pyare Handicraft Catalogue
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#FAF7F0] text-balance">
            Home Furnishing Collection
          </h1>
          <p className="text-sm sm:text-base text-[#FAF7F0]/75 max-w-2xl leading-relaxed">
            Browse bedsheets, blankets, mattresses, curtains, pillows, towels, foot mats, carpets, table linen, and cushion covers available at our TDI City, Kundli, Sonipat showroom and Chandni Chowk wholesale branch.
          </p>
        </div>
      </section>

      <GoldWaveDivider topColor="#111111" bottomColor="#FAF7F0" />

      {/* Category Filter + Grid */}
      <section className="bg-[#FAF7F0] py-10 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Interactive Category Filter Bar */}
          <div
            className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#111111]/10"
            role="tablist"
            aria-label="Filter products by category"
          >
            {categoryOptions.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <a
                  key={cat}
                  href={
                    cat === 'All'
                      ? PAGE_PATHS.products
                      : `${PAGE_PATHS.products}?category=${encodeURIComponent(cat)}`
                  }
                  role="tab"
                  aria-selected={isSelected}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory(cat);
                  }}
                  className={`px-4 py-2.5 min-h-[44px] inline-flex items-center rounded-md text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#111111] text-[#D4AF37] border border-[#111111]'
                      : 'bg-[#F2ECE0] text-[#111111]/85 border border-[#111111]/10 hover:border-[#D4AF37]'
                  }`}
                >
                  {cat}
                </a>
              );
            })}
          </div>

          {activeCategoryMeta && (
            <div className="mt-6 py-4 px-5 bg-[#F2ECE0] border border-[#D4AF37]/35 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-serif-display text-2xl font-semibold text-[#111111]">
                  {activeCategoryMeta.name}
                </h2>
                <p className="text-sm text-[#111111]/75">{activeCategoryMeta.shortNote}</p>
              </div>
              <p className="text-base font-semibold text-[#B59024] tabular-nums whitespace-nowrap">
                Category Starting Price: {activeCategoryMeta.startingPrice}
              </p>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
              {filteredProducts.map((product) => {
                const categoryStartingPrice = priceByCategory[product.category] || 'Ask for price';
                const waMessage = `Hello Pyare Handicraft, I would like to enquire about "${product.name}" (Category: ${product.category}).`;

                return (
                  <article
                    key={product.id}
                    className="group bg-[#FAF7F0] border border-[#111111]/12 rounded-lg overflow-hidden flex flex-col hover:border-[#D4AF37] transition-all duration-200"
                  >
                    <ImageWithFallback
                      src={product.image}
                      alt={product.alt || product.name}
                      width={product.width}
                      height={product.height}
                      aspectClass="aspect-square"
                      fit="contain"
                    />

                    <div className="p-5 flex flex-col flex-1 justify-between gap-4 border-t border-[#111111]/8">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#111111]/65">
                          <a
                            href={`${PAGE_PATHS.products}?category=${encodeURIComponent(product.category)}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectCategory(product.category);
                            }}
                            className="font-semibold text-[#B59024] hover:underline"
                          >
                            {product.category}
                          </a>
                          <span className="tabular-nums text-[#111111]/70">
                            Category {categoryStartingPrice}
                          </span>
                        </div>

                        <h3 className="font-serif-display text-2xl font-semibold text-[#111111] leading-snug">
                          {product.name}
                        </h3>

                        <p className="text-sm font-semibold text-[#111111]">
                          Enquire for price
                        </p>

                        <p className="text-sm leading-relaxed text-[#111111]/75">
                          {product.description}
                        </p>

                        <dl className="pt-2 space-y-1.5 text-xs border-t border-[#111111]/8">
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#111111]/60 shrink-0">Size</dt>
                            <dd className="text-[#111111] font-medium text-right">{product.size}</dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#111111]/60 shrink-0">Material</dt>
                            <dd className="text-[#111111] font-medium text-right">{product.material}</dd>
                          </div>
                        </dl>
                      </div>

                      <a
                        href={buildWhatsAppUrl(waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-md bg-[#111111] text-[#FAF7F0] text-sm font-medium hover:bg-[#D4AF37] hover:text-[#111111] transition-colors duration-200"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 p-8 bg-[#F2ECE0] border border-[#D4AF37]/40 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <h3 className="font-serif-display text-2xl font-semibold text-[#111111]">
                  {selectedCategory}
                </h3>
                <p className="text-sm text-[#111111]/75">
                  {activeCategoryMeta?.shortNote || 'Available at our Kundli showroom.'} · Enquire on WhatsApp for available models and sizes.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  `Hello Pyare Handicraft, I would like to enquire about ${selectedCategory}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#111111] text-[#FAF7F0] text-sm font-medium hover:bg-[#D4AF37] hover:text-[#111111] transition-colors shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          )}

          {/* Cross-links for internal SEO navigation */}
          <div className="mt-12 p-6 bg-[#F2ECE0] border border-[#111111]/10 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#111111]/80">
              Looking for bulk quantities or wholesale bedsheets in Delhi, or want to see inside our Kundli showroom?
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold shrink-0">
              <a
                href={PAGE_PATHS.wholesale}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('wholesale');
                  }
                }}
                className="inline-flex items-center gap-1.5 text-[#B59024] hover:underline"
              >
                <span>Wholesale Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={PAGE_PATHS.branches}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('branches');
                  }
                }}
                className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#B59024] hover:underline"
              >
                <span>Our Branches</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <GoldWaveDivider topColor="#FAF7F0" bottomColor="#111111" flip />
    </div>
  );
}
