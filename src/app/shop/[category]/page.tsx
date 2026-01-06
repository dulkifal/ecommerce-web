import { getProductsByCategory } from "@/server/actions/product-actions";
import { ProductCard } from "@/components/product/ProductCard";
import { Glasses, Search } from "lucide-react";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

interface PageProps {
    params: {
        category: string;
    };
}

export default async function ShopCategoryPage({ params }: PageProps) {
    const category = params.category;
    const products = await getProductsByCategory(category);

    // Capitalize for display
    const title = category.charAt(0).toUpperCase() + category.slice(1);

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 container mx-auto">
            <div className="flex flex-col items-center mb-12 space-y-4 text-center">
                <div className="p-3 bg-primary/10 rounded-full">
                    <Search className="w-10 h-10 text-primary" />
                </div>
                <h1 className="text-4xl font-bold tracking-tight">{title} Collection</h1>
                <p className="text-muted-foreground max-w-2xl">
                    Explore our wide range of {title}.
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
                    <p>No products found in this category.</p>
                </div>
            )}
        </div>
    );
}
