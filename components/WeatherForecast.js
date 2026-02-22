"use client";
import { Sun, CloudRain, Cloud, Wind, Thermometer, Loader2, AlertTriangle } from "lucide-react";

export default function WeatherForecast({
    forecast = [],
    isLoading = false,
    title = "Nagpur Weather",
    realTimeLabel = "Real-time",
    conditionsLabel = "Conditions"
}) {
    const getWeatherIcon = (main) => {
        switch (main?.toLowerCase()) {
            case "rain": return <CloudRain className="text-blue-500" />;
            case "clouds": return <Cloud className="text-slate-400" />;
            default: return <Sun className="text-amber-500" />;
        }
    };

    if (isLoading) {
        return (
            <div className="card h-full flex items-center justify-center p-12">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            </div>
        );
    }

    return (
        <div className="card flex flex-col justify-between h-full min-h-[320px]">
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 leading-tight">
                        {forecast[0]?.city ? `${forecast[0].city} Weather` : title}
                    </h3>
                    <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-tighter">{realTimeLabel}</span>
                </div>

                <div className="flex justify-between gap-2 overflow-x-auto pb-4 scrollbar-hide">
                    {forecast.length > 0 ? forecast.map((d, i) => (
                        <div key={i} className={`flex flex-col items-center min-w-[70px] p-3 rounded-2xl transition-all duration-300 ${i === 0 ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-105' : 'bg-slate-50 text-slate-900 border border-slate-100 opacity-80'}`}>
                            <span className={`text-[10px] font-black uppercase mb-2 ${i === 0 ? 'text-blue-100' : 'text-slate-400'}`}>{d.day}</span>
                            <div className="mb-2">
                                {i === 0 ? <div className="text-white">{getWeatherIcon(d.main)}</div> : getWeatherIcon(d.main)}
                            </div>
                            <span className="text-lg font-black">{d.temp}</span>
                            <span className={`text-[8px] font-bold uppercase truncate w-full text-center mt-1 ${i === 0 ? 'text-blue-200' : 'text-slate-400'}`}>{d.main}</span>
                        </div>
                    )) : (
                        <div className="text-center w-full py-10 text-slate-400 text-sm">No weather information available</div>
                    )}
                </div>
            </div>

            <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                        <Wind size={14} className="text-blue-500" />
                        <span className="text-[10px] font-black text-slate-700">{forecast[0]?.wind || "12"} km/h</span>
                    </div>
                    <div className="flex items-center gap-2">

                        <span className="text-[10px] font-black text-slate-700">{forecast[0]?.humidity || "45"}% Hum.</span>
                    </div>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{conditionsLabel}</span>
                    <span className="text-[9px] font-black text-blue-500 uppercase">
                        {forecast[0]?.lastUpdated
                            ? `Live: ${forecast[0].lastUpdated.split(' ')[1]}`
                            : `Synced: ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`}
                    </span>
                </div>
            </div>
        </div>
    );
}
