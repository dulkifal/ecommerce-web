export default function PrivacyPage() {
    return (
        <div className="container mx-auto px-4 py-24 max-w-3xl">
            <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

            <div className="space-y-6 text-muted-foreground">
                <p>Last updated: January 2026</p>

                <section>
                    <h2 className="text-xl font-semibold text-foreground mb-3">1. Information We Collect</h2>
                    <p className="mb-4">
                        We collect information you provide directly to us, such as when you create an account, make a purchase, or contact customer support. This may include your name, email address, shipping address, and payment information.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-foreground mb-3">2. How We Use Your Information</h2>
                    <p className="mb-4">
                        We use the information we collect to provide, maintain, and improve our services, including processing transactions, sending order confirmations, and responding to your comments and questions.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-foreground mb-3">3. Face Data Policy</h2>
                    <p className="mb-4">
                        Our Virtual Try-On feature processes face data locally on your device. We do not store, process, or transmit your face data or biometric information to our servers.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-semibold text-foreground mb-3">4. Security</h2>
                    <p className="mb-4">
                        We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.
                    </p>
                </section>
            </div>
        </div>
    )
}
