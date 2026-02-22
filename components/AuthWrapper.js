"use client";
import { useUser } from "@/context/UserContext";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function AuthWrapper({ children }) {
    const { isAuthenticated, loading } = useUser();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!loading && !isAuthenticated && pathname !== "/login" && pathname !== "/register") {
            router.push("/login");
        }
        // If authenticated and on login/register, go home
        if (!loading && isAuthenticated && (pathname === "/login" || pathname === "/register")) {
            router.push("/");
        }
    }, [isAuthenticated, loading, pathname, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return children;
}
