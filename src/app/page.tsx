import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 space-y-8">
      <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
        Welcome to VisionAI
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl">
        Discover the perfect eyewear with our cutting-edge AI Virtual Try-On technology.
        Shop from the comfort of your home with confidence.
      </p>
      <div className="flex gap-4">
        <Link href="/product/1">
          <Button size="lg" className="text-lg px-8">
            Try On Glasses Now
          </Button>
        </Link>
        <Link href="/shop">
          <Button size="lg" variant="outline" className="text-lg px-8">
            Browse Collection
          </Button>
        </Link>
      </div>
    </div>
  );
}
