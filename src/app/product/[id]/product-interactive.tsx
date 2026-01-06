'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Camera, RefreshCw, ShoppingBag } from 'lucide-react'
import VirtualTryOn from '@/components/features/try-on/VirtualTryOn'
import { useCartStore } from '@/store/useCartStore'

interface ProductInteractiveProps {
    product: any // Typed as any for simplicity, but should match IProduct serialized
}

export default function ProductInteractive({ product }: ProductInteractiveProps) {
    const [isTryOnActive, setIsTryOnActive] = useState(false)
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
        <>
            <div className="space-y-6">
                <Card className="overflow-hidden bg-muted/10 border-2 border-dashed border-muted aspect-[4/3] flex items-center justify-center relative rounded-xl shadow-sm">
                    {isTryOnActive ? (
                        <VirtualTryOn />
                    ) : (
                        <div className="flex flex-col items-center justify-center w-full h-full text-muted-foreground p-6">
                            <div className="w-full max-w-md aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg shadow-inner flex items-center justify-center mb-4">
                                {/* Ideally fetch real image here */}
                                <span className="text-gray-400 font-medium">Product 3D Model / Image</span>
                            </div>
                            <p className="text-sm">Static Product View</p>
                        </div>
                    )}
                </Card>

                <div className="flex gap-4">
                    <Button
                        className="flex-1"
                        size="lg"
                        variant={isTryOnActive ? "secondary" : "outline"}
                        onClick={() => setIsTryOnActive(!isTryOnActive)}
                    >
                        {isTryOnActive ? (
                            <>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Return to Product View
                            </>
                        ) : (
                            <>
                                <Camera className="mr-2 h-4 w-4" />
                                Virtual Try-On
                            </>
                        )}
                    </Button>
                </div>
            </div>

            {/* Add to Cart Button is moved here because it relies on Client State (Zustand) */}
            {/* We portal it or just render it in the parent? 
            Wait, the parent layout in page.tsx has the button in the right column. 
            We need to move the button HERE or pass the handler up? 
            We can't pass handlers to Server Components. 
            So we should put the Add to Cart button in a Client Component inside the right column 
            OR typically, the "Interactive" component includes the visual + the actions.
            
            Let's split: ProductImage/TryOn (Left) and ProductActions (Right).
            For simplicity in this refactor, I'll only put the Left col here.
            BUT wait, I need the AddToCart button to work.
            
            Let's make a separate "AddToCartButton" client component.
        */}
        </>
    )
}
