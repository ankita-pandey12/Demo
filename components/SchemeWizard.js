"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import schemes from "@/data/schemes.json";
import { CheckCircle, ArrowRight, MessageCircle } from "lucide-react";
import { useUser } from "@/context/UserContext";

export default function SchemeWizard({ className }) {
    const { user } = useUser();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        state: "",
        landSize: "",
        cropType: "",
    });
    const [result, setResult] = useState(null);

    const states = ["Maharashtra", "Gujarat", "Karnataka", "Tamil Nadu", "Rajasthan", "MP", "UP", "Bihar"];
    const cropTypes = ["Rice", "Wheat", "Horticulture", "Cotton", "Soybean", "Sugarcane", "Other"];

    // Pre-fill from user context
    useEffect(() => {
        if (user) {
            setFormData({
                state: user.state || "",
                landSize: user.landSize || "",
                cropType: user.crop || "",
            });
        }
    }, [user]);

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            findBestMatch();
        }
    };

    const findBestMatch = () => {
        const matched = schemes.find(s =>
            (s.states.includes(formData.state) || s.states.includes("All")) &&
            (parseFloat(formData.landSize) >= s.min_land) &&
            (s.crops.includes(formData.cropType) || s.crops.includes("All"))
        ) || schemes[0];

        setResult(matched);
        setStep(4);
    };

    const reset = () => {
        setStep(1);
        setResult(null);
    };

    return (
        <div className={`w-full min-h-[400px] flex flex-col justify-between ${className}`}>
            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-black text-slate-800 tracking-tight">Step 1: Confirm State</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {states.map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setFormData({ ...formData, state: s })}
                                    className={`p-4 rounded-2xl border-2 text-left transition-all font-bold ${formData.state === s ? "border-blue-600 bg-blue-50 text-blue-700 shadow-md shadow-blue-50" : "border-slate-100 bg-slate-50 text-slate-600"
                                        }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-black text-slate-800 tracking-tight">Step 2: Land Size (Acres)</h3>
                        <input
                            type="number"
                            placeholder="Enter land area in acres"
                            value={formData.landSize}
                            onChange={(e) => setFormData({ ...formData, landSize: e.target.value })}
                            className="w-full p-4 text-xl font-bold bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-500 outline-none"
                        />
                        <div className="flex gap-2 flex-wrap">
                            {[1, 2, 5, 10, 20].map(n => (
                                <button
                                    key={n}
                                    onClick={() => setFormData({ ...formData, landSize: n.toString() })}
                                    className="px-6 py-3 bg-white border border-slate-200 rounded-xl font-bold hover:bg-slate-50"
                                >
                                    {n} Acre
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-black text-slate-800 tracking-tight">Step 3: Crop Type</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {cropTypes.map((c) => (
                                <button
                                    key={c}
                                    onClick={() => setFormData({ ...formData, cropType: c })}
                                    className={`p-4 rounded-2xl border-2 text-left transition-all font-bold ${formData.cropType === c ? "border-blue-600 bg-blue-50 text-blue-700 shadow-md shadow-blue-50" : "border-slate-100 bg-slate-50 text-slate-600"
                                        }`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {step === 4 && result && (
                    <motion.div
                        key="result"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="space-y-6 text-center py-4"
                    >
                        <div className="flex justify-center">
                            <CheckCircle size={80} className="text-emerald-500" />
                        </div>
                        <div>
                            <p className="text-xs font-black text-emerald-600 uppercase tracking-[0.2em] mb-2">Best Match Found!</p>
                            <h3 className="text-4xl font-black text-slate-900 tracking-tight">{result.name}</h3>
                        </div>
                        <p className="text-slate-500 font-medium px-4">{result.description}</p>
                        <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100 mx-4">
                            <p className="text-emerald-800 font-black text-lg flex items-center justify-center gap-2">
                                <span className="text-2xl">✨</span> {result.benefits}
                            </p>
                        </div>
                        <div className="px-4">
                            <a
                                href={`https://wa.me/911234567890?text=I'm interested in applying for ${result.name}`}
                                className="btn-primary w-full h-16 text-xl bg-[#25D366] hover:bg-[#20ba59] shadow-lg shadow-emerald-100 rounded-2xl"
                            >
                                <MessageCircle size={28} />
                                Apply on WhatsApp
                            </a>
                        </div>
                        <button onClick={reset} className="text-slate-400 font-bold hover:text-blue-600 transition-colors uppercase text-xs tracking-widest mt-4">
                            Restart Search
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {step < 4 && (
                <div className="mt-12 flex justify-between items-center bg-slate-50/50 p-4 rounded-[2rem]">
                    <div className="flex gap-1 ml-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className={`h-2 w-10 rounded-full transition-all ${step >= i ? "bg-blue-600" : "bg-slate-200"}`} />
                        ))}
                    </div>
                    <button
                        disabled={
                            (step === 1 && !formData.state) ||
                            (step === 2 && !formData.landSize) ||
                            (step === 3 && !formData.cropType)
                        }
                        onClick={handleNext}
                        className="btn-primary h-14 px-8 text-lg rounded-2xl disabled:opacity-50"
                    >
                        {step === 3 ? "Find Plans" : "Next"}
                        <ArrowRight size={20} />
                    </button>
                </div>
            )}
        </div>
    );
}
