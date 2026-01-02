# VisionAI - AI-Powered Eyewear E-commerce

VisionAI is a Next.js-based e-commerce platform featuring a real-time **AI Virtual Try-On** experience for eyewear. It uses facial recognition to overlay 3D models of glasses onto the user's face via the webcam.

![VisionAI Demo](/placeholder-demo.png)

## Features

-   **🛍️ E-commerce Core**: Browsing, Cart Management (Zustand), and Checkout.
-   **👓 AI Virtual Try-On**: Real-time face tracking using `face-api.js` and 3D rendering with `@react-three/fiber`.
-   **🔒 Authentication**: Admin login protected by `next-auth` (Auth.js).
-   **🛠️ Admin Dashboard**: Manage products (CRUD) via a protected dashboard.
-   **💳 Payments**: Razorpay Integration for checkout.
-   **📱 Responsive**: Mobile-first design using Tailwind CSS & Shadcn/UI.

## Tech Stack

-   **Framework**: Next.js 15 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS, Shadcn/UI
-   **3D & AI**: React Three Fiber, Three.js, face-api.js
-   **Database**: MongoDB (Mongoose)
-   **State**: Zustand

## Getting Started

### 1. Prerequisites

-   Node.js 18+
-   MongoDB (Local or Atlas)
-   Razorpay Account (for testing payments)

### 2. Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/vision-ai.git
cd vision-ai

# Install dependencies
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```bash
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/vision-ai-ecommerce

# Razorpay (Test Credentials)
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Auth
AUTH_SECRET=your_random_secret_string
```

### 4. Seed Database & Download Models

We need to download the AI models and populate the database with sample products.

```bash
# Download Face Tracking Models
node scripts/download-models.js

# Seed Database
node scripts/seed.js
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Virtual Try-On Usage

1.  Navigate to a Product Page (e.g., `Classic Wayfarer Glasses`).
2.  Click the **"Virtual Try-On"** button.
3.  Allow Camera Permission.
4.  The app will load AI models and track your face to overlay the glasses.

## Admin Access

-   **Login URL**: `/login`
-   **Default Admin Credentials**:
    -   Email: `admin@visionai.com`
    -   Password: `admin123`
-   **Dashboard**: `/admin` (Manage Products)

## Project Structure

```text
src/
├── app/                  # Next.js App Router (Pages & API)
│   ├── admin/            # Admin Dashboard
│   ├── api/              # Backend API Routes
│   ├── product/[id]/     # Product Details Page
│   └── cart/             # Shopping Cart
├── components/
│   ├── features/try-on/  # Virtual Try-On Logic (VirtualTryOn.tsx)
│   └── ui/               # Reusable UI Components
├── lib/                  # Utilities (DB, Face Tracking)
├── server/               # Server Actions & Models
└── store/                # Global State (Zustand)
```

## License

MIT
