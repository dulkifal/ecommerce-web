import VirtualTryOn from "@/components/features/try-on/VirtualTryOn";
import { Sparkles } from "lucide-react";

export default function TryOnPage() {
    return (
        <div className="min-h-screen pt-20 pb-12 bg-zinc-950">
            <div className="container mx-auto px-4 h-full flex flex-col">
                <div className="flex flex-col items-center mb-8 space-y-4 text-center text-white">
                    <div className="p-3 bg-purple-500/10 rounded-full">
                        <Sparkles className="w-10 h-10 text-purple-400" />
                    </div>
                    <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                        AI Virtual Try-On
                    </h1>
                    <p className="text-zinc-400 max-w-xl">
                        Experience our advanced face tracking technology. Allow camera access to try on distinct frames in real-time.
                    </p>
                </div>

                <div className="flex-1 w-full max-w-5xl mx-auto min-h-[600px] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl relative">
                    <VirtualTryOn />
                </div>
            </div>
        </div>
    );
}
