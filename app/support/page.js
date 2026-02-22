"use client";
import { Phone, User, ChevronLeft, Search, MapPin, Navigation, Mail, Building2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function SupportPage() {
    const { t } = useLanguage();

    const officers = [
        {
            name: "Shri. Arvind Kahane",
            designation: "Divisional Joint Director of Agriculture",
            address: "Civil Lines, Nagpur",
            contact: "0712-2560212",
            type: "Landline",
            mapLink: "https://maps.google.com/?q=Divisional+Joint+Director+of+Agriculture,+Civil+Lines,+Nagpur",
            status: "Available"
        },
        {
            name: "Ms. Sunita Patil",
            designation: "District Agriculture Officer (DAO)",
            address: "Zilla Parishad, Nagpur",
            contact: "1800-120-8040",
            type: "Agri Helpline",
            mapLink: "https://maps.google.com/?q=Zilla+Parishad+Nagpur,+Civil+Lines",
            status: "Staff Online"
        },
        {
            name: "Taluka Agriculture Office",
            designation: "Support & Schemes Helpdesk",
            address: "Katol Road, Nagpur",
            contact: "nagpur.dao@gmail.com",
            type: "Email Support",
            mapLink: "https://maps.google.com/?q=Taluka+Agriculture+Office,+Katol+Road,+Nagpur",
            status: "Open: 10AM - 5PM"
        }
    ];

    return (
        <main className="min-h-screen bg-slate-50 pb-20">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4 flex items-center gap-4 shadow-sm">
                <Link href="/" className="p-2 -ml-2 text-slate-400 hover:text-blue-600 transition-colors">
                    <ChevronLeft size={28} />
                </Link>
                <div className="flex flex-col">
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">{t("support_title")}</h1>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{t("official_directory")}</span>
                </div>
            </div>

            <div className="max-w-3xl mx-auto p-4 md:p-8 space-y-8">

                {/* Search Bar */}
                <div className="relative group">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder={t("search_officer")}
                        className="w-full pl-14 pr-6 py-5 bg-white border-2 border-slate-100 rounded-3xl shadow-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-400 font-medium"
                    />
                </div>

                <div className="space-y-6">
                    <div className="flex justify-between items-center px-2">
                        <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Nagpur Government Offices</h2>
                        <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full uppercase">Updated Today</span>
                    </div>

                    {officers.map((officer, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                            className="card !p-0 overflow-hidden border-2 border-transparent hover:border-slate-200 transition-all bg-white"
                        >
                            <div className="p-6 md:p-8">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex gap-5">
                                        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0 shadow-sm border border-blue-100">
                                            {officer.type === "Email Support" ? <Building2 size={32} /> : <User size={32} />}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black text-slate-900 leading-tight mb-1">{officer.name}</h3>
                                            <p className="text-sm font-bold text-blue-600 mb-3">{officer.designation}</p>
                                            <div className="space-y-1">
                                                <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                                                    <MapPin size={14} className="text-slate-400" /> {officer.address}
                                                </p>
                                                <p className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                                                    <Phone size={14} className="text-slate-400" /> {officer.contact}
                                                    <span className="text-[9px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-400 uppercase ml-1 italic">{officer.type}</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-100">
                                        {officer.status}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-8">
                                    {officer.type === "Email Support" ? (
                                        <a href={`mailto:${officer.contact}`} className="flex items-center justify-center gap-2 bg-slate-900 text-white py-4 rounded-2xl font-black text-sm hover:bg-black transition-colors shadow-lg shadow-slate-200">
                                            <Mail size={18} /> Send Email
                                        </a>
                                    ) : (
                                        <a href={`tel:${officer.contact}`} className="flex items-center justify-center gap-2 bg-slate-900 text-white py-4 rounded-2xl font-black text-sm hover:bg-black transition-colors shadow-lg shadow-slate-200">
                                            <Phone size={18} /> {t("call_office")}
                                        </a>
                                    )}
                                    <a
                                        href={officer.mapLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-2xl font-black text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
                                    >
                                        <Navigation size={18} /> {t("view_location")}
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Toll Free Banner */}
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-blue-200">
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 backdrop-blur-sm">
                            Nagpur HQ
                        </div>
                        <h3 className="text-3xl font-black mb-3">{t("helpline_247")}</h3>
                        <p className="text-blue-100 mb-8 font-semibold text-base max-w-sm">Urgent support for drought, crop diseases, or canal blockages in the Nagpur division.</p>
                        <a href="tel:1800-120-8040" className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-black text-xl flex items-center justify-center gap-3 w-fit hover:scale-105 transition-transform">
                            <Phone size={28} /> 1800-120-8040
                        </a>
                    </div>
                    <div className="absolute -right-12 -bottom-12 opacity-10 rotate-12">
                        <Building2 size={240} />
                    </div>
                </div>

            </div>
        </main>
    );
}
