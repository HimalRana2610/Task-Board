"use client";

type AppHeaderProps = {
    email: string;
    onLogout: () => void;
    onReset: () => void;
    onCreate: () => void;
};

export const AppHeader = ({ email, onLogout, onReset, onCreate }: AppHeaderProps) => {
    return (
        <header className="flex flex-col gap-4 rounded-3xl border border-[color:var(--border)] bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    Task Board
                </p>
                <h1 className="text-3xl font-semibold text-foreground">Focus on what matters.</h1>
                <p className="mt-2 text-sm text-zinc-600">Signed in as {email}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={onCreate}
                    className="rounded-full bg-[color:var(--accent)] px-5 py-2 text-sm font-semibold text-white hover:bg-[color:var(--accent-strong)]"
                >
                    New task
                </button>
                <button
                    type="button"
                    onClick={onReset}
                    className="rounded-full border border-[color:var(--border)] px-4 py-2 text-sm font-semibold text-zinc-700 hover:border-[color:var(--danger)] hover:text-[color:var(--danger)]"
                >
                    Reset board
                </button>
                <button
                    type="button"
                    onClick={onLogout}
                    className="rounded-full border border-[color:var(--border)] px-4 py-2 text-sm font-semibold text-zinc-700 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                >
                    Logout
                </button>
            </div>
        </header>
    );
};
