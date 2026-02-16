"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { Task, TaskDraft, Priority } from "../lib/types";
import { SelectField, TextArea, TextInput } from "./Inputs";
import { TagInput } from "./TagInput";

const defaultDraft: TaskDraft = {
    title: "",
    description: "",
    priority: "medium",
    dueDate: null,
    tags: [],
};

type TaskFormModalProps = {
    open: boolean;
    onClose: () => void;
    onSubmit: (draft: TaskDraft) => void;
    task?: Task | null;
};

export const TaskFormModal = ({ open, onClose, onSubmit, task }: TaskFormModalProps) => {
    const [draft, setDraft] = useState<TaskDraft>(defaultDraft);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!open) {
            return;
        }

        if (task) {
            setDraft({
                title: task.title,
                description: task.description,
                priority: task.priority,
                dueDate: task.dueDate,
                tags: task.tags,
            });
            setError(null);
            return;
        }

        setDraft(defaultDraft);
        setError(null);
    }, [open, task]);

    const titleLabel = useMemo(() => (task ? "Edit task" : "New task"), [task]);

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        if (!draft.title.trim()) {
            setError("Title is required.");
            return;
        }

        setError(null);
        onSubmit({
            ...draft,
            title: draft.title.trim(),
            description: draft.description.trim(),
            dueDate: draft.dueDate ? draft.dueDate : null,
        });
    };

    if (!open) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-8"
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-lg">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold text-foreground">{titleLabel}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-semibold text-zinc-600 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                    >
                        Close
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
                    <TextInput
                        label="Title"
                        name="title"
                        value={draft.title}
                        onChange={(event) => setDraft((prev) => ({ ...prev, title: event.target.value }))}
                        error={error || undefined}
                        placeholder="Task title"
                    />
                    <SelectField
                        label="Priority"
                        value={draft.priority}
                        onChange={(event) =>
                            setDraft((prev) => ({ ...prev, priority: event.target.value as Priority }))
                        }
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </SelectField>
                    <div className="md:col-span-2">
                        <TextArea
                            label="Description"
                            name="description"
                            value={draft.description}
                            onChange={(event) => setDraft((prev) => ({ ...prev, description: event.target.value }))}
                            placeholder="Optional details"
                        />
                    </div>
                    <TextInput
                        label="Due date"
                        type="date"
                        value={draft.dueDate ?? ""}
                        onChange={(event) =>
                            setDraft((prev) => ({
                                ...prev,
                                dueDate: event.target.value ? event.target.value : null,
                            }))
                        }
                    />
                    <TagInput
                        label="Tags"
                        value={draft.tags}
                        onChange={(next) => setDraft((prev) => ({ ...prev, tags: next }))}
                        helperText="Press Enter or comma to add"
                    />
                    {error ? <p className="text-sm text-[color:var(--danger)]">{error}</p> : null}
                    <div className="md:col-span-2 flex items-center justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-full border border-[color:var(--border)] px-4 py-2 text-sm font-semibold text-zinc-600 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-full bg-[color:var(--accent)] px-5 py-2 text-sm font-semibold text-white hover:bg-[color:var(--accent-strong)]"
                        >
                            {task ? "Save changes" : "Create task"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
