export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  image_alt: string | null;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  currency: string;
  image_url: string | null;
  image_alt: string | null;
  category_id: string | null;
  rating: number;
  review_count: number;
  stock: number;
  is_featured: boolean;
  is_best_seller: boolean;
  created_at: string;
  updated_at: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface Order {
  id: string;
  user_id: string | null;
  status: OrderStatus;
  total: number;
  currency: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  quantity: number;
  unit_price: number;
  created_at: string;
}

export interface Profile {
  id: string;
  full_name: string | null;
  created_at: string;
}

export interface ProductWithCategory extends Product {
  categories: Pick<Category, 'id' | 'name' | 'slug'> | null;
}

export interface OrderWithItems extends Order {
  order_items: (OrderItem & {
    products: Pick<Product, 'id' | 'name' | 'image_url' | 'image_alt'> | null;
  })[];
}
