import { buildWhatsAppUrl } from '../data/siteInfo';

/**
 * Triggers a new tab navigation to WhatsApp with a pre-filled message
 * using an anchor click (no window.open), and returns the generated URL.
 */
export function triggerWhatsAppMessage(message: string): string {
  const url = buildWhatsAppUrl(message);
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return url;
}
