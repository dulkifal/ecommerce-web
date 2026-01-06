export default function FAQPage() {
    return (
        <div className="container mx-auto px-4 py-24 max-w-3xl">
            <h1 className="text-4xl font-bold mb-8">Frequently Asked Questions</h1>

            <div className="space-y-8">
                <section>
                    <h2 className="text-xl font-semibold mb-2">How does the Virtual Try-On work?</h2>
                    <p className="text-muted-foreground">
                        Our Virtual Try-On technology uses your device's camera to detect your face landmarks in real-time. It then overlays a 3D model of the glasses onto your face, adjusting for position and rotation to give you a realistic preview.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-2">Is my camera data saved?</h2>
                    <p className="text-muted-foreground">
                        No. All face detection processing happens locally on your device in your browser. No video feed or images are ever sent to our servers.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-2">What is the return policy?</h2>
                    <p className="text-muted-foreground">
                        We offer a 30-day return policy for all eyewear. If you are not satisfied with the fit or style, you can return them in original condition for a full refund.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold mb-2">Do you ship internationally?</h2>
                    <p className="text-muted-foreground">
                        Currently, we ship to select countries. Please check the shipping calculator at checkout for availability in your region.
                    </p>
                </section>
            </div>
        </div>
    )
}
