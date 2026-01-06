import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
}

export function ProductCard({ id, name, price, image, category }: ProductCardProps) {
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation if clicked on button
        addItem({
            id,
            name,
            price,
            image,
            quantity: 1
        });
    };

    return (
        <Link href={`/product/${id}`}>
            <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow duration-300 group cursor-pointer bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-zinc-200/50 dark:border-zinc-800/50">
                <div className="relative h-64 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <Badge className="absolute top-2 right-2 bg-black/70 hover:bg-black/80 backdrop-blur-md">
                        {category}
                    </Badge>
                </div>
                <CardContent className="p-4">
                    <h3 className="text-lg font-semibold line-clamp-1">{name}</h3>
                    <p className="text-muted-foreground font-medium mt-1">₹{price.toFixed(2)}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                    <Button
                        className="w-full gap-2"
                        onClick={handleAddToCart}
                    >
                        <ShoppingCart className="h-4 w-4" />
                        Add to Cart
                    </Button>
                </CardFooter>
            </Card>
        </Link>
    );
}
