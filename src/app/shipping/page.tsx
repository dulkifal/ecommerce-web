export default function ShippingPage() {
    return (
        <div className="container mx-auto px-4 py-24 max-w-3xl">
            <h1 className="text-4xl font-bold mb-8">Shipping & Returns</h1>

            <div className="space-y-8">
                <section>
                    <h2 className="text-2xl font-semibold mb-4">Shipping Policy</h2>
                    <p className="text-muted-foreground mb-4">
                        We process orders within 1-2 business days. Standard shipping typically takes 3-5 business days, while expedited shipping takes 1-2 business days.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Standard Shipping: Free on orders over $100</li>
                        <li>Expedited Shipping: $15.00</li>
                        <li>International Shipping: Rates vary by location</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold mb-4">Return Policy</h2>
                    <p className="text-muted-foreground mb-4">
                        We want you to be completely happy with your purchase. If you are not satisfied, you may return the item within 30 days of delivery.
                    </p>
                    <p className="text-muted-foreground">
                        To initiate a return:
                    </p>
                    <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mt-2">
                        <li>Log into your account and view your order history.</li>
                        <li>Select the item you wish to return and choose a reason.</li>
                        <li>Print the prepaid shipping label sent to your email.</li>
                        <li>Drop off the package at the nearest shipping partner location.</li>
                    </ol>
                </section>
            </div>
        </div>
    )
}
