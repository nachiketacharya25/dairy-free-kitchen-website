// The DFK menu: the single source for every page, card, JSON-LD and the cart.
// Sources: the printed DFK menu card (names, prices, descriptions) and the
// restaurant's Instagram captions (images, options, dietary statements).
// Rule: anything the restaurant has not stated stays null. Never fill it in.

import { photos, type Photo } from './images';

export const categories = [
  { id: 'pasta', name: 'Vegan Artisan Pasta' },
  { id: 'wraps', name: 'Vegan Wraps & Rolls' },
  { id: 'appetisers', name: 'Vegan Appetisers' },
  { id: 'desserts', name: 'Vegan Desserts' },
  { id: 'beverages', name: 'Signature Beverages' },
  { id: 'refreshers', name: 'Refreshers' },
  { id: 'vegan-milk', name: 'Vegan Milk' },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

export const dietaryLabels = {
  vegan: 'Vegan',
  'dairy-free': 'Dairy-free',
  'lactose-free': 'Lactose-free',
  'nut-free': 'Nut-free',
  'gluten-free-option': 'Gluten-free option',
  'refined-sugar-free-option': 'Refined-sugar-free option',
} as const;

export type DietaryTag = keyof typeof dietaryLabels;

export type MenuItem = {
  id: string; // also the URL slug: /menu/[id]
  name: string;
  category: CategoryId;
  description: string | null;
  price: number | null; // INR. null = not published, ask the restaurant
  image: Photo | null;
  ingredients: string[] | null; // only ingredients the restaurant has named
  allergens: string[] | null; // only allergens the restaurant has stated
  crossContact: string | null;
  dietaryTags: DietaryTag[];
  available: boolean;
  featured: boolean;
  preorder: boolean;
  seasonal: boolean;
  variants: string[] | null; // pick one, same price
  sizes: string[] | null; // pre-order sizes; prices on request
  customizations: string[] | null;
};

const base = {
  description: null,
  image: null,
  ingredients: null,
  allergens: null,
  crossContact: null,
  dietaryTags: ['vegan', 'dairy-free'] as DietaryTag[],
  available: true,
  featured: false,
  preorder: false,
  seasonal: false,
  variants: null,
  sizes: null,
  customizations: null,
} satisfies Partial<MenuItem>;

const item = (i: Pick<MenuItem, 'id' | 'name' | 'category' | 'price'> & Partial<MenuItem>): MenuItem => ({ ...base, ...i });

const WRAP_NOTE = ['Customisable to your preferences'];
const BAKE_OPTIONS = ['Refined-sugar-free', 'Gluten-free', 'Nut-free'];

export const menu: MenuItem[] = [
  // Pasta
  item({
    id: 'classic-arrabbiata',
    name: 'Classic Arrabbiata',
    category: 'pasta',
    price: 339,
    description: 'Slow-simmered in a rich tomato sauce with garlic, herbs and just the right amount of heat.',
    image: photos.arrabbiata,
    ingredients: ['Tomato sauce', 'Garlic', 'Herbs'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free', 'nut-free', 'gluten-free-option'],
    variants: ['Penne', 'Spaghetti', 'Gluten-free rice noodles'],
  }),
  item({
    id: 'chilli-oil-garlic',
    name: 'Chilli Oil & Garlic',
    category: 'pasta',
    price: 329,
    description: 'Tossed in house-made chilli oil, roasted garlic and bold umami flavours, finished with roasted sesame, caramelised onion and fresh coriander.',
    image: photos.chilliOilGarlic,
    ingredients: ['House-made chilli oil', 'Roasted garlic', 'Roasted sesame seeds', 'Caramelised onion', 'Fresh coriander'],
    featured: true,
  }),
  item({ id: 'aglio-olio', name: 'Aglio Olio', category: 'pasta', price: 359 }),
  item({
    id: 'creamy-alfredo',
    name: 'Creamy Alfredo',
    category: 'pasta',
    price: 409,
    description: 'An almond-milk alfredo sauce, finished with herbs, olives and cracked pepper.',
    image: photos.alfredo,
    ingredients: ['Almond milk', 'Herbs', 'Olives', 'Cracked pepper'],
    allergens: ['Tree nuts (almond)'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free', 'gluten-free-option'],
    featured: true,
  }),

  // Wraps & rolls
  item({
    id: 'crispy-chili-tofu-wrap',
    name: 'Crispy Chili Tofu Wrap',
    category: 'wraps',
    price: 289,
    description: 'Crispy fried tofu tossed in a spicy, tangy and creamy house sauce, wrapped in a warm tortilla with fresh veggies.',
    image: photos.chiliTofuWrap,
    ingredients: ['Tofu', 'House sauce', 'Fresh vegetables', 'Tortilla'],
    dietaryTags: ['vegan', 'dairy-free', 'nut-free'],
    customizations: WRAP_NOTE,
    featured: true,
  }),
  item({
    id: 'tofu-kathi-roll',
    name: 'Tofu Kathi Roll',
    category: 'wraps',
    price: 269,
    description: 'Smoky spiced tofu, crunchy onions, fresh vegetables and house sauces, wrapped in a warm toasted tortilla.',
    image: photos.kathiRoll,
    ingredients: ['Tofu', 'Onion', 'Fresh vegetables', 'House sauces', 'Tortilla'],
    dietaryTags: ['vegan', 'dairy-free', 'nut-free'],
    customizations: WRAP_NOTE,
    featured: true,
  }),
  item({
    id: 'creamy-herb-tofu-wrap',
    name: 'Creamy Herb Tofu Wrap',
    category: 'wraps',
    price: 269,
    description: 'Soft seasoned tofu, crisp veggies and our creamy pepper and herb dressing, wrapped in a warm tortilla.',
    image: photos.herbTofuWrap,
    ingredients: ['Tofu', 'Vegetables', 'Pepper and herb dressing', 'Tortilla'],
    dietaryTags: ['vegan', 'dairy-free', 'nut-free'],
    customizations: WRAP_NOTE,
  }),

  // Appetisers
  item({
    id: 'crisp-tofu-fritters',
    name: 'Crisp Tofu Fritters',
    category: 'appetisers',
    price: 269,
    description: 'Golden, delicately spiced tofu, crisp outside and soft inside. Served with our creamy signature dip.',
    image: photos.tofuFritters,
    ingredients: ['Tofu', 'Signature dip'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
  }),
  item({
    id: 'signature-fried-potato-wedges',
    name: 'Signature Fried Potato Wedges',
    category: 'appetisers',
    price: 249,
    description: 'Hand-cut potatoes, fried golden with a fluffy centre and finished with seasoning. Served with our vegan house dip.',
    image: photos.potatoWedges,
    ingredients: ['Potato', 'Seasoning', 'Vegan house dip'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
    featured: true,
  }),
  item({
    id: 'artisan-garlic-bread',
    name: 'Artisan Garlic Bread',
    category: 'appetisers',
    price: 219,
    description: 'Freshly toasted garlic bread with aromatic garlic and herbs.',
    ingredients: ['Bread', 'Garlic', 'Herbs'],
    variants: ['Garlic Bread', 'Chili Garlic Bread'],
  }),
  item({
    id: 'tofu-tikka',
    name: 'Tofu Tikka',
    category: 'appetisers',
    price: 349,
    description: 'Char-grilled marinated tofu, spicy, smoky and succulent. With fresh veggies, mint chutney and lemon.',
    image: photos.tofuTikka,
    ingredients: ['Tofu', 'Indian spices', 'Vegetables', 'Mint chutney', 'Lemon'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
    featured: true,
  }),

  // Desserts
  item({
    id: 'blueberry-cheesecake-jar',
    name: 'Blueberry Cheesecake Jar',
    category: 'desserts',
    price: 229,
    description: 'Silky dairy-free cheesecake in a jar, finished with blueberry topping. Made in small batches.',
    image: photos.blueberryJar,
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
  }),
  item({
    id: 'biscoff-cheesecake-jar',
    name: 'Biscoff Cheesecake Jar',
    category: 'desserts',
    price: 299,
    description: 'Silky dairy-free cheesecake in a jar with a Lotus Biscoff layer. Made in small batches.',
    image: photos.biscoffJar,
    ingredients: ['Lotus Biscoff'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
    featured: true,
  }),
  item({
    id: 'fudgy-brownie',
    name: 'Fudgy Brownie',
    category: 'desserts',
    price: 249,
    description: 'Rich dark chocolate brownie, intensely chocolatey and gooey. Baked in small batches.',
    image: photos.fudgyBrownie,
    ingredients: ['Dark chocolate'],
  }),
  item({ id: 'biscoff-brownie', name: 'Biscoff Brownie', category: 'desserts', price: 259, ingredients: ['Lotus Biscoff'] }),
  item({
    id: 'biscoff-tiramisu',
    name: 'Biscoff Tiramisu',
    category: 'desserts',
    price: 249,
    description: 'Layered with Biscoff, espresso-soaked sponge and creamy vegan mascarpone.',
    image: photos.tiramisu,
    ingredients: ['Lotus Biscoff', 'Espresso', 'Vegan mascarpone'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
    featured: true,
  }),
  item({
    id: 'mango-cheesecake-jar',
    name: 'Mango Cheesecake Jar',
    category: 'desserts',
    price: null,
    description: 'Our cheesecake jar in its seasonal mango flavour.',
    image: photos.mangoJar,
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
    seasonal: true,
  }),
  item({
    id: 'almond-fudgy-brownie',
    name: 'Almond Fudgy Brownie',
    category: 'desserts',
    price: null,
    description: 'Rich, soft vegan brownie topped with toasted almonds. Made fresh to order.',
    image: photos.almondBrownie,
    ingredients: ['Toasted almonds'],
    allergens: ['Tree nuts (almond)'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free', 'gluten-free-option', 'refined-sugar-free-option'],
    preorder: true,
    sizes: ['250 g', '500 g', '1 kg'],
    customizations: [...BAKE_OPTIONS, 'Choice of plant milk'],
  }),
  item({
    id: 'ny-baked-cheesecake',
    name: 'New York Baked Blueberry Cheesecake',
    category: 'desserts',
    price: null,
    description: 'New York-style baked cheesecake, smooth and creamy, finished with a glossy blueberry topping.',
    image: photos.nyCheesecake,
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
    preorder: true,
    sizes: ['Bento', '½ kg', '1 kg'],
  }),
  item({
    id: 'vegan-pineapple-cake',
    name: 'Vegan Pineapple Cake',
    category: 'desserts',
    price: null,
    description: 'Soft vanilla sponge layered with light dairy-free cream and sweet pineapple. Made to order.',
    image: photos.pineappleCake,
    ingredients: ['Vanilla sponge', 'Dairy-free cream', 'Pineapple'],
    preorder: true,
    sizes: ['500 g', '1 kg'],
  }),
  item({
    id: 'choco-chip-cookies',
    name: 'Choco Chip Cookies',
    category: 'desserts',
    price: null,
    description: 'Golden edges, melty chocolate and a soft centre. Baked in small batches.',
    image: photos.cookies,
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free', 'gluten-free-option', 'refined-sugar-free-option'],
    preorder: true,
    customizations: BAKE_OPTIONS,
  }),
  item({
    id: 'banana-chocochip-loaf',
    name: 'Banana Chocochip Loaf',
    category: 'desserts',
    price: null,
    description: 'Soft, moist banana loaf with chocolate chips in every bite. Baked in small batches.',
    image: photos.bananaLoaf,
    ingredients: ['Banana', 'Chocolate chips'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
    preorder: true,
    customizations: ['Refined-sugar-free'],
  }),

  // Signature beverages
  item({
    id: 'coconut-milk-frappe',
    name: 'Coconut Milk Frappe',
    category: 'beverages',
    price: 249,
    ingredients: ['Coconut milk'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
    customizations: ['Brown sugar', 'Stevia'],
  }),
  item({
    id: 'almond-milk-frappe',
    name: 'Almond Milk Frappe',
    category: 'beverages',
    price: 269,
    image: photos.frappe,
    ingredients: ['Almond milk'],
    allergens: ['Tree nuts (almond)'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
    customizations: ['Brown sugar', 'Stevia'],
  }),
  item({ id: 'iced-americano', name: 'Iced Americano', category: 'beverages', price: 209 }),
  item({
    id: 'iced-tea',
    name: 'Iced Tea Selection',
    category: 'beverages',
    price: 199,
    variants: ['Lemon', 'Strawberry', 'Passionfruit'],
  }),
  item({
    id: 'mango-milkshake',
    name: 'Mango Milkshake',
    category: 'beverages',
    price: null,
    description: 'Real mangoes blended with almond milk. Seasonal.',
    image: photos.mangoShake,
    ingredients: ['Mango', 'Almond milk'],
    allergens: ['Tree nuts (almond)'],
    dietaryTags: ['vegan', 'dairy-free', 'lactose-free'],
    seasonal: true,
    customizations: ['Refined-sugar-free', 'Sugar-free', 'Soy milk', 'Coconut milk'],
  }),

  // Refreshers
  item({ id: 'berry-cooler', name: 'Berry Cooler', category: 'refreshers', price: 179 }),
  item({ id: 'pineapple-passionfruit-cooler', name: 'Pineapple Passionfruit Cooler', category: 'refreshers', price: 179 }),
  item({ id: 'lemon-mint-cooler', name: 'Lemon Mint Cooler', category: 'refreshers', price: 149 }),
];

export const getItem = (id: string) => menu.find((m) => m.id === id);
export const featured = menu.filter((m) => m.featured);
export const activeCategories = categories.filter((c) => menu.some((m) => m.category === c.id));
export const categoryName = (id: CategoryId) => categories.find((c) => c.id === id)!.name;

export const formatPrice = (price: number | null) => (price === null ? 'Price on request' : `₹${price}`);
