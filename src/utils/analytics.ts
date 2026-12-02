/**
 * Google Tag Manager / Google Analytics (GTM-5H4TQGXJ) utility
 */

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

export const GTM_CONTAINER_ID = 'GTM-5H4TQGXJ';

/**
 * Dispatches an SPA page view via dataLayer / gtag for GTM
 */
export function trackPageView(url: string, title?: string) {
  if (typeof window === 'undefined') return;
  const pageTitle = title || document.title;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'page_view',
    page_path: url,
    page_title: pageTitle,
  });
}

/**
 * Dispatches a custom conversion or interaction event
 */
export function trackEvent(action: string, category: string, label?: string, value?: number) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: action,
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}

/**
 * Tracks WhatsApp lead engagement
 */
export function trackWhatsAppConversion(source: string, service?: string) {
  trackEvent('whatsapp_click', 'lead_generation', `${source}${service ? ` - ${service}` : ''}`);
}
