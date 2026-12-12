import { ChevronLeft, ChevronRight, Mail, MapPin, MessageCircle, Navigation, Phone, X, ZoomIn } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GoldWaveDivider } from '../components/GoldWaveDivider';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BRANCHES, buildWhatsAppUrl, SHOP_GALLERY, STORE_EMAIL } from '../data/siteInfo';

export function BranchesPage() {
  const kundliBranch = BRANCHES.find((b) => b.id === 'kundli')!;
  const delhiBranch = BRANCHES.find((b) => b.id === 'delhi')!;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % SHOP_GALLERY.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + SHOP_GALLERY.length) % SHOP_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? SHOP_GALLERY[lightboxIndex] : null;

  return (
    <div>
      {/* Header */}
      <section className="bg-[#111111] text-[#FAF7F0] py-10 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
            Visit Us in Person
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#FAF7F0] text-balance">
            Our Branches
          </h1>
          <p className="text-sm sm:text-base text-[#FAF7F0]/75 max-w-2xl leading-relaxed">
            Visit Pyare Handicraft at Rodeo Drive Mall, TDI City, Kundli, Sonipat or Balaji Handlooms at Krishna Bazar, Cloth Market, Delhi-110006.
          </p>
        </div>
      </section>

      <GoldWaveDivider topColor="#111111" bottomColor="#FAF7F0" />

      {/* Both Branches with Embedded Maps & Directions */}
      <section className="bg-[#FAF7F0] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          {/* Main Branch: Pyare Handicraft (Kundli) */}
          <div className="bg-[#FAF7F0] border border-[#111111]/15 rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 bg-[#F2ECE0]">
                <ImageWithFallback
                  src="/images/shopfront-wide.webp"
                  alt="Pyare Handicraft main showroom storefront at Shop No. 18, Rodeo Drive Mall, TDI City, Sector-61, Kundli, Sonipat"
                  width={1000}
                  height={1000}
                  aspectClass="aspect-square"
                  fit="contain"
                  priority
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B59024]">
                    {kundliBranch.roleLabel}
                  </p>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#111111]">
                    {kundliBranch.name}
                  </h2>
                  <p className="text-sm text-[#111111]/75 leading-relaxed">
                    {kundliBranch.subtitle}
                  </p>

                  <div className="pt-2 space-y-3 border-t border-[#111111]/10">
                    <div className="flex items-start gap-2.5 text-sm text-[#111111]">
                      <MapPin className="w-4 h-4 text-[#B59024] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{kundliBranch.address}</span>
                    </div>

                    <div className="flex items-start gap-2.5 text-sm text-[#111111]">
                      <Phone className="w-4 h-4 text-[#B59024] shrink-0 mt-1" aria-hidden="true" />
                      <div className="flex flex-wrap gap-x-3 gap-y-1.5 tabular-nums">
                        {kundliBranch.phones.map((num) => (
                          <a
                            key={num}
                            href={`tel:${num.replace(/[^0-9+]/g, '')}`}
                            className="font-medium hover:text-[#B59024] underline-offset-4 hover:underline py-0.5"
                          >
                            {num}
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 text-sm text-[#111111]">
                      <Mail className="w-4 h-4 text-[#B59024] shrink-0" aria-hidden="true" />
                      <a href={`mailto:${STORE_EMAIL}`} className="hover:text-[#B59024] hover:underline">
                        {STORE_EMAIL}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`tel:${kundliBranch.telPrimary}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#111111] text-[#FAF7F0] text-sm font-semibold hover:bg-[#D4AF37] hover:text-[#111111] transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                  <a
                    href={kundliBranch.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md border border-[#111111]/25 text-[#111111] text-sm font-semibold hover:border-[#D4AF37] hover:text-[#B59024] transition-colors"
                  >
                    <Navigation className="w-4 h-4 text-[#B59024]" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Pyare Handicraft Kundli, I would like directions or product availability for your Rodeo Drive Mall showroom.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-md text-sm font-semibold text-[#B59024] hover:underline"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Kundli Embedded Map */}
            <div className="border-t border-[#111111]/10 h-[260px] sm:h-[300px] bg-[#E9E2D4]">
              <iframe
                title={`Map of ${kundliBranch.name} Kundli`}
                src={kundliBranch.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>

          {/* Second Branch: Balaji Handlooms (Delhi) */}
          <div className="bg-[#F2ECE0] border border-[#111111]/15 rounded-lg overflow-hidden">
            <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B59024]">
                  {delhiBranch.roleLabel}
                </p>
                <div>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#111111]">
                    {delhiBranch.name}
                  </h2>
                  {delhiBranch.proprietor && (
                    <p className="text-sm font-medium text-[#111111]/75 mt-1">
                      {delhiBranch.proprietor}
                    </p>
                  )}
                </div>
                <p className="text-sm sm:text-base text-[#111111]/80 font-medium">
                  {delhiBranch.subtitle}
                </p>

                <div className="pt-2 space-y-3 border-t border-[#111111]/10">
                  <div className="flex items-start gap-2.5 text-sm text-[#111111]">
                    <MapPin className="w-4 h-4 text-[#B59024] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{delhiBranch.address}</span>
                  </div>

                  <div className="flex items-start gap-2.5 text-sm text-[#111111]">
                    <Phone className="w-4 h-4 text-[#B59024] shrink-0 mt-1" aria-hidden="true" />
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 tabular-nums">
                      {delhiBranch.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/[^0-9+]/g, '')}`}
                          className="font-medium hover:text-[#B59024] underline-offset-4 hover:underline py-0.5"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3">
                <a
                  href={`tel:${delhiBranch.telPrimary}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-md bg-[#111111] text-[#FAF7F0] text-sm font-semibold hover:bg-[#D4AF37] hover:text-[#111111] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call ({delhiBranch.phones[0]})</span>
                </a>
                <a
                  href={delhiBranch.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-md bg-[#FAF7F0] border border-[#111111]/25 text-[#111111] text-sm font-semibold hover:border-[#D4AF37] hover:text-[#B59024] transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#B59024]" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            {/* Delhi Embedded Map */}
            <div className="border-t border-[#111111]/10 h-[260px] sm:h-[300px] bg-[#E9E2D4]">
              <iframe
                title={`Map of ${delhiBranch.name} Delhi`}
                src={delhiBranch.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <GoldWaveDivider topColor="#FAF7F0" bottomColor="#F2ECE0" />

      {/* Inside Our Store Photo Gallery with Tap-to-Enlarge */}
      <section className="bg-[#F2ECE0] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2 pb-4 border-b border-[#111111]/10">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B59024]">
              Showroom Walk-Through
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#111111] text-balance">
              Inside Our Store
            </h2>
            <p className="text-sm text-[#111111]/75">
              Tap any photo to enlarge and explore the aisles, bedding shelves, blankets, mattresses, and curtains display at Pyare Handicraft, Kundli.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SHOP_GALLERY.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group text-left bg-[#FAF7F0] border border-[#111111]/12 rounded-lg overflow-hidden hover:border-[#D4AF37] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                aria-label={`Enlarge photo: ${photo.caption}`}
              >
                <div className="relative aspect-square w-full bg-[#F2ECE0] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#111111]/85 text-[#D4AF37] border border-[#D4AF37]/50 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <div className="px-4 py-3.5 border-t border-[#111111]/8">
                  <p className="font-serif-display text-xl font-semibold text-[#111111] group-hover:text-[#B59024] transition-colors">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <GoldWaveDivider topColor="#F2ECE0" bottomColor="#111111" flip />

      {/* Tap-to-Enlarge Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#111111]/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#111111] border border-[#D4AF37]/40 rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#FAF7F0]/10">
              <p className="font-serif-display text-xl font-semibold text-[#FAF7F0]">
                {activePhoto.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-11 h-11 rounded-md flex items-center justify-center text-[#FAF7F0] hover:text-[#D4AF37] cursor-pointer"
                aria-label="Close enlarged photo"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#1A1A1A] flex items-center justify-center max-h-[72vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                className="max-h-[70vh] w-auto h-auto object-contain mx-auto"
              />
            </div>

            <div className="px-4 py-3 border-t border-[#FAF7F0]/10 flex items-center justify-between gap-4">
              <p className="text-xs text-[#FAF7F0]/75 leading-relaxed">{activePhoto.alt}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + SHOP_GALLERY.length) % SHOP_GALLERY.length
                    )
                  }
                  className="w-11 h-11 rounded-md border border-[#D4AF37]/40 text-[#FAF7F0] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center cursor-pointer"
                  aria-label="Previous store photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % SHOP_GALLERY.length)
                  }
                  className="w-11 h-11 rounded-md border border-[#D4AF37]/40 text-[#FAF7F0] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center cursor-pointer"
                  aria-label="Next store photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
