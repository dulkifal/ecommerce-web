const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://localhost:27017/vision-ai-ecommerce';

const sampleProducts = [
  {
    name: 'Classic Wayfarer Glasses',
    description: 'Timeless design meeting modern technology. These glasses feature premium acetate frames and UV-protected lenses alongside our signature AI Virtual Try-On compatibility.',
    price: 129.99,
    category: 'glasses',
    images: ['/placeholder-wayfarer.jpg'],
    stock: 50,
    features: ['Premium Acetate Frame', 'Anti-scratch Lens Coating', '100% UV Protection'],
    // In a real app, this would be a URL to a GLTF file
    modelUrl: 'https://example.com/models/wayfarer.glb' 
  },
  {
    name: 'Aviator Sunnies',
    description: 'Classic pilot style sunglasses with gold frames.',
    price: 149.99,
    category: 'sunglasses',
    images: ['/placeholder-aviator.jpg'],
    stock: 30,
    features: ['Gold Plated', 'Polarized', 'Lightweight'],
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Simple schema definition for the seed script so we don't need to transpile the TS model
    const productSchema = new mongoose.Schema({
      name: String,
      description: String,
      price: Number,
      category: String,
      images: [String],
      modelUrl: String,
      stock: Number,
      features: [String],
    }, { timestamps: true });

    const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

    await Product.deleteMany({});
    console.log('Cleared existing products');

    const created = await Product.create(sampleProducts);
    console.log(`Seeded ${created.length} products`);
    
    // Log the ID of the first product so we can use it in the UI
    console.log('ID of Classic Wayfarer:', created[0]._id.toString());

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
