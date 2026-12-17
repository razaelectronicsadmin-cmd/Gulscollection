'use client';

type PixelParams = Record<string, unknown>;

declare global {
  interface Window {
    fbq?: (
      action: 'track' | 'trackCustom' | 'init',
      eventName: string,
      params?: PixelParams
    ) => void;
  }
}

export function trackMetaEvent(eventName: string, params?: PixelParams) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }
  window.fbq('track', eventName, params);
}

export function trackViewContent(item: {
  id: string | number;
  name: string;
  price: number;
  category?: string;
  currency?: string;
}) {
  trackMetaEvent('ViewContent', {
    content_type: 'product',
    content_ids: [String(item.id)],
    content_name: item.name,
    content_category: item.category,
    value: item.price,
    currency: item.currency || 'PKR',
  });
}

export function trackAddToCart(item: {
  id: string | number;
  name: string;
  price: number;
  quantity?: number;
  currency?: string;
}) {
  const qty = item.quantity ?? 1;
  trackMetaEvent('AddToCart', {
    content_type: 'product',
    content_ids: [String(item.id)],
    content_name: item.name,
    value: item.price * qty,
    currency: item.currency || 'PKR',
    contents: [
      {
        id: String(item.id),
        quantity: qty,
        item_price: item.price,
      },
    ],
  });
}

export function trackInitiateCheckout(payload: {
  value: number;
  numItems: number;
  contentIds: Array<string | number>;
  currency?: string;
}) {
  trackMetaEvent('InitiateCheckout', {
    content_type: 'product',
    content_ids: payload.contentIds.map(String),
    value: payload.value,
    num_items: payload.numItems,
    currency: payload.currency || 'PKR',
  });
}

export function trackPurchase(payload: {
  value: number;
  numItems: number;
  contentIds: Array<string | number>;
  orderId?: string | number;
  currency?: string;
}) {
  trackMetaEvent('Purchase', {
    content_type: 'product',
    content_ids: payload.contentIds.map(String),
    value: payload.value,
    num_items: payload.numItems,
    currency: payload.currency || 'PKR',
    ...(payload.orderId !== undefined ? { order_id: String(payload.orderId) } : {}),
  });
}