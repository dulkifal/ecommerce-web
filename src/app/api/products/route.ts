import { NextResponse } from 'next/server';
import { connectToMongoDB } from '@/lib/db';
import Product from '@/server/models/Product';
import { auth } from '@/auth';

export async function GET() {
  await connectToMongoDB();
  const products = await Product.find({}).sort({ createdAt: -1 });
  return NextResponse.json(products);
}

export async function POST(req: Request) {
  const session = await auth();
  
  // Protect Route - Check if admin
  if (!session || (session.user as any).role !== 'admin') {
     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    await connectToMongoDB();
    const newProduct = await Product.create(body);
    return NextResponse.json(newProduct, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
