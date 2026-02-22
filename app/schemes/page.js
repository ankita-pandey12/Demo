"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, Search, Filter, Info, ExternalLink, Star, ArrowRight, X, Sprout, Droplets, Sun, Building2 } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import schemesData from "@/data/schemes.json";
import { useUser } from "@/context/UserContext";

export default function SchemeLibrary() {
    const { user } = useUser();
    const [schemes, setSchemes] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedScheme, setSelectedScheme] = useState(null);
    const [filter, setFilter] = useState("All");

    useEffect(() => {
        // Initial sorting based on user profile
        const sorted = [...schemesData].sort((a, b) => {
            const aMatch = isBestMatch(a);
            const bMatch = isBestMatch(b);
            if (aMatch && !bMatch) return -1;
            if (!aMatch && bMatch) return 1;
            return 0;
        });
        setSchemes(sorted);
    }, [user]);

    const isBestMatch = (scheme) => {
        if (!user) return false;
        const stateMatch = scheme.states.includes("All") || scheme.states.includes(user.state);
        const cropMatch = scheme.crops.includes("All") || scheme.crops.some(c => user.crop?.toLowerCase().includes(c.toLowerCase()));
        return stateMatch && cropMatch;
    };

    const filteredSchemes = schemes.filter(s => {
        const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.about.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filter === "All" || s.tags.includes(filter);
        return matchesSearch && matchesFilter;
    });

    const categories = ["All", "Subsidy", "Irrigation", "Groundwater", "Horticulture"];

    return (
        <main className="min-h-screen bg-slate-50 pb-20">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                    <Link href="/" className="p-2 -ml-2 text-slate-400 hover:text-blue-600 transition-colors">
                        <ChevronLeft size={28} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Scheme Library</h1>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Government Assistance Portal</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-4 md:p-8">
                {/* Search & Categories */}
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <div className="relative flex-1">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Find schemes (e.g. Solar, Drip)..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-14 pr-6 py-4 bg-white border-2 border-slate-100 rounded-2xl shadow-sm focus:border-blue-500 outline-none transition-all font-medium"
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-4 rounded-2xl font-black text-sm whitespace-nowrap transition-all ${filter === cat
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                                        : 'bg-white text-slate-600 border-2 border-slate-100 hover:border-blue-200'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredSchemes.map((scheme, i) => (
                            <motion.div
                                key={scheme.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => setSelectedScheme(scheme)}
                                className="group cursor-pointer"
                            >
                                <div className="card h-full flex flex-col justify-between border-2 border-transparent hover:border-blue-500/20 transition-all bg-white hover:shadow-xl hover:shadow-blue-500/5 group">
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex gap-2 flex-wrap">
                                                {scheme.tags.map(tag => (
                                                    <span key={tag} className="text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-1 rounded-md">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            {isBestMatch(scheme) && (
                                                <div className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase animate-pulse">
                                                    <Star size={12} fill="currentColor" /> Best Match
                                                </div>
                                            )}
                                        </div>
                                        <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors uppercase leading-tight">
                                            {scheme.name}
                                        </h3>
                                        <p className="text-sm text-slate-500 font-bold mb-4 line-clamp-2">
                                            {scheme.benefits}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                        <span className="text-xs font-black text-blue-600 flex items-center gap-2">
                                            Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                        </span>
                                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                            <Info size={16} />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Detailed Modal */}
            <AnimatePresence>
                {selectedScheme && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedScheme(null)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 100, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 100, scale: 0.9 }}
                            className="relative w-full max-w-2xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl"
                        >
                            <div className="p-8 md:p-12">
                                <button
                                    onClick={() => setSelectedScheme(null)}
                                    className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-full transition-colors"
                                >
                                    <X size={24} />
                                </button>

                                <div className="flex items-center gap-3 mb-6">
                                    {isBestMatch(selectedScheme) && (
                                        <span className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-black uppercase flex items-center gap-2">
                                            <Star size={14} fill="currentColor" /> Profile Recommended
                                        </span>
                                    )}
                                    <span className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-xs font-black uppercase">
                                        Gov. Central Scheme
                                    </span>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 leading-tight uppercase">
                                    {selectedScheme.name}
                                </h2>

                                <div className="space-y-8">
                                    <section>
                                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3">About the Scheme</h4>
                                        <p className="text-slate-600 font-bold leading-relaxed">
                                            {selectedScheme.about}
                                        </p>
                                    </section>

                                    <section className="bg-blue-50 rounded-3xl p-6 border-2 border-blue-100">
                                        <h4 className="text-xs font-black text-blue-600 uppercase tracking-[0.2em] mb-2">Primary Benefits</h4>
                                        <p className="text-blue-900 font-black text-lg">
                                            {selectedScheme.benefits}
                                        </p>
                                    </section>

                                    <div className="grid grid-cols-2 gap-4 h-24">
                                        <div className="bg-slate-50 rounded-2xl p-4 flex flex-col justify-center">
                                            <span className="text-[10px] font-black text-slate-400 uppercase">Target Crops</span>
                                            <span className="text-sm font-black text-slate-700">{selectedScheme.crops.join(", ")}</span>
                                        </div>
                                        <div className="bg-slate-50 rounded-2xl p-4 flex flex-col justify-center">
                                            <span className="text-[10px] font-black text-slate-400 uppercase">Valid States</span>
                                            <span className="text-sm font-black text-slate-700">{selectedScheme.states.join(", ")}</span>
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <a
                                            href={selectedScheme.officialLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl shadow-slate-200"
                                        >
                                            <ExternalLink size={20} /> Apply Now Official Portal
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </main>
    );
}
