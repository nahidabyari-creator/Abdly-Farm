export interface Product {
  id: string;
  name: string;
  category: string;
  price?: string;
  description: string;
  image: string;
  badge?: string;
  badgeType?: 'premium' | 'harvested' | 'fast' | 'best';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  path: string;
}
