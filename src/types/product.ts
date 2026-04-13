export type CategoryKey = 'proteins' | 'processed' | 'grains' | 'snacks' | 'combos' | 'swallow';

export interface Product {
  id: number;
  name: string;
  category: CategoryKey;
  price: string;
  short: string;
  storageTips: string[];
  bestSeller?: boolean;
  image: string;
}
