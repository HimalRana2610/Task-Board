"use client";

import { useCallback, useEffect, useState } from "react";
import { clearAuth, readAuth, writeAuth, type AuthSession } from "../lib/authStorage";

export const useAuth = () => {
    const [session, setSession] = useState<AuthSession | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setSession(readAuth());
        setLoading(false);
    }, []);

    const login = useCallback((email: string, remember: boolean) => {
        const nextSession = {
            email,
            loggedInAt: new Date().toISOString(),
        };

        writeAuth(nextSession, remember);
        setSession(nextSession);
    }, []);

    const logout = useCallback(() => {
        clearAuth();
        setSession(null);
    }, []);

    return {
        session,
        loading,
        login,
        logout,
    };
};
