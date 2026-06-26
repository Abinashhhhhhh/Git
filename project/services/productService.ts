import { getSupabaseClient } from '@/lib/supabase';
import type { Product, ProductWithCategory } from '@/types';

export async function getProducts(): Promise<ProductWithCategory[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(id, name, slug)')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function getFeaturedProducts(): Promise<ProductWithCategory[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(id, name, slug)')
    .eq('is_featured', true)
    .order('rating', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function getBestSellers(): Promise<ProductWithCategory[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(id, name, slug)')
    .eq('is_best_seller', true)
    .order('review_count', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function getProductBySlug(slug: string): Promise<ProductWithCategory | null> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(id, name, slug)')
    .eq('slug', slug)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function getProductsByCategory(categoryId: string): Promise<ProductWithCategory[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(id, name, slug)')
    .eq('category_id', categoryId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}
