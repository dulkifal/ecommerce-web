'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';


export default function NewProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            description: formData.get('description'),
            price: Number(formData.get('price')),
            category: formData.get('category'),
            stock: Number(formData.get('stock')),
            images: [formData.get('imageUrl')], // Simple URL for now
            modelUrl: formData.get('modelUrl'),
            features: (formData.get('features') as string).split(',').map(s => s.trim())
        };

        try {
            const res = await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                router.push('/admin');
                router.refresh();
            } else {
                alert('Error creating product');
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Add New Product</h1>
            <Card className="p-6">
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium">Product Name</label>
                            <Input name="name" required placeholder="Ex: Ray-Ban Aviator" />
                        </div>
                        <div>
                            <label className="text-sm font-medium">Category</label>
                            <Input name="category" required placeholder="glasses/sunglasses" />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium">Description</label>
                        <textarea suppressHydrationWarning className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" name="description" required />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium">Price ($)</label>
                            <Input name="price" type="number" step="0.01" required />
                        </div>
                        <div>
                            <label className="text-sm font-medium">Stock</label>
                            <Input name="stock" type="number" required />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium">Image URL</label>
                        <Input name="imageUrl" placeholder="https://..." required />
                    </div>

                    <div>
                        <label className="text-sm font-medium">3D Model URL (.glb)</label>
                        <Input name="modelUrl" placeholder="https://..." />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Features (comma separated)</label>
                        <Input name="features" placeholder="UV Protection, Polarized, etc." />
                    </div>

                    <div className="pt-4">
                        <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Create Product'}</Button>
                    </div>
                </form>
            </Card>
        </div>
    )
}
