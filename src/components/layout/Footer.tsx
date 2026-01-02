import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Glasses } from 'lucide-react'

export function Footer() {
    return (
        <footer className="bg-muted/30 border-t">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
                            <Glasses className="h-5 w-5" />
                            <span>VisionAI</span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Experience the future of shopping with our AI-powered virtual try-on technology.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Shop</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/shop/glasses" className="hover:text-primary">Eyeglasses</Link></li>
                            <li><Link href="/shop/sunglasses" className="hover:text-primary">Sunglasses</Link></li>
                            <li><Link href="/apparel" className="hover:text-primary">Apparel</Link></li>
                            <li><Link href="/new-arrivals" className="hover:text-primary">New Arrivals</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Support</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/faq" className="hover:text-primary">FAQ</Link></li>
                            <li><Link href="/shipping" className="hover:text-primary">Shipping & Returns</Link></li>
                            <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="font-semibold mb-4">Connect</h3>
                        <div className="flex gap-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} VisionAI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
