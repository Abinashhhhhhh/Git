import { connectDB } from '@/lib/mongodb';
import { Product as ProductModel } from '@/models/Product';
import type { Product } from '@/constants';

function mapProduct(product: any): Product {
  const category = product.categoryId;

  return {
    id: product._id.toString(),
    name: product.name,
    slug: product.slug,
    description: product.description ?? '',
    price: product.price,
    currency: (product.currency ?? 'INR') as 'INR',
    image: {
      url: product.imageUrl ?? '',
      alt: product.imageAlt ?? '',
    },
    category: category?.name ?? '',
    rating: product.rating ?? 0,
    reviewCount: product.reviewCount ?? 0,
    isFeatured: product.isFeatured ?? false,
    isBestSeller: product.isBestSeller ?? false,
    inStock: (product.stock ?? 0) > 0,
    stock: product.stock ?? 0,
    material: product.material ?? '100% Premium Cotton Yarn',
    handmade: product.handmade ?? true,
    estimatedDelivery: product.estimatedDelivery ?? '3-5 business days',
    shippingCost: product.shippingCost ?? 0,
    returnPolicy: product.returnPolicy ?? '30-day returns',
  };
}

export async function getProducts(): Promise<Product[]> {
  await connectDB();
  const products = await ProductModel.find({})
    .populate('categoryId', 'name slug')
    .sort({ createdAt: -1 })
    .lean();
  return products.map(mapProduct);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  await connectDB();
  const products = await ProductModel.find({ isFeatured: true })
    .populate('categoryId', 'name slug')
    .sort({ rating: -1 })
    .lean();
  return products.map(mapProduct);
}

export async function getBestSellers(): Promise<Product[]> {
  await connectDB();
  const products = await ProductModel.find({ isBestSeller: true })
    .populate('categoryId', 'name slug')
    .sort({ reviewCount: -1 })
    .lean();
  return products.map(mapProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  await connectDB();
  const product = await ProductModel.findOne({ slug }).populate('categoryId', 'name slug').lean();
  return product ? mapProduct(product) : null;
}

export async function getProductsByCategory(categoryId: string): Promise<Product[]> {
  await connectDB();
  const products = await ProductModel.find({ categoryId })
    .populate('categoryId', 'name slug')
    .sort({ createdAt: -1 })
    .lean();
  return products.map(mapProduct);
}
