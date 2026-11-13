import { site } from '@/content/site';

export type CartLine = { id: string; name: string; price: number; qty: number; variant?: string };

const GREETING = `Hi ${site.name}, I'd like to place an order.`;

export function orderMessage(lines: CartLine[] = []): string {
  if (lines.length === 0) return GREETING;
  const rows = lines.map((l) => `• ${l.qty} × ${l.name}${l.variant ? ` (${l.variant})` : ''} — ₹${l.price * l.qty}`);
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  return [GREETING, '', ...rows, '', `Subtotal: ₹${subtotal}`, '', 'Please confirm availability and the final total.'].join('\n');
}

export function whatsappUrl(text: string = GREETING): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const enquiryMessage = (itemName: string) =>
  `Hi ${site.name}, I'd like to ask about ${itemName} — price and availability, please.`;
