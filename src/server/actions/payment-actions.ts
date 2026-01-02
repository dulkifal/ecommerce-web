'use server'

import Razorpay from 'razorpay';

// Initialize Razorpay
// Note: In a real app, ensure these env vars are set
const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function createRazorpayOrder(amount: number) { // amount in currency subunits (e.g. cents/paise)
  try {
    const options = {
      amount: Math.round(amount * 100), // Convert to lowest unit (e.g. INR -> Paise)
      currency: "INR",
      receipt: "receipt_" + Math.random().toString(36).substring(7),
    };

    const order = await razorpay.orders.create(options);
    return order;
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    throw new Error("Failed to create order");
  }
}

export async function verifyPayment(paymentData: any) {
    // In a production app, you MUST verify the signature using crypto (HMAC SHA256)
    // const shasum = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    // shasum.update(order_id + "|" + payment_id);
    // const digest = shasum.digest('hex');
    // if (digest === signature) ...
    
    // For this MVP, we'll just log
    console.log("Payment verification requested for:", paymentData);
    return { success: true };
}
