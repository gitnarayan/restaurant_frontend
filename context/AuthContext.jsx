"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { getToken, removeToken, setToken } from "../utils/auth";

const AuthContext = createContext(null);

function subscribe(onStoreChange) {
    if (typeof window === "undefined") {
        return () => {};
    }

    const handleChange = () => onStoreChange();
    window.addEventListener("storage", handleChange);
    window.addEventListener("auth-changed", handleChange);

    return () => {
        window.removeEventListener("storage", handleChange);
        window.removeEventListener("auth-changed", handleChange);
    };
}

function getSnapshot() {
    return getToken();
}

function getServerSnapshot() {
    return null;
}

function notifyAuthChanged() {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("auth-changed"));
    }
}

export function AuthProvider({ children }) {
    const token = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const authenticated = Boolean(token);

    const login = (nextToken) => {
        setToken(nextToken);
        notifyAuthChanged();
    };

    const logout = () => {
        removeToken();
        notifyAuthChanged();
    };

    const value = useMemo(
        () => ({
            token,
            authenticated,
            login,
            logout,
        }),
        [token, authenticated]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
}
