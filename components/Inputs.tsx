"use client";

import type { ComponentProps } from "react";

type FieldProps = {
    label: string;
    helperText?: string;
    error?: string;
};

export const TextInput = ({ label, helperText, error, ...props }: FieldProps & ComponentProps<"input">) => {
    return (
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            <span>{label}</span>
            <input
                {...props}
                className={`rounded-xl border px-3 py-2 text-base shadow-sm outline-none transition ${error ? "border-[color:var(--danger)]" : "border-[color:var(--border)]"
                    } bg-[color:var(--surface)] focus:border-[color:var(--accent)]`}
            />
            {helperText ? <span className="text-xs text-zinc-500">{helperText}</span> : null}
            {error ? <span className="text-xs text-[color:var(--danger)]">{error}</span> : null}
        </label>
    );
};

export const TextArea = ({ label, helperText, error, ...props }: FieldProps & ComponentProps<"textarea">) => {
    return (
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            <span>{label}</span>
            <textarea
                {...props}
                className={`min-h-[110px] rounded-xl border px-3 py-2 text-base shadow-sm outline-none transition ${error ? "border-[color:var(--danger)]" : "border-[color:var(--border)]"
                    } bg-[color:var(--surface)] focus:border-[color:var(--accent)]`}
            />
            {helperText ? <span className="text-xs text-zinc-500">{helperText}</span> : null}
            {error ? <span className="text-xs text-[color:var(--danger)]">{error}</span> : null}
        </label>
    );
};

export const SelectField = ({ label, helperText, error, children, ...props }: FieldProps & ComponentProps<"select">) => {
    return (
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            <span>{label}</span>
            <select
                {...props}
                className={`rounded-xl border px-3 py-2 text-base shadow-sm outline-none transition ${error ? "border-[color:var(--danger)]" : "border-[color:var(--border)]"
                    } bg-[color:var(--surface)] focus:border-[color:var(--accent)]`}
            >
                {children}
            </select>
            {helperText ? <span className="text-xs text-zinc-500">{helperText}</span> : null}
            {error ? <span className="text-xs text-[color:var(--danger)]">{error}</span> : null}
        </label>
    );
};
