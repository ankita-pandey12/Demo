"use client";
import { AlertCircle, CheckCircle2, Droplets, Info } from "lucide-react";

export default function IrrigationAlert({ type = "info", message = "", title = "" }) {
    const configs = {
        rain: {
            bg: "bg-red-50",
            border: "border-red-500",
            text: "text-red-900",
            subText: "text-red-800",
            icon: <AlertCircle className="text-red-600" size={24} />,
            title: "⛔ STOP IRRIGATION"
        },
        warn: {
            bg: "bg-amber-50",
            border: "border-amber-500",
            text: "text-amber-900",
            subText: "text-amber-800",
            icon: <AlertCircle className="text-amber-600" size={24} />,
            title: "⚠️ LOW IRRIGATION"
        },
        irrigate: {
            bg: "bg-amber-50",
            border: "border-amber-500",
            text: "text-amber-900",
            subText: "text-amber-800",
            icon: <Droplets className="text-amber-600" size={24} />,
            title: "💧 IRRIGATE NOW"
        },
        healthy: {
            bg: "bg-emerald-50",
            border: "border-emerald-500",
            text: "text-emerald-900",
            subText: "text-emerald-800",
            icon: <CheckCircle2 className="text-emerald-600" size={24} />,
            title: "✅ HEALTHY"
        }
    };

    const config = configs[type] || configs.healthy;

    return (
        <div className="mt-6 w-full max-w-sm mx-auto">
            <div className={`${config.bg} border-2 ${config.border} rounded-2xl p-4 flex items-center gap-4 shadow-sm transition-all duration-500`}>
                <div className="flex-shrink-0 p-2 bg-white rounded-xl shadow-sm">
                    {config.icon}
                </div>
                <div className="flex flex-col">
                    <span className={`font-black ${config.text} text-sm uppercase tracking-wider`}>{title || config.title}</span>
                    <span className={`text-xs font-bold ${config.subText} mt-0.5`}>{message}</span>
                </div>
            </div>
        </div>
    );
}
