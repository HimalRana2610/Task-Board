export type AuthSession = {
    email: string;
    loggedInAt: string;
};

const AUTH_KEY = "taskboard.auth";

const isBrowser = () => typeof window !== "undefined";

export const readAuth = (): AuthSession | null => {
    if (!isBrowser()) {
        return null;
    }

    const local = localStorage.getItem(AUTH_KEY);
    const session = sessionStorage.getItem(AUTH_KEY);
    const raw = local ?? session;

    if (!raw) {
        return null;
    }

    try {
        const parsed = JSON.parse(raw) as AuthSession;
        if (!parsed || typeof parsed.email !== "string") {
            return null;
        }

        return parsed;
    } catch (error) {
        return null;
    }
};

export const writeAuth = (session: AuthSession, remember: boolean): void => {
    if (!isBrowser()) {
        return;
    }

    const target = remember ? localStorage : sessionStorage;
    const fallback = remember ? sessionStorage : localStorage;

    target.setItem(AUTH_KEY, JSON.stringify(session));
    fallback.removeItem(AUTH_KEY);
};

export const clearAuth = (): void => {
    if (!isBrowser()) {
        return;
    }

    localStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(AUTH_KEY);
};
