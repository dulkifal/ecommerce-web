'use client'

import { Button } from '@/components/ui/button'
import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'

export default function AddToCartButton({ product }: { product: any }) {
    const addItem = useCartStore((state) => state.addItem)

    const handleAddToCart = () => {
        addItem({
            id: product._id,
            name: product.name,
            price: product.price,
            image: product.images?.[0] || '',
            quantity: 1
        })
        alert('Added to cart!')
    }

    return (
        <Button size="lg" className="w-full text-lg h-14" onClick={handleAddToCart} disabled={product.stock === 0}>
            <ShoppingBag className="mr-2 h-5 w-5" />
            {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
        </Button>
    )
}
