"use client";
import { Radio } from "lucide-react";

export default function NewsTicker() {
    const news = [
        "New Subsidy for Cotton Farmers announced by State Govt",
        "Weather Warning: Unseasonal Rain expected in Vidarbha region tonight",
        "PM-KUSUM applications now open for Solar Pump Phase IV",
        "Market Rate Update: Soybean prices up by ₹200/quintal",
    ];

    return (
        <div className="card overflow-hidden">
            <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-red-100 text-red-600 rounded-lg animate-pulse">
                    <Radio size={20} />
                </div>
                <h3 className="text-xl font-bold">Agri-News</h3>
                <span className="ml-auto text-xs font-bold text-red-600 border border-red-200 px-2 py-0.5 rounded uppercase tracking-tighter">Live</span>
            </div>

            <div className="space-y-4">
                {news.map((item, i) => (
                    <div key={i} className="flex gap-3 group cursor-default">
                        <div className="w-1 h-auto bg-slate-200 group-hover:bg-blue-500 rounded-full transition-colors" />
                        <p className="text-sm font-medium text-slate-700 leading-tight">
                            {item}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
