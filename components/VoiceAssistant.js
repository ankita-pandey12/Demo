"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic } from "lucide-react";

export default function VoiceAssistant() {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [aiResponse, setAiResponse] = useState("");

    const startListening = () => {
        setIsListening(true);
        setTranscript("");
        setAiResponse("");

        // Simulation
        setTimeout(() => {
            setTranscript("Paani ki scheme batao");
        }, 1500);

        setTimeout(() => {
            setIsListening(false);
            setAiResponse("Showing PM-KUSUM for Solar Pumps");
        }, 3000);
    };

    return (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 w-full max-w-sm px-4">
            <AnimatePresence>
                {(isListening || aiResponse || transcript) && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="bg-white/90 backdrop-blur-md border border-slate-200 shadow-xl rounded-2xl p-4 mb-4 text-center"
                    >
                        {isListening && (
                            <div className="flex flex-col items-center gap-2">
                                <div className="flex gap-1">
                                    {[1, 2, 3].map(i => (
                                        <motion.div
                                            key={i}
                                            animate={{ scaleY: [1, 2, 1] }}
                                            transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                                            className="w-1 h-4 bg-blue-600 rounded-full"
                                        />
                                    ))}
                                </div>
                                <p className="text-slate-600 font-medium">Listening...</p>
                            </div>
                        )}
                        {transcript && (
                            <p className="text-slate-900 font-bold italic mb-1">
                                "Farmer: {transcript}"
                            </p>
                        )}
                        {aiResponse && (
                            <p className="text-blue-700 font-medium">
                                AI: {aiResponse}
                            </p>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex justify-center">
                <motion.button
                    onClick={startListening}
                    whileTap={{ scale: 0.9 }}
                    animate={isListening ? { scale: [1, 1.2, 1] } : {}}
                    transition={isListening ? { repeat: Infinity, duration: 1 } : {}}
                    className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-colors ${isListening ? "bg-red-500 text-white" : "bg-blue-600 text-white"
                        }`}
                >
                    <Mic size={32} />
                </motion.button>
            </div>
        </div>
    );
}
