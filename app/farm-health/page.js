"use client";
import { ChevronLeft, Info, Layers, Maximize } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function FarmHealth() {
    return (
        <main className="min-h-screen bg-slate-950 text-white pb-20">
            {/* Map Header */}
            <div className="absolute top-0 inset-x-0 p-4 z-20 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent">
                <Link href="/" className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                    <ChevronLeft size={24} />
                </Link>
                <div className="flex gap-2">
                    <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                        <Layers size={24} />
                    </button>
                    <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                        <Maximize size={24} />
                    </button>
                </div>
            </div>

            {/* Satellite Image Container */}
            <div className="relative w-full h-[70vh] overflow-hidden">
                {/* Placeholder Satellite Image (Using a large unsplash landscaping shot) */}
                <img
                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop"
                    alt="Satellite View"
                    className="w-full h-full object-cover grayscale brightness-50"
                />

                {/* NDVI Heatmap Overlay */}
                <div
                    className="absolute inset-0 transition-opacity duration-1000"
                    style={{
                        background: "radial-gradient(circle at 45% 55%, rgba(220, 38, 38, 0.8) 0%, rgba(234, 179, 8, 0.5) 30%, rgba(34, 197, 94, 0.6) 70%)",
                        mixBlendMode: "multiply"
                    }}
                />

                {/* Scanning Animation */}
                <motion.div
                    animate={{ y: ["0%", "100%", "0%"] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-x-0 h-1 bg-white/30 shadow-[0_0_15px_rgba(255,255,255,0.5)] z-10"
                />
            </div>

            {/* Stats Overlay Card */}
            <div className="relative -mt-20 px-4 z-20">
                <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h1 className="text-3xl font-black mb-1">NDVI Analysis</h1>
                            <p className="text-slate-400">Section 4A • Rice Paddy</p>
                        </div>
                        <div className="bg-red-500/20 text-red-500 px-3 py-1 rounded-full text-xs font-bold border border-red-500/30">
                            STRESS DETECTED
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-white/5 rounded-2xl p-4">
                            <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block mb-1">Moiture</span>
                            <span className="text-2xl font-bold">42%</span>
                        </div>
                        <div className="bg-white/5 rounded-2xl p-4">
                            <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block mb-1">Surface Temp</span>
                            <span className="text-2xl font-bold">34°C</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
                            <Info className="text-amber-500 shrink-0" size={20} />
                            <p className="text-sm text-amber-200">
                                Red areas indicate severe water stress. Primary irrigation channels show 15% blockage.
                            </p>
                        </div>
                        <button className="btn-primary w-full bg-blue-600 hover:bg-blue-700 h-16 text-xl">
                            Optimize Irrigation
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}
