import { getProductsByCategory } from "@/server/actions/product-actions";
import { ProductCard } from "@/components/product/ProductCard";
import { Shirt } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function ApparelPage() {
    const products = await getProductsByCategory('Apparel');

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 container mx-auto">
            <div className="flex flex-col items-center mb-12 space-y-4 text-center">
                <div className="p-3 bg-primary/10 rounded-full">
                    <Shirt className="w-10 h-10 text-primary" />
                </div>
                <h1 className="text-4xl font-bold tracking-tight">Fashion Apparel</h1>
                <p className="text-muted-foreground max-w-2xl">
                    Explore our latest collection of trendy and comfortable apparel.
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

            {products.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                    <p>No apparel products found currently. Check back soon!</p>
                </div>
            )}
        </div>
    );
}
