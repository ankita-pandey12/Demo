"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Phone, ArrowRight, CheckCircle2, Lock, UserPlus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser } from "@/context/UserContext";

export default function LoginPage() {
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1); // 1: Phone, 2: OTP (New), 3: Password (Existing)
    const [generatedOtp, setGeneratedOtp] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { login } = useUser();

    const handleCheckPhone = async () => {
        if (phoneNumber.length === 10) {
            setIsLoading(true);
            try {
                const res = await fetch("/api/auth/check", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ phone: phoneNumber }),
                });
                const data = await res.json();

                if (data.exists) {
                    setStep(3); // Existing user: ask for password
                } else {
                    // New user: send OTP
                    const code = Math.floor(1000 + Math.random() * 9000).toString();
                    setGeneratedOtp(code);
                    console.log(`[AUTH] OTP for Demo: ${code}`);
                    setStep(2);
                }
            } catch (err) {
                alert("Server Error. Please ensure MySQL is running.");
            } finally {
                setIsLoading(false);
            }
        }
    };

    const handleVerifyOtp = () => {
        if (otp === generatedOtp) {
            router.push(`/register?phone=${phoneNumber}`);
        } else {
            alert("Invalid OTP! Check terminal for the mock code.");
        }
    };

    const handleLogin = async () => {
        setIsLoading(true);
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ phone: phoneNumber, password }),
            });
            const data = await res.json();

            if (data.success) {
                login(data.user);
                router.push("/");
            } else {
                alert(data.error || "Login Failed");
            }
        } catch (err) {
            alert("Login Error. check your connection.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-6">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
                <div className="flex justify-center mb-8">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                        {step === 3 ? <Lock size={32} /> : (step === 2 ? <UserPlus size={32} /> : <Phone size={32} />)}
                    </div>
                </div>

                <h1 className="text-3xl font-black text-slate-900 text-center mb-2">Jal-Setu</h1>
                <p className="text-slate-500 text-center mb-8">
                    {step === 3 ? "Welcome back, please login" : "Irrigation Management for Every Farmer"}
                </p>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="phone"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Phone Number</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">+91</span>
                                    <input
                                        type="tel"
                                        maxLength={10}
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                                        placeholder="Enter 10 digit number"
                                        className="w-full pl-14 pr-4 py-4 text-xl font-bold bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-600 outline-none transition-all"
                                    />
                                </div>
                            </div>
                            <button
                                disabled={phoneNumber.length !== 10 || isLoading}
                                onClick={handleCheckPhone}
                                className="btn-primary w-full h-16 text-xl disabled:opacity-50"
                            >
                                {isLoading ? "Checking..." : "Continue"}
                                <ArrowRight size={24} />
                            </button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="otp"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="space-y-2 text-center">
                                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider block">Verify OTP</label>
                                <input
                                    type="text"
                                    maxLength={4}
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                                    placeholder="0000"
                                    className="w-full text-center py-4 text-3xl font-black tracking-widest bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-600 outline-none transition-all"
                                />
                                <p className="text-xs text-slate-400 mt-2">New user? Verify to register. (Check terminal for code)</p>
                            </div>
                            <button
                                disabled={otp.length !== 4}
                                onClick={handleVerifyOtp}
                                className="btn-primary w-full h-16 text-xl bg-emerald-600 hover:bg-emerald-700"
                            >
                                Verify & Register
                                <CheckCircle2 size={24} />
                            </button>
                            <button onClick={() => setStep(1)} className="w-full text-slate-500 font-medium hover:underline text-sm">Change Number</button>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="password"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Login Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full p-4 text-xl font-bold bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-blue-600 outline-none"
                                />
                            </div>
                            <button
                                disabled={!password || isLoading}
                                onClick={handleLogin}
                                className="btn-primary w-full h-16 text-xl"
                            >
                                {isLoading ? "Logging in..." : "Login to Dashboard"}
                                <CheckCircle2 size={24} />
                            </button>
                            <button onClick={() => setStep(1)} className="w-full text-slate-500 font-medium hover:underline text-sm">Back</button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
