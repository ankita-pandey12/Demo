"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { User, MapPin, Sprout, Layers, ArrowRight, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { useUser } from "@/context/UserContext";

function RegistrationForm() {
    const router = useRouter();
    const { login } = useUser();
    const searchParams = useSearchParams();
    const phone = searchParams.get("phone") || "";

    const [formData, setFormData] = useState({
        name: "",
        password: "",
        state: "Maharashtra",
        district: "Nagpur",
        landSize: "",
        crop: "",
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.name && formData.password && formData.landSize && formData.crop) {
            setIsLoading(true);
            try {
                const res = await fetch("/api/auth/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        phone,
                        password: formData.password,
                        name: formData.name,
                        state: formData.state,
                        landSize: parseFloat(formData.landSize),
                        crop: formData.crop
                    }),
                });
                const data = await res.json();

                if (data.success) {
                    login(data.user);
                    router.push("/");
                } else {
                    alert(data.error || "Registration failed");
                }
            } catch (err) {
                alert("Registration Error. Ensure database is connected.");
            } finally {
                setIsLoading(false);
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-2xl bg-white rounded-3xl shadow-xl border border-slate-200 p-8"
            >
                <h1 className="text-3xl font-black text-slate-900 mb-2">Create Profil</h1>
                <p className="text-slate-500 mb-8">Naya Farmer account banayein (Phone: {phone})</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <User size={14} /> Full Name
                            </label>
                            <input
                                required
                                type="text"
                                placeholder="Ex. Rahul Deshmukh"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none font-bold"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <Lock size={14} /> Create Password
                            </label>
                            <input
                                required
                                type="password"
                                placeholder="Min 4 characters"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <MapPin size={14} /> Location
                            </label>
                            <div className="flex gap-2">
                                <div className="flex-1 p-4 bg-slate-100 border-2 border-transparent rounded-xl font-bold text-slate-600">
                                    {formData.state}
                                </div>
                                <div className="flex-1 p-4 bg-slate-100 border-2 border-transparent rounded-xl font-bold text-slate-600 text-center">
                                    Nagpur
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <Layers size={14} /> Land Size (Acres)
                            </label>
                            <input
                                required
                                type="number"
                                placeholder="Ex. 5"
                                value={formData.landSize}
                                onChange={(e) => setFormData({ ...formData, landSize: e.target.value })}
                                className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none font-bold"
                            />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <Sprout size={14} /> Primary Crop
                            </label>
                            <select
                                required
                                className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none appearance-none font-bold cursor-pointer"
                                value={formData.crop}
                                onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
                            >
                                <option value="">Select Crop</option>
                                <option value="Rice">Rice (Chawal)</option>
                                <option value="Wheat">Wheat (Gehun)</option>
                                <option value="Cotton">Cotton (Kapas)</option>
                                <option value="Soybean">Soybean</option>
                                <option value="Oranges">Oranges (Santre)</option>
                            </select>
                        </div>
                    </div>

                    <button
                        disabled={isLoading}
                        type="submit"
                        className="btn-primary w-full h-16 text-xl mt-4 bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-100 animate-pulse-slow"
                    >
                        {isLoading ? "Saving..." : "Bachao aur Aage Badhein (Save & Finish)"}
                        <ArrowRight size={24} />
                    </button>
                </form>
            </motion.div>
        </div>
    );
}

export default function RegistrationPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading Registration...</div>}>
            <RegistrationForm />
        </Suspense>
    );
}
