import type { CategoryKey, Product } from '../types/product';

export const WHATSAPP_NUMBER = '2348166452095';

export const CATEGORY_META: Record<CategoryKey, { label: string; icon: string; description: string; image: string }> = {
  proteins: { label: 'Proteins', icon: 'fa-fish', description: 'Fresh seafood and meat options.', image: '/images/driedfish.jpg' },
  processed: { label: 'Processed', icon: 'fa-drumstick-bite', description: 'Ready-to-cook, clean picks.', image: '/images/Smokefish.jpg' },
  grains: { label: 'Grains', icon: 'fa-seedling', description: 'Everyday local staples.', image: '/images/Ofada.jpg' },
  swallow: { label: 'Swallow', icon: 'fa-pepper-hot', description: 'Smooth flour and extras.', image: '/images/Yellow_garri.jpg' },
  combos: { label: 'Combo Packs', icon: 'fa-layer-group', description: 'Smart bundles for value.', image: '/images/Combo.jpg' },
  snacks: { label: 'Snacks', icon: 'fa-layer-group', description: 'Delicious treats for any time.', image: '/images/Combo.jpg' },
};

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Oven Dried Goat Meat', category: 'proteins', price: 'NGN 3,500 - NGN 8,000', short: 'Well dried, no odor, premium quality.', storageTips: ['Store in a cool dry place.', 'Seal tightly after opening.', 'Keep away from moisture.'], bestSeller: true, image: '/images/goatmeat.jpg' },
  { id: 2, name: 'Snails', category: 'proteins', price: 'NGN 4,000 - NGN 6,000', short: 'Cleaned and properly dried.', storageTips: ['Keep in airtight container.', 'Avoid direct sunlight.', 'Rehydrate before cooking.'], image: '/images/Crayfish.jpg' },
  { id: 3, name: 'Catfish', category: 'proteins', price: 'NGN 2,500 - NGN 5,000', short: 'Clean, well-dried catfish.', storageTips: ['Keep dry always.', 'Refrigerate for longer storage.', 'Rinse before use.'], image: '/images/driedfish.jpg' },
  { id: 4, name: 'Titus Fish', category: 'proteins', price: 'NGN 1,500 - NGN 3,000', short: 'Properly dried, no impurities.', storageTips: ['Store sealed.', 'Use clean dry scoop.', 'Do not expose to heat.'], image: '/images/Smokefish.jpg' },
  { id: 5, name: 'Shawa Fish', category: 'proteins', price: 'NGN 2,000 - NGN 4,000', short: 'Fresh quality and traditional preparation.', storageTips: ['Store in airtight bag.', 'Avoid moisture.', 'Reheat lightly before use.'], image: '/images/Stockfish.jpg' },
  { id: 6, name: 'Panla Fish', category: 'proteins', price: 'NGN 3,000 - NGN 5,500', short: 'Premium dried fish with clean finish.', storageTips: ['Keep in cool dry cabinet.', 'Seal after each use.', 'Rinse before cooking.'], bestSeller: true, image: '/images/driedfish.jpg' },
  { id: 7, name: 'White Ponmo', category: 'processed', price: 'NGN 1,000 - NGN 2,500', short: 'Clean and ready to cook.', storageTips: ['Refrigerate if opened.', 'Keep sealed.', 'Rinse well before cooking.'], image: '/images/Cowmeat.jpg' },
  { id: 8, name: 'Ponmo Ijebu', category: 'processed', price: 'NGN 1,200 - NGN 2,800', short: 'Premium processed ponmo.', storageTips: ['Keep away from moisture.', 'Use airtight storage.', 'Cook thoroughly.'], bestSeller: true, image: '/images/meat.jpg' },
  { id: 9, name: 'Kulikuli Alata', category: 'processed', price: 'NGN 800 - NGN 1,800', short: 'Spicy groundnut snack.', storageTips: ['Store in airtight jar.', 'Keep away from humidity.', 'Consume within shelf period.'], image: '/images/Crayfish.jpg' },
  { id: 10, name: 'Ofada Rice', category: 'grains', price: 'NGN 2,500 - NGN 5,000', short: 'Local variety with rich aroma.', storageTips: ['Keep in dry grain bin.', 'Avoid damp storage.', 'Sort and rinse before cooking.'], bestSeller: true, image: '/images/Ofada.jpg' },
  { id: 11, name: 'Beans Flour', category: 'grains', price: 'NGN 1,800 - NGN 3,500', short: 'Finely ground and ready to use.', storageTips: ['Store in sealed food bag.', 'Keep dry and cool.', 'Use clean spoon.'], image: '/images/garri and cup.jpg' },
  { id: 12, name: 'Plantain Flour', category: 'grains', price: 'NGN 1,500 - NGN 3,000', short: 'Smooth flour with no lumps.', storageTips: ['Store airtight.', 'Keep in cool shelf.', 'Do not expose to moisture.'], image: '/images/Yellow_garri.jpg' },
  { id: 13, name: 'Groundnut', category: 'swallow', price: 'NGN 800 - NGN 2,000', short: 'Roasted, clean and fresh.', storageTips: ['Store airtight.', 'Avoid sunlight.', 'Keep in cool place.'], image: '/images/Crayfish.jpg' },
  { id: 14, name: 'Soup Starter Pack', category: 'combos', price: 'NGN 6,500 - NGN 12,000', short: 'Ponmo + Panla + Goat Meat.', storageTips: ['Store each item separately.', 'Keep dry at all times.', 'Use by pack instructions.'], bestSeller: true, image: '/images/Combo.jpg' },
  { id: 15, name: 'Protein Bundle', category: 'combos', price: 'NGN 7,000 - NGN 13,000', short: 'Assorted fish mix pack.', storageTips: ['Keep sealed.', 'Separate portions for use.', 'Store in cool environment.'], bestSeller: true, image: '/images/Combo.jpg' },
  { id: 16, name: 'Swallow Pack', category: 'combos', price: 'NGN 4,500 - NGN 8,500', short: 'Beans Flour + Plantain Flour.', storageTips: ['Keep packs dry.', 'Seal after each use.', 'Avoid humid spaces.'], bestSeller: true, image: '/images/Combo.jpg' },
  { id: 17, name: 'Oven Dried Goat Meat', category: 'proteins', price: 'NGN 3,500 - NGN 8,000', short: 'Well dried, no odor, premium quality.', storageTips: ['Store in a cool dry place.', 'Seal tightly after opening.', 'Keep away from moisture.'], bestSeller: true, image: '/images/goatmeat.jpg' },
];

export const CATEGORY_ORDER: CategoryKey[] = ['proteins', 'processed', 'grains', 'snacks', 'combos', 'swallow'];
