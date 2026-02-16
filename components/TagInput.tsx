"use client";

import { useCallback, useState } from "react";
import type { KeyboardEventHandler } from "react";

type TagInputProps = {
    label: string;
    value: string[];
    onChange: (next: string[]) => void;
    helperText?: string;
};

export const TagInput = ({ label, value, onChange, helperText }: TagInputProps) => {
    const [draft, setDraft] = useState("");

    const addTags = useCallback(
        (raw: string) => {
            const pieces = raw
                .split(",")
                .map((tag) => tag.trim())
                .filter((tag) => tag.length > 0);

            if (pieces.length === 0) {
                return;
            }

            const next = Array.from(new Set([...value, ...pieces]));
            onChange(next);
        },
        [onChange, value]
    );

    const handleBlur = () => {
        addTags(draft);
        setDraft("");
    };

    const handleKeyDown: KeyboardEventHandler<HTMLInputElement> = (event) => {
        if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            addTags(draft);
            setDraft("");
        }
    };

    const handleRemove = (tag: string) => {
        onChange(value.filter((item) => item !== tag));
    };

    return (
        <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            <span>{label}</span>
            <div className="flex flex-wrap gap-2 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2">
                {value.map((tag) => (
                    <span
                        key={tag}
                        className="flex items-center gap-2 rounded-full bg-[color:var(--surface-muted)] px-3 py-1 text-xs"
                    >
                        {tag}
                        <button
                            type="button"
                            onClick={() => handleRemove(tag)}
                            className="text-xs text-zinc-600 hover:text-[color:var(--danger)]"
                            aria-label={`Remove ${tag}`}
                        >
                            x
                        </button>
                    </span>
                ))}
                <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    placeholder="Add tags"
                    className="min-w-[120px] flex-1 bg-transparent text-sm outline-none"
                />
            </div>
            {helperText ? <span className="text-xs text-zinc-500">{helperText}</span> : null}
        </label>
    );
};
