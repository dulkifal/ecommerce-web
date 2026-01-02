import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  modelUrl?: string; // URL to .gltf/.glb file
  stock: number;
  features: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    images: { type: [String], required: true },
    modelUrl: { type: String },
    stock: { type: Number, required: true, default: 0 },
    features: { type: [String], default: [] },
  },
  {
    timestamps: true,
  }
);

// Prevent overwriting model during hot reload
const Product: Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;
