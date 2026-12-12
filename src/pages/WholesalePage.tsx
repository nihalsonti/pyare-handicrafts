import { MapPin, MessageCircle, Package, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { GoldWaveDivider } from '../components/GoldWaveDivider';
import { BRANCHES } from '../data/siteInfo';
import { triggerWhatsAppMessage } from '../utils/openWhatsApp';

const WHOLESALE_CATEGORIES = [
  'Bed Sheets',
  'Blankets',
  'Towel Sets',
  'Mattresses & Folding Mattresses',
  'Pillows',
  'Curtains',
  'Foot Mats & Carpets',
  'Table Linen',
  'Cushion Covers',
];

export function WholesalePage() {
  const delhiBranch = BRANCHES.find((b) => b.id === 'delhi')!;

  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>(['Bed Sheets', 'Blankets', 'Towel Sets']);
  const [quantityNote, setQuantityNote] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  const toggleItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hello Balaji Handlooms / Pyare Handicraft (Wholesale Enquiry):',
      `Name: ${name.trim()}`,
      businessName.trim() ? `Shop / Business: ${businessName.trim()}` : null,
      city.trim() ? `City: ${city.trim()}` : null,
      `Phone: ${phone.trim()}`,
      selectedItems.length > 0 ? `Categories: ${selectedItems.join(', ')}` : null,
      quantityNote.trim() ? `Requirement / Quantity: ${quantityNote.trim()}` : null,
    ].filter(Boolean);

    const url = triggerWhatsAppMessage(lines.join('\n'));
    setSubmittedWaUrl(url);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#111111] text-[#FAF7F0] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
              Wholesale Bedsheets Delhi · Chandni Chowk
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#FAF7F0] text-balance">
              Balaji Handlooms
            </h1>
            <p className="text-base text-[#D4AF37] font-medium">
              {delhiBranch.proprietor} · {delhiBranch.subtitle}
            </p>
            <p className="text-sm sm:text-base text-[#FAF7F0]/80 leading-relaxed max-w-2xl">
              Direct wholesale sourcing from Krishna Bazar, Cloth Market, Delhi-110006 for retail shops, hotels, PGs, institutions, and festive bulk gifting.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#1A1A1A] border border-[#D4AF37]/30 rounded-lg p-6 space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#D4AF37]">
              Wholesale Desk · Delhi-110006
            </p>
            <p className="text-sm text-[#FAF7F0]/85 flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{delhiBranch.address}</span>
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-[#FAF7F0] tabular-nums">
              {delhiBranch.phones.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors py-1"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{num}</span>
                </a>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`tel:${delhiBranch.telPrimary}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md bg-[#D4AF37] text-[#111111] text-sm font-semibold hover:bg-[#E2C25B] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Wholesale Desk</span>
              </a>
              <a
                href={delhiBranch.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-md border border-[#D4AF37]/50 text-[#FAF7F0] text-sm font-medium hover:border-[#D4AF37] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <GoldWaveDivider topColor="#111111" bottomColor="#FAF7F0" />

      {/* Wholesale Focus + Bulk Enquiry Form */}
      <section className="bg-[#FAF7F0] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Bulk Supply Lines */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B59024]">
                Bulk Supply Capabilities
              </p>
              <h2 className="font-serif-display text-3xl font-semibold text-[#111111] text-balance">
                Wholesale Dealers in Bed Sheets, Blankets &amp; Towel Sets
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: 'Retail Store Stocking',
                  detail: 'Assorted cotton bedsheets, winter mink blankets, curtains, and foot mats in wholesale bundles and bales.',
                },
                {
                  title: 'Hotels, Hostels & PGs',
                  detail: 'Bulk mattresses, folding mattresses, sleeping pillows, plain cotton bedsheets, and bath towels.',
                },
                {
                  title: 'Festive & Wedding Gifting',
                  detail: 'Box-packed towel sets, double-bed blanket packs, and bedsheet gift sets at Chandni Chowk wholesale rates.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-5 bg-[#F2ECE0] border border-[#111111]/10 rounded-lg space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#B59024]" aria-hidden="true" />
                    <h3 className="font-serif-display text-xl font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#111111]/75 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Wholesale Enquiry Form (WhatsApp submit) */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF7F0] border border-[#111111]/15 rounded-lg p-6 sm:p-8">
              <div className="space-y-1.5 pb-6 border-b border-[#111111]/10">
                <h2 className="font-serif-display text-3xl font-semibold text-[#111111]">
                  Wholesale Enquiry Form
                </h2>
                <p className="text-sm text-[#111111]/70">
                  Nothing is stored online — submitting opens WhatsApp directly with your bulk requirement pre-filled.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="pt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ws-name" className="block text-sm font-medium text-[#111111] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="ws-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-md bg-white border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ws-phone" className="block text-sm font-medium text-[#111111] mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="ws-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-md bg-white border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ws-business" className="block text-sm font-medium text-[#111111] mb-1.5">
                      Shop / Business / Organization
                    </label>
                    <input
                      id="ws-business"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-md bg-white border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ws-city" className="block text-sm font-medium text-[#111111] mb-1.5">
                      City / Delivery Location
                    </label>
                    <input
                      id="ws-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Delhi, Sonipat, Panipat"
                      className="w-full px-3.5 py-2.5 min-h-[44px] rounded-md bg-white border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#111111] mb-2">
                    Items of Interest
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {WHOLESALE_CATEGORIES.map((cat) => {
                      const active = selectedItems.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => toggleItem(cat)}
                          className={`px-3.5 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#111111] text-[#D4AF37] border border-[#111111]'
                              : 'bg-[#F2ECE0] text-[#111111]/80 border border-[#111111]/15 hover:border-[#D4AF37]'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="ws-qty" className="block text-sm font-medium text-[#111111] mb-1.5">
                    Approximate Quantity &amp; Notes *
                  </label>
                  <textarea
                    id="ws-qty"
                    rows={3}
                    required
                    value={quantityNote}
                    onChange={(e) => setQuantityNote(e.target.value)}
                    placeholder="Share approximate quantity, price range you target, or preferred sizes..."
                    className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-md bg-[#111111] text-[#FAF7F0] text-sm font-semibold hover:bg-[#D4AF37] hover:text-[#111111] transition-colors duration-200 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Wholesale Enquiry on WhatsApp</span>
                </button>

                {submittedWaUrl && (
                  <div className="p-4 rounded-md bg-[#F2ECE0] border border-[#D4AF37] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-sm text-[#111111]">
                      Your wholesale enquiry message is ready for WhatsApp.
                    </p>
                    <a
                      href={submittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] rounded-md bg-[#111111] text-[#D4AF37] text-xs font-semibold whitespace-nowrap shrink-0"
                    >
                      Open WhatsApp Now
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <GoldWaveDivider topColor="#FAF7F0" bottomColor="#111111" flip />
    </div>
  );
}
