import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { GoldWaveDivider } from '../components/GoldWaveDivider';
import { BRANCHES, STORE_EMAIL } from '../data/siteInfo';
import { triggerWhatsAppMessage } from '../utils/openWhatsApp';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [branchChoice, setBranchChoice] = useState('Pyare Handicraft (Kundli)');
  const [message, setMessage] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      'Hello Pyare Handicraft (Contact Form):',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Branch: ${branchChoice}`,
      `Message: ${message.trim()}`,
    ].join('\n');

    const url = triggerWhatsAppMessage(text);
    setSubmittedWaUrl(url);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#111111] text-[#FAF7F0] py-10 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
            Get In Touch
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#FAF7F0] text-balance">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[#FAF7F0]/75 max-w-2xl leading-relaxed">
            Reach Pyare Handicraft in Kundli, Sonipat or Balaji Handlooms in Cloth Market, Delhi-110006 by WhatsApp, phone, or email.
          </p>
        </div>
      </section>

      <GoldWaveDivider topColor="#111111" bottomColor="#FAF7F0" />

      {/* Form + Direct Contact Directory */}
      <section className="bg-[#FAF7F0] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Form */}
            <div className="lg:col-span-6 bg-[#FAF7F0] border border-[#111111]/15 rounded-lg p-6 sm:p-8">
              <div className="space-y-1.5 pb-6 border-b border-[#111111]/10">
                <h2 className="font-serif-display text-3xl font-semibold text-[#111111]">
                  Send an Enquiry
                </h2>
                <p className="text-sm text-[#111111]/70">
                  Your details are not stored on any server; submitting opens WhatsApp with your message ready to send.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="pt-6 space-y-4">
                <div>
                  <label htmlFor="c-name" className="block text-sm font-medium text-[#111111] mb-1.5">
                    Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-md bg-white border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label htmlFor="c-phone" className="block text-sm font-medium text-[#111111] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your mobile number"
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-md bg-white border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label htmlFor="c-branch" className="block text-sm font-medium text-[#111111] mb-1.5">
                    Preferred Branch
                  </label>
                  <select
                    id="c-branch"
                    value={branchChoice}
                    onChange={(e) => setBranchChoice(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-md bg-white border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Pyare Handicraft (Kundli)">Pyare Handicraft — Kundli (Retail Showroom)</option>
                    <option value="Balaji Handlooms (Delhi-110006)">Balaji Handlooms — Delhi-110006 (Wholesale)</option>
                    <option value="General Enquiry (Both Branches)">General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-sm font-medium text-[#111111] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what products or sizes you are looking for..."
                    className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-md bg-[#111111] text-[#FAF7F0] text-sm font-semibold hover:bg-[#D4AF37] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Submit via WhatsApp</span>
                </button>

                {submittedWaUrl && (
                  <div className="p-4 rounded-md bg-[#F2ECE0] border border-[#D4AF37] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-sm text-[#111111]">Message prepared for WhatsApp.</p>
                    <a
                      href={submittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 min-h-[44px] rounded-md bg-[#111111] text-[#D4AF37] text-xs font-semibold whitespace-nowrap shrink-0"
                    >
                      Open WhatsApp Now
                    </a>
                  </div>
                )}
              </form>
            </div>

            {/* Phone Numbers & Email */}
            <div className="lg:col-span-6 space-y-6">
              <div className="p-6 bg-[#F2ECE0] border border-[#111111]/12 rounded-lg space-y-3">
                <p className="text-xs font-semibold tracking-wide uppercase text-[#B59024]">
                  Email Address
                </p>
                <a
                  href={`mailto:${STORE_EMAIL}`}
                  className="inline-flex items-center gap-2.5 text-lg font-medium text-[#111111] hover:text-[#B59024] transition-colors break-all"
                >
                  <Mail className="w-5 h-5 text-[#B59024] shrink-0" aria-hidden="true" />
                  <span>{STORE_EMAIL}</span>
                </a>
              </div>

              {BRANCHES.map((branch) => (
                <div
                  key={branch.id}
                  className="p-6 bg-[#FAF7F0] border border-[#111111]/12 rounded-lg space-y-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif-display text-2xl font-semibold text-[#111111]">
                      {branch.name}
                    </h3>
                    <span className="text-xs font-medium text-[#B59024]">{branch.roleLabel}</span>
                  </div>
                  {branch.proprietor && (
                    <p className="text-xs font-medium text-[#111111]/70">{branch.proprietor}</p>
                  )}
                  <p className="text-sm text-[#111111]/75 flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#B59024] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{branch.address}</span>
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2.5 tabular-nums">
                    {branch.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/[^0-9+]/g, '')}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-md bg-[#F2ECE0] border border-[#111111]/12 text-xs sm:text-sm font-medium text-[#111111] hover:border-[#D4AF37] hover:text-[#B59024] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#B59024]" aria-hidden="true" />
                        <span>{num}</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Embedded Maps & Directions for Both Branches */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {BRANCHES.map((branch) => (
              <div
                key={branch.id}
                className="bg-[#FAF7F0] border border-[#111111]/15 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="p-5 bg-[#F2ECE0] border-b border-[#111111]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#111111]">
                      {branch.name}
                    </h2>
                    <p className="text-xs text-[#111111]/70 mt-0.5">{branch.address}</p>
                  </div>
                  <a
                    href={branch.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[44px] rounded-md bg-[#D4AF37] text-[#111111] text-xs font-semibold hover:bg-[#E2C25B] transition-colors shrink-0"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </div>

                <div className="w-full h-[280px] sm:h-[320px] bg-[#E9E2D4]">
                  <iframe
                    title={`Map of ${branch.name}`}
                    src={branch.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoldWaveDivider topColor="#FAF7F0" bottomColor="#111111" flip />
    </div>
  );
}
