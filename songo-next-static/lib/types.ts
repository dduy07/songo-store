export type ProductVariant = {
  id: string;
  size: string;
  color: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  category: string;
  collection: string;
  shortDescription: string;
  description: string;
  material: string;
  fit: string;
  care: string;
  tags: string[];
  images: string[];
  isNew: boolean;
  isBestSeller: boolean;
  variants: ProductVariant[];
};

export type StoreBranch = {
  id: string;
  name: string;
  address: string;
  hotline: string;
  hours: string;
  mapUrl: string;
};

export type CartItem = {
  productId: string;
  variantId: string;
  quantity: number;
};
