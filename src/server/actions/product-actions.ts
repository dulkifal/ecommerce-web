'use server'

import { connectToMongoDB } from '@/lib/db';
import Product, { IProduct } from '@/server/models/Product';

export async function getProduct(id: string) {
  try {
    await connectToMongoDB();
    const product = await Product.findById(id).lean();
    
    if (!product) return null;

    // Serialize MongoDB ID and dates to plain objects for Client Components
    return {
      ...product,
      _id: product._id.toString(),
      createdAt: product.createdAt?.toISOString(),
      updatedAt: product.updatedAt?.toISOString(),
    };
  } catch (error) {
    console.error(`Failed to fetch product ${id}:`, error);
    return null;
  }
}

export async function getAllProducts() {
  try {
    await connectToMongoDB();
    const products = await Product.find({}).sort({ createdAt: -1 }).lean();
    
    return products.map(product => ({
      ...product,
      _id: product._id.toString(),
      createdAt: product.createdAt?.toISOString(),
      updatedAt: product.updatedAt?.toISOString(),
    }));
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return [];
  }
}
