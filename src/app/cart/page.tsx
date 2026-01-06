'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useCartStore } from '@/store/useCartStore'
import { Trash2, ShoppingBag, Loader2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { createRazorpayOrder, verifyPayment } from '@/server/actions/payment-actions'
import { loadRazorpayScript } from '@/lib/razorpay-loader'
import { useRouter } from 'next/navigation'

export default function CartPage() {
    const { items, removeItem, clearCart, totalItems } = useCartStore()
    const router = useRouter()
    const [isProcessing, setIsProcessing] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0)
    const tax = subtotal * 0.18 // 18% GST example
    const total = subtotal + tax

    const handleCheckout = async () => {
        setIsProcessing(true)

        // 1. Load Script
        const isLoaded = await loadRazorpayScript()
        if (!isLoaded) {
            alert("Failed to load payment gateway. Please check connection.")
            setIsProcessing(false)
            return
        }

        try {
            // 2. Create Order on Server
            const order = await createRazorpayOrder(total)

            // 3. Open Modal
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: "VisionAI Eyewear",
                description: "Your Order #" + order.id,
                image: "https://your-logo-url.com/logo.png",
                order_id: order.id,
                handler: async function (response: any) {
                    // 4. Verify Payment on Server
                    const data = {
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_signature: response.razorpay_signature
                    }

                    const verification = await verifyPayment(data)
                    if (verification.success) {
                        clearCart()
                        alert("Payment Successful! Order placed.")
                        router.push('/')
                    } else {
                        alert("Payment verification failed.")
                    }
                },
                prefill: {
                    name: "John Doe",
                    email: "john@example.com",
                    contact: "9999999999"
                },
                theme: {
                    color: "#3399cc"
                }
            };

            const paymentObject = new (window as any).Razorpay(options);
            paymentObject.open();

        } catch (err) {
            console.error("Checkout failed:", err)
            alert("Something went wrong initializing checkout.")
        } finally {
            setIsProcessing(false)
        }
    }

    if (!mounted) return null

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center space-y-4">
                <ShoppingBag className="h-16 w-16 text-muted-foreground opacity-20" />
                <h1 className="text-2xl font-bold">Your Cart is Empty</h1>
                <p className="text-muted-foreground">Looks like you haven't added any glasses yet.</p>
                <Link href="/">
                    <Button>Start Shopping</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Items List */}
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                        <Card key={item.id} className="p-4 flex items-center gap-4">
                            <div className="bg-muted h-24 w-24 rounded-md flex items-center justify-center relative overflow-hidden">
                                {item.image ? (
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                                )}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold">{item.name}</h3>
                                <p className="text-muted-foreground text-sm">Quantity: {item.quantity}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-red-500 hover:text-red-700 hover:bg-red-50 mt-1"
                                    onClick={() => removeItem(item.id)}
                                >
                                    <Trash2 className="h-4 w-4 mr-1" /> Remove
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Summary */}
                <div className="space-y-6">
                    <Card className="p-6">
                        <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Tax (18% GST)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="border-t pt-4 flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <Button
                            className="w-full mt-8"
                            size="lg"
                            onClick={handleCheckout}
                            disabled={isProcessing}
                        >
                            {isProcessing ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
                                </>
                            ) : (
                                "Proceed to Checkout"
                            )}
                        </Button>
                    </Card>
                </div>
            </div>
        </div>
    )
}
