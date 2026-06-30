import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Category } from '@/models/Category';
import { Product } from '@/models/Product';
import { categories as mockCategories } from '@/constants/categories';
import { products as mockProducts } from '@/constants/products';

export async function GET() {
  try {
    await connectDB();

    // 1. Clear existing categories and products
    await Category.deleteMany({});
    await Product.deleteMany({});

    // 2. Insert categories
    const createdCategories = [];
    for (const cat of mockCategories) {
      const created = await Category.create({
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        imageUrl: cat.image.url,
        imageAlt: cat.image.alt,
      });
      createdCategories.push(created);
    }

    // 3. Insert products
    const createdProducts = [];
    for (const prod of mockProducts) {
      // Find matching category object
      const matchedCategory = createdCategories.find(c => c.name === prod.category);
      
      const created = await Product.create({
        name: prod.name,
        slug: prod.slug,
        description: prod.description,
        price: prod.price,
        currency: prod.currency || 'INR',
        imageUrl: prod.image.url,
        imageAlt: prod.image.alt,
        categoryId: matchedCategory ? matchedCategory._id : undefined,
        rating: prod.rating,
        reviewCount: prod.reviewCount,
        stock: prod.stock,
        isFeatured: prod.isFeatured,
        isBestSeller: prod.isBestSeller,
      });
      createdProducts.push(created);
    }

    return NextResponse.json({
      message: 'Database seeded successfully!',
      categoriesCount: createdCategories.length,
      productsCount: createdProducts.length,
    });
  } catch (error: any) {
    console.error('SEEDING_ERROR', error);
    return NextResponse.json(
      { error: 'Failed to seed database', details: error.message },
      { status: 500 }
    );
  }
}
