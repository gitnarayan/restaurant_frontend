"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { authenticated, logout } = useAuth();

    const handleLogout = () => {
        logout();
        router.push("/login");
    };

    return (
        <nav className="h-16 bg-white border-b flex items-center justify-between px-4 md:px-8">
            <Link href="/" className="text-lg font-semibold">
                Restaurant App
            </Link>
            <div className="flex items-center gap-3">
                {authenticated && pathname !== "/dashboard" && (
                    <Link
                        href="/dashboard"
                        className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Dashboard
                    </Link>
                )}
                {!authenticated && pathname !== "/login" && (
                    <Link
                        href="/login"
                        className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Login
                    </Link>
                )}
                {authenticated && (
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="px-3 py-1.5 text-sm bg-gray-200 rounded hover:bg-gray-300"
                    >
                        Logout
                    </button>
                )}
            </div>
        </nav>
    );
}
