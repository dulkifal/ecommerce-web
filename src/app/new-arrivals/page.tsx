import { getAllProducts } from "@/server/actions/product-actions";
import { ProductCard } from "@/components/product/ProductCard";
import { Star } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function NewArrivalsPage() {
    // We can optimize this by adding a limit or specifically sorting by new
    // For now, getAllProducts sorts by createdAt: -1 desc
    const allProducts = await getAllProducts();
    const products = allProducts.slice(0, 12); // Top 12 newest

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 container mx-auto">
            <div className="flex flex-col items-center mb-12 space-y-4 text-center">
                <div className="p-3 bg-yellow-500/10 rounded-full">
                    <Star className="w-10 h-10 text-yellow-500" />
                </div>
                <h1 className="text-4xl font-bold tracking-tight">New Arrivals</h1>
                <p className="text-muted-foreground max-w-2xl">
                    Check out the latest additions to our collection.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard
                        key={product._id}
                        id={product._id}
                        name={product.name}
                        price={product.price}
                        image={product.images[0]}
                        category={product.category}
                    />
                ))}
            </div>
        </div>
    );
}
