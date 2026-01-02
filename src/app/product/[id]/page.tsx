import { getProduct } from '@/server/actions/product-actions'
import { notFound } from 'next/navigation'

// Client component wrapper for the interactive parts
import ProductInteractive from './product-interactive'
import AddToCartButton from './add-to-cart'

interface PageProps {
    params: Promise<{ id: string }>
}

export default async function ProductDetailsPage({ params }: PageProps) {
    // Await params object in Next.js 15
    const { id } = await params

    const product = await getProduct(id)

    if (!product) {
        notFound()
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left Column: Handled by Client Component for Interactivity */}
                <ProductInteractive product={product} />

                {/* Right Column: Server Rendered Product Info */}
                <div className="space-y-8">
                    <div>
                        <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                            {product.stock > 0 ? "In Stock" : "Out of Stock"}
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight text-foreground">{product.name}</h1>
                        <p className="text-3xl font-light mt-4 text-primary">${product.price}</p>
                    </div>

                    <div className="prose prose-zinc dark:prose-invert">
                        <p className="text-lg leading-relaxed text-muted-foreground">
                            {product.description}
                        </p>
                        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mt-6 mb-3">Key Features</h3>
                        <ul className="grid grid-cols-1 gap-2">
                            {product.features.map((feature: string, index: number) => (
                                <li key={index} className="flex items-center text-sm text-muted-foreground">
                                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="pt-8 border-t space-y-4">
                        <AddToCartButton product={product} />
                        <p className="text-center text-sm text-muted-foreground">
                            Free shipping on orders over $50 • 30-day returns
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
