"use client";
import { useState, useEffect } from "react";
import WateringClock from "@/components/WateringClock";
import IrrigationAlert from "@/components/IrrigationAlert";
import WeatherForecast from "@/components/WeatherForecast";
import NewsTicker from "@/components/NewsTicker";

import ChatBot from "@/components/ChatBot";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import schemes from "@/data/schemes.json";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { Droplet, Map as MapIcon, Phone, Sprout, LayoutDashboard, Search, Bell, LogOut, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { user, logout } = useUser();
  const { t } = useLanguage();
  const [weatherData, setWeatherData] = useState([]);
  const [isWeatherLoading, setIsWeatherLoading] = useState(true);
  const [moistureLevel, setMoistureLevel] = useState(42);
  const topSchemes = schemes.slice(0, 3);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch("/api/weather?v=" + Date.now());
        const data = await res.json();
        if (Array.isArray(data)) {
          setWeatherData(data);
        }
      } catch (error) {
        console.error("Weather fetch failed", error);
      } finally {
        setIsWeatherLoading(false);
      }
    }
    fetchWeather();

    // Poll weather every 60 seconds
    const weatherInterval = setInterval(fetchWeather, 60000);

    const interval = setInterval(() => {
      setMoistureLevel(prev => {
        if (prev > 85) return 84.5;
        if (prev < 40) return 40.5;
        return prev + (Math.random() > 0.5 ? 0.5 : -0.5);
      });
    }, 10000);
    return () => {
      clearInterval(interval);
      clearInterval(weatherInterval);
    };
  }, []);

  const getAlertStatus = () => {
    const rainDays = weatherData.filter(d =>
      d.main?.toLowerCase().includes("rain") ||
      d.description?.toLowerCase().includes("thunderstorm")
    );

    if (rainDays.length >= 2) {
      return {
        type: "rain",
        title: t("stop_irrigation"),
        message: t("rain_stop_msg")
      };
    }

    if (rainDays.length === 1) {
      return {
        type: "warn",
        title: t("low_irrigation"),
        message: t("rain_low_msg")
      };
    }

    if (moistureLevel < 50) {
      return {
        type: "irrigate",
        title: t("irrigate_now"),
        message: t("dry_soil_msg")
      };
    }

    if (moistureLevel > 80) {
      return {
        type: "healthy",
        title: t("healthy"),
        message: t("optimal_moisture")
      };
    }

    return {
      type: "healthy",
      title: t("healthy"),
      message: t("comfortable_msg", { crop: user?.crop || "Crop" })
    };
  };

  const alertData = getAlertStatus();

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col pb-40 transition-colors duration-1000">
      {/* Mobile/Desktop Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
              <Droplet size={24} />
            </div>
            <div>
              <span className="text-xl font-black text-slate-900 leading-none block uppercase tracking-tight">{t("title")}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{user?.district || 'Nagpur'} Panel</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button className="hidden sm:flex p-2 text-slate-400 hover:text-blue-600 relative transition-colors">
              <Bell size={24} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button onClick={logout} className="p-2 text-slate-400 hover:text-red-600 transition-colors">
              <LogOut size={24} />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto w-full p-4 lg:p-8">
        {/* Welcome Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl font-black text-slate-900 mb-2">
              {t("welcome")}, <span className="text-blue-600">{user?.name?.split(' ')[0] || t("farmer")}!</span>
            </h2>
            <p className="text-slate-500 font-medium">{t("stats_label", { size: user?.landSize || "2" })}</p>
          </div>
          <div className="flex bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm self-start">
            <div className="flex items-center gap-2">
              <Sprout className="text-emerald-500" size={18} />
              <span className="text-sm font-black text-slate-700">{user?.crop || "Cotton"}</span>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Main Content Column (LHS) */}
          <div className="lg:col-span-8 space-y-6">

            {/* Real-time Status Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="card flex flex-col items-center justify-center p-8 bg-white border-2 border-slate-100 overflow-hidden relative">
                <div className="absolute top-4 left-4">
                  <Droplet className="text-blue-100/50" size={100} />
                </div>
                <WateringClock percentage={Math.round(moistureLevel)} title={t("watering_clock")} moistureLabel={t("soil_moisture")} />
                <IrrigationAlert type={alertData.type} title={alertData.title} message={alertData.message} />
              </section>
              <WeatherForecast
                forecast={weatherData}
                isLoading={isWeatherLoading}
                title={t("weather_forecast")}
                realTimeLabel={t("real_time")}
                conditionsLabel={t("news_ticker")}
              />
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: t("farm_health"), icon: <MapIcon size={24} />, color: 'bg-emerald-100 text-emerald-700', href: '/farm-health' },
                { label: t("schemes"), icon: <Search size={24} />, color: 'bg-blue-100 text-blue-700', href: '/schemes' },
                { label: t("support"), icon: <Phone size={24} />, color: 'bg-amber-100 text-amber-700', href: '/support' },
                { label: t("crop_health"), icon: <Sprout size={24} />, color: 'bg-purple-100 text-purple-700', href: '/farm-health' },
              ].map((item, i) => (
                <Link key={i} href={item.href} className="card p-4 flex flex-col items-center gap-4 hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-blue-500/20 group">
                  <div className={`p-4 rounded-3xl ${item.color} group-hover:rotate-12 transition-transform`}>
                    {item.icon}
                  </div>
                  <span className="text-sm font-black text-slate-700 uppercase tracking-tight">{item.label}</span>
                </Link>
              ))}
            </div>

          </div>

          {/* Side Panels Column (RHS) */}
          <div className="lg:col-span-4 space-y-6">

            {/* News Ticker */}
            <NewsTicker title={t("news_ticker")} />

            {/* Top Schemes Vertical List */}
            <div className="card shadow-md">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-900">{t("recommended_schemes")}</h3>
                <Link href="/schemes" className="text-xs font-black text-blue-600 bg-blue-50 px-2 py-1 rounded">{t("view_all")}</Link>
              </div>
              <div className="space-y-4">
                {topSchemes.map((s, i) => (
                  <Link key={i} href="/schemes" className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl group border border-transparent hover:border-blue-200 transition-all">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                      <Sprout size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-black text-slate-900 truncate">{s.name}</h4>
                      <p className="text-xs text-slate-500 truncate font-semibold">{s.benefits}</p>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}

      <ChatBot />

      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 px-6 py-4 flex justify-between items-center md:hidden z-40">
        <Link href="/" className="flex flex-col items-center gap-1 text-blue-600">
          <LayoutDashboard size={24} />
          <span className="text-[10px] font-bold uppercase">{t("home")}</span>
        </Link>
        <Link href="/farm-health" className="flex flex-col items-center gap-1 text-slate-400">
          <MapIcon size={24} />
          <span className="text-[10px] font-bold uppercase">{t("satellite")}</span>
        </Link>
        <div className="w-12" /> {/* Space for Voice Mic */}
        <Link href="/schemes" className="flex flex-col items-center gap-1 text-slate-400">
          <Search size={24} />
          <span className="text-[10px] font-bold uppercase">{t("schemes")}</span>
        </Link>
        <Link href="/support" className="flex flex-col items-center gap-1 text-slate-400">
          <Phone size={24} />
          <span className="text-[10px] font-bold uppercase">{t("support")}</span>
        </Link>
      </div>
    </main>
  );
}
