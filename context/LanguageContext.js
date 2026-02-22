"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "@/lib/translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState("en");

    useEffect(() => {
        const storedLang = localStorage.getItem("jal_setu_lang");
        if (storedLang && ["en", "hi", "mr"].includes(storedLang)) {
            setLanguage(storedLang);
        }
    }, []);

    const changeLanguage = (lang) => {
        setLanguage(lang);
        localStorage.setItem("jal_setu_lang", lang);
    };

    const t = (key, params = {}) => {
        let text = translations[language][key] || key;

        // Replace parameters like {size} or {crop}
        Object.keys(params).forEach(param => {
            text = text.replace(`{${param}}`, params[param]);
        });

        return text;
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export const useLanguage = () => useContext(LanguageContext);
