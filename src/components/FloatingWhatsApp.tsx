import { MessageCircle } from 'lucide-react';
import { WHATSAPP_BASE_URL } from '../data/siteInfo';

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_BASE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Pyare Handicraft"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-2.5 px-4 py-3 min-h-[48px] rounded-full bg-[#111111] text-[#FAF7F0] border border-[#D4AF37] shadow-lg hover:bg-[#1E1E1E] active:scale-[0.98] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
    >
      <span className="w-7 h-7 rounded-full bg-[#D4AF37] text-[#111111] flex items-center justify-center shrink-0">
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
      </span>
      <span className="text-sm font-semibold whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
