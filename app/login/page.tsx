"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/useAuth";
import { AlertModal } from "../../components/AlertModal";

const HARDCODED_EMAIL = "intern@demo.com";
const HARDCODED_PASSWORD = "intern123";

export default function LoginPage() {
    const router = useRouter();
    const { session, loading, login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [errorModalOpen, setErrorModalOpen] = useState(false);
    const [errorModalMessage, setErrorModalMessage] = useState("");

    useEffect(() => {
        if (!loading && session) {
            router.replace("/board");
        }
    }, [loading, router, session]);

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!email.trim() || !password.trim()) {
            setError("Please enter both email and password.");
            return;
        }

        if (email.trim() !== HARDCODED_EMAIL || password !== HARDCODED_PASSWORD) {
            setError(null);
            setErrorModalMessage("Invalid credentials. Use intern@demo.com / intern123.");
            setErrorModalOpen(true);
            return;
        }

        setError(null);
        login(email.trim(), rememberMe);
        router.push("/board");
    };

    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-12">
            <div className="w-full max-w-md rounded-3xl border border-[color:var(--border)] bg-white p-8 shadow-lg animate-fade-up">
                <div className="flex flex-col gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                        Task Board
                    </p>
                    <h1 className="text-3xl font-semibold text-foreground">Welcome back</h1>
                    <p className="text-sm text-zinc-600">Sign in to keep your board synced locally.</p>
                </div>
                <form className="mt-8 flex flex-col gap-4 stagger-children" onSubmit={handleSubmit}>
                    <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                        Email
                        <input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="intern@demo.com"
                            className="rounded-xl border border-[color:var(--border)] px-3 py-2 text-base shadow-sm outline-none focus:border-[color:var(--accent)]"
                        />
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                        Password
                        <input
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="intern123"
                            className="rounded-xl border border-[color:var(--border)] px-3 py-2 text-base shadow-sm outline-none focus:border-[color:var(--accent)]"
                        />
                    </label>
                    <div className="flex items-center justify-between text-sm text-zinc-600">
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(event) => setRememberMe(event.target.checked)}
                                className="h-4 w-4 accent-[color:var(--accent)]"
                            />
                            Remember me
                        </label>
                        <span className="text-xs">Use the demo credentials.</span>
                    </div>
                    {error ? <p className="text-sm text-[color:var(--danger)]">{error}</p> : null}
                    <button
                        type="submit"
                        className="rounded-full bg-[color:var(--accent)] px-5 py-2 text-sm font-semibold text-white hover:bg-[color:var(--accent-strong)]"
                    >
                        Sign in
                    </button>
                </form>
            </div>
            <AlertModal
                open={errorModalOpen}
                title="Access denied"
                description={errorModalMessage}
                buttonLabel="Try again"
                onClose={() => setErrorModalOpen(false)}
            />
        </div>
    );
}
