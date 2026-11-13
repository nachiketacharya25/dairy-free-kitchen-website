import { describe, expect, it } from 'vitest';
import { categories, featured, menu } from '@/content/menu';
import { orderMessage, whatsappUrl } from '@/lib/whatsapp';
import { validateContact } from '@/lib/contact';

// Prices exactly as printed on the DFK menu card. If the card changes, change both.
const PRINTED: Record<string, number> = {
  'crisp-tofu-fritters': 269,
  'signature-fried-potato-wedges': 249,
  'artisan-garlic-bread': 219,
  'tofu-tikka': 349,
  'crispy-chili-tofu-wrap': 289,
  'tofu-kathi-roll': 269,
  'creamy-herb-tofu-wrap': 269,
  'classic-arrabbiata': 339,
  'chilli-oil-garlic': 329,
  'aglio-olio': 359,
  'creamy-alfredo': 409,
  'coconut-milk-frappe': 249,
  'almond-milk-frappe': 269,
  'iced-americano': 209,
  'iced-tea': 199,
  'blueberry-cheesecake-jar': 229,
  'biscoff-cheesecake-jar': 299,
  'fudgy-brownie': 249,
  'biscoff-brownie': 259,
  'biscoff-tiramisu': 249,
  'berry-cooler': 179,
  'pineapple-passionfruit-cooler': 179,
  'lemon-mint-cooler': 149,
};

describe('menu data', () => {
  it('has unique ids that are URL-safe', () => {
    const ids = menu.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  });

  it('matches every printed price, and only unpublished items have no price', () => {
    for (const [id, price] of Object.entries(PRINTED)) expect(menu.find((m) => m.id === id)?.price, id).toBe(price);
    for (const m of menu.filter((x) => !(x.id in PRINTED))) {
      expect(m.price, m.id).toBeNull();
      expect(m.preorder || m.seasonal, `${m.id} should be pre-order or seasonal`).toBe(true);
    }
  });

  it('uses known categories and features only dishes with photos', () => {
    const cats = new Set(categories.map((c) => c.id));
    for (const m of menu) expect(cats.has(m.category), m.id).toBe(true);
    expect(featured.length).toBeGreaterThanOrEqual(6);
    for (const m of featured) expect(m.image, m.id).not.toBeNull();
  });

  it('keeps every almond-based dish flagged with the tree-nut allergen and never nut-free', () => {
    for (const m of menu.filter((x) => x.ingredients?.some((i) => /almond/i.test(i)))) {
      expect(m.allergens?.join(' '), m.id).toMatch(/almond/i);
      expect(m.dietaryTags, m.id).not.toContain('nut-free');
    }
  });
});

describe('whatsapp', () => {
  it('builds a greeting with no cart', () => {
    expect(orderMessage([])).toBe("Hi The Dairy-Free Kitchen, I'd like to place an order.");
  });

  it('lists lines, variants and the subtotal', () => {
    const msg = orderMessage([
      { id: 'creamy-alfredo', name: 'Creamy Alfredo', price: 409, qty: 2 },
      { id: 'iced-tea', name: 'Iced Tea Selection', price: 199, qty: 1, variant: 'Lemon' },
    ]);
    expect(msg).toContain('• 2 × Creamy Alfredo — ₹818');
    expect(msg).toContain('• 1 × Iced Tea Selection (Lemon) — ₹199');
    expect(msg).toContain('Subtotal: ₹1017');
  });

  it('encodes the message into a wa.me link for the right number', () => {
    const url = whatsappUrl('Hi & bye');
    expect(url).toBe('https://wa.me/918320912381?text=Hi%20%26%20bye');
  });
});

describe('contact validation', () => {
  const ok = { name: 'Asha', contact: 'asha@example.com', message: 'Do you deliver to Alkapuri?' };

  it('accepts an email or an Indian phone number', () => {
    expect(validateContact(ok).ok).toBe(true);
    expect(validateContact({ ...ok, contact: '+91 98765 43210' }).ok).toBe(true);
    expect(validateContact({ ...ok, contact: '9876543210' }).ok).toBe(true);
  });

  it('rejects missing or malformed fields with a message per field', () => {
    const r = validateContact({ name: 'A', contact: '12345', message: 'hi' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['contact', 'message', 'name']);
  });

  it('trims input and ignores non-string values', () => {
    const r = validateContact({ name: '  Ravi  ', contact: ' ravi@example.in ', message: { evil: true } as unknown as string });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.message).toBeDefined();
    const r2 = validateContact({ ...ok, name: '  Ravi  ' });
    expect(r2.ok && r2.data.name).toBe('Ravi');
  });
});
