import { hdImage } from './productImages.js';

/** BrewCraft Co. catalogue (Project 3). */

export const CATEGORIES = [
  { id: 'blends', label: 'Coffee Blends', slug: 'blends' },
  { id: 'equipment', label: 'Brewing Equipment', slug: 'equipment' },
  { id: 'subscriptions', label: 'Subscriptions', slug: 'subscriptions' },
];

export const products = [
  {
    id: 'morning-ritual-blend',
    slug: 'morning-ritual-blend',
    name: 'Morning Ritual Blend',
    category: 'blends',
    sku: 'CB-MR-250',
    price: 12.99,
    short: 'Bright, balanced morning cup — 250g.',
    description:
      'Flavour notes: citrus and milk chocolate. Whole beans, roasted in small batches. Brew guide: 18g to 300ml at 94°C for a sweet, clean cup.',
    weightKg: 0.25,
    stock: 50,
    related: ['dark-roast-reserve', 'single-origin-ethiopia'],
    image: hdImage('photo-1497935586351-b67a49e012bf', 'crop=entropy'),
    imageAlt: 'Morning light on freshly brewed pour-over coffee',
  },
  {
    id: 'colombia-caramel-coast',
    slug: 'colombia-caramel-coast',
    name: 'Colombia Caramel Coast',
    category: 'blends',
    sku: 'CB-CCC-250',
    price: 15.49,
    short: 'Sweet caramel body, gentle citrus lift — 250g.',
    description:
      'Flavour notes: caramel, orange peel, almond. Roasted for comfort and clarity — great for espresso and milk drinks.',
    weightKg: 0.25,
    stock: 50,
    related: ['morning-ritual-blend', 'dark-roast-reserve'],
    image: hdImage('photo-1481833761820-0509d3217039', 'crop=entropy'),
    imageAlt: 'Fresh roasted coffee beans in warm lighting',
  },
  {
    id: 'house-espresso-blend',
    slug: 'house-espresso-blend',
    name: 'House Espresso Blend',
    category: 'blends',
    sku: 'CB-HE-250',
    price: 13.49,
    short: 'Chocolate-forward espresso with a syrupy finish — 250g.',
    description:
      'Flavour notes: dark chocolate, toffee, dried fruit. Dial in for 1:2 espresso shots; equally great in moka pot.',
    weightKg: 0.25,
    stock: 50,
    related: ['dark-roast-reserve', 'electric-burr-grinder'],
    image: hdImage('photo-1504754524776-8f4f37790ca0', 'crop=entropy'),
    imageAlt: 'Espresso being poured into a small cup',
  },
  {
    id: 'seasonal-explorer-pack',
    slug: 'seasonal-explorer-pack',
    name: 'Seasonal Explorer Pack (3 × 100g)',
    category: 'blends',
    sku: 'CB-SEP-300',
    price: 18.99,
    short: 'Three rotating micro-lot samples — explore the menu.',
    description:
      'Includes 3 × 100g bags. Taste through light, medium, and espresso-friendly roasts. Notes and brew guide included (placeholder).',
    weightKg: 0.3,
    stock: 50,
    related: ['single-origin-ethiopia', 'pour-over-kit'],
    image: hdImage('photo-1525351484163-7529414344d8', 'crop=entropy'),
    imageAlt: 'Small coffee bags and beans arranged on a table',
  },
  {
    id: 'dark-roast-reserve',
    slug: 'dark-roast-reserve',
    name: 'Dark Roast Reserve',
    category: 'blends',
    sku: 'CB-DR-250',
    price: 14.99,
    short: 'Bold, smoky finish — 250g.',
    description:
      'Flavour notes: cocoa and toasted nut. Ideal for espresso or moka pot. Store airtight away from light.',
    weightKg: 0.25,
    stock: 50,
    related: ['morning-ritual-blend', 'decaf-velvet'],
    image: hdImage('photo-1442512595331-e89e73853f31', 'crop=entropy'),
    imageAlt: 'Close-up of dark roasted coffee beans',
  },
  {
    id: 'single-origin-ethiopia',
    slug: 'single-origin-ethiopia',
    name: 'Single Origin Ethiopia',
    category: 'blends',
    sku: 'CB-SOE-200',
    price: 16.99,
    short: 'Floral, tea-like — 200g.',
    description:
      'Flavour notes: jasmine and bergamot. Filter or pour-over recommended to highlight clarity.',
    weightKg: 0.2,
    stock: 50,
    related: ['morning-ritual-blend', 'pour-over-kit'],
    image: hdImage('photo-1509042239860-f550ce710b93', 'crop=entropy'),
    imageAlt: 'Pour-over coffee dripping into a glass carafe',
  },
  {
    id: 'decaf-velvet',
    slug: 'decaf-velvet',
    name: 'Decaf Velvet',
    category: 'blends',
    sku: 'CB-DV-250',
    price: 13.99,
    short: 'Smooth Swiss-water decaf — 250g.',
    description:
      'Flavour notes: caramel and hazelnut. Evening-friendly without compromise on body.',
    weightKg: 0.25,
    stock: 50,
    related: ['dark-roast-reserve', 'electric-burr-grinder'],
    image: hdImage('photo-1512568400610-62da28bc8a13', 'crop=entropy'),
    imageAlt: 'Creamy coffee with warm foam in a ceramic cup',
  },
  {
    id: 'brewcraft-french-press',
    slug: 'brewcraft-french-press',
    name: 'BrewCraft French Press',
    category: 'equipment',
    sku: 'EQ-FP-01',
    price: 24.99,
    short: 'Classic glass press, 8-cup.',
    description:
      'Heat-tempered glass with stainless plunger. Dishwasher-safe components (check label).',
    weightKg: 1.1,
    stock: 50,
    related: ['pour-over-kit', 'morning-ritual-blend'],
    image: hdImage('photo-1453614512568-c4024d13c247', 'crop=entropy'),
    imageAlt: 'French press coffee maker on a wooden counter',
  },
  {
    id: 'pour-over-kit',
    slug: 'pour-over-kit',
    name: 'Pour Over Kit (dripper + filters × 50)',
    category: 'equipment',
    sku: 'EQ-POK-01',
    price: 19.99,
    short: 'Everything for clean pour-over cups.',
    description:
      'Ceramic dripper and filter pack. Pair with our single origins for best results.',
    weightKg: 0.6,
    stock: 50,
    related: ['single-origin-ethiopia', 'electric-burr-grinder'],
    image: hdImage('photo-1495474472287-4d71bcdd2085', 'crop=entropy'),
    imageAlt: 'Hands brewing coffee with a gooseneck kettle',
  },
  {
    id: 'electric-burr-grinder',
    slug: 'electric-burr-grinder',
    name: 'Electric Burr Grinder',
    category: 'equipment',
    sku: 'EQ-BG-01',
    price: 69.99,
    short: 'Consistent grind from espresso to French press.',
    description:
      'Stainless burrs with timed dosing. Keep burrs clean per manual for longevity.',
    weightKg: 2.4,
    stock: 50,
    related: ['decaf-velvet', 'brewcraft-french-press'],
    image: hdImage('photo-1511920170033-f8396924c348', 'crop=entropy'),
    imageAlt: 'Electric burr coffee grinder beside whole beans',
  },
  {
    id: 'monthly-blend-box',
    slug: 'monthly-blend-box',
    name: 'Monthly Blend Box',
    category: 'subscriptions',
    sku: 'SUB-MBB',
    short: 'Subscribe: choose bags per month.',
    description:
      'Rotating seasonal blends each month. Pause or cancel anytime (placeholder policy).',
    weightKg: 0.25,
    stock: 50,
    variants: [
      { id: '1-bag', label: '1 bag / month', price: 11.99, sku: 'SUB-MBB-1' },
      { id: '2-bags', label: '2 bags / month', price: 21.99, sku: 'SUB-MBB-2' },
      { id: '3-bags', label: '3 bags / month', price: 30.99, sku: 'SUB-MBB-3' },
    ],
    related: ['morning-ritual-blend', 'dark-roast-reserve'],
    image: hdImage('photo-1521305916504-4a1121188589', 'crop=entropy'),
    imageAlt: 'Kraft coffee bags and scattered roasted beans',
  },
  {
    id: 'brewing-starter-pack',
    slug: 'brewing-starter-pack',
    name: 'Brewing Starter Pack',
    category: 'subscriptions',
    sku: 'BND-SP-01',
    price: 39.99,
    short: 'One blend + French Press + filters — starter bundle.',
    description:
      'Curated bundle: Morning Ritual Blend 250g, French Press, and filter pack. Swap blend via order notes.',
    weightKg: 1.5,
    stock: 50,
    related: ['brewcraft-french-press', 'morning-ritual-blend'],
    image: hdImage('photo-1507133750040-4a8f57021571', 'crop=entropy'),
    imageAlt: 'Flat lay of coffee gear, beans, and a warm mug',
  },
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function getRelatedProducts(product) {
  if (!product?.related?.length) return [];
  return product.related
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
}
