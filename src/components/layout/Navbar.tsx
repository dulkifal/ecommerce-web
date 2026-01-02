'use client'

import Link from 'next/link'
import { ShoppingCart, Menu, Search, User, Glasses } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/useCartStore'
import { useState, useEffect } from 'react'

export function Navbar() {
    const totalItems = useCartStore((state) => state.totalItems())
    const [mounted, setMounted] = useState(false)

    // Prevent hydration mismatch for persistent state
    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <nav className="border-b bg-background sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-black/80">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
                    <Glasses className="h-6 w-6" />
                    <span>VisionAI</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                    <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">
                        Eyewear
                    </Link>
                    <Link href="/apparel" className="text-muted-foreground hover:text-primary transition-colors">
                        Apparel
                    </Link>
                    <Link href="/try-on" className="text-muted-foreground hover:text-primary transition-colors">
                        Virtual Try-On
                    </Link>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" aria-label="Search">
                        <Search className="h-5 w-5" />
                    </Button>

                    <Link href="/cart">
                        <Button variant="ghost" size="icon" className="relative" aria-label="Cart">
                            <ShoppingCart className="h-5 w-5" />
                            {mounted && totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                                    {totalItems}
                                </span>
                            )}
                        </Button>
                    </Link>

                    <Button variant="ghost" size="icon" aria-label="Account">
                        <User className="h-5 w-5" />
                    </Button>

                    <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu">
                        <Menu className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </nav>
    )
}
