import { connectDB } from '@/lib/mongodb';
import { Category as CategoryModel } from '@/models/Category';
import type { Category } from '@/constants';

function mapCategory(category: any): Category {
  return {
    id: category._id.toString(),
    name: category.name,
    slug: category.slug,
    description: category.description ?? '',
    image: {
      url: category.imageUrl ?? '',
      alt: category.imageAlt ?? '',
    },
    // We can default this or calculate if needed, for frontend showcase it displays counts
    productCount: 0, 
  };
}

export async function getCategories(): Promise<Category[]> {
  await connectDB();
  const categories = await CategoryModel.find({}).sort({ name: 1 }).lean();
  return categories.map(mapCategory);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  await connectDB();
  const category = await CategoryModel.findOne({ slug }).lean();
  return category ? mapCategory(category) : null;
}
