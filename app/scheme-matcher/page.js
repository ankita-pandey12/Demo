"use client";
import SchemeWizard from "@/components/SchemeWizard";
import { ChevronLeft, Info, Sprout, Search } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/context/UserContext";

export default function SchemeMatcherPage() {
    const { user } = useUser();

    return (
        <main className="min-h-screen bg-slate-50 pb-20">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4 flex items-center gap-4">
                <Link href="/" className="p-2 -ml-2 text-slate-400 hover:text-blue-600">
                    <ChevronLeft size={28} />
                </Link>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Scheme Matcher</h1>
            </div>

            <div className="max-w-4xl mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Info Side */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="p-8 bg-blue-600 rounded-[2.5rem] text-white shadow-xl shadow-blue-100">
                            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                                <Search size={32} />
                            </div>
                            <h2 className="text-3xl font-black mb-4 leading-tight">Find Your Best Subsidy</h2>
                            <p className="text-blue-100 font-medium mb-6">
                                Based on your profile for <span className="text-white font-bold">{user?.district}, {user?.state}</span>, we've pre-selected the most relevant schemes.
                            </p>
                            <div className="flex flex-col gap-4">
                                <div className="flex gap-3 items-start bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                                    <Info className="shrink-0 mt-1" size={18} />
                                    <p className="text-sm font-medium">Schemes are updated every 24 hours based on government gazettes.</p>
                                </div>
                            </div>
                        </div>

                        <div className="card bg-emerald-50 border-emerald-100">
                            <h3 className="text-lg font-bold text-emerald-900 mb-2 flex items-center gap-2">
                                <Sprout className="text-emerald-600" size={20} /> Farmer Profile
                            </h3>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-emerald-700/60 font-medium">State</span>
                                    <span className="text-emerald-900 font-bold">{user?.state}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-emerald-700/60 font-medium">Land Area</span>
                                    <span className="text-emerald-900 font-bold">{user?.landSize} Acres</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-emerald-700/60 font-medium">Primary Crop</span>
                                    <span className="text-emerald-900 font-bold">{user?.crop}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Wizard Side */}
                    <div className="lg:col-span-7">
                        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
                            {/* We wrap the existing wizard component here */}
                            <div className="p-8">
                                <SchemeWizard />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    );
}
