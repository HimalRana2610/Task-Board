"use client";

import type { DragEventHandler } from "react";
import type { Task } from "../lib/types";

type TaskCardProps = {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
};

const priorityStyles: Record<Task["priority"], string> = {
    low: "bg-emerald-100 text-emerald-800",
    medium: "bg-amber-100 text-amber-800",
    high: "bg-rose-100 text-rose-800",
};

export const TaskCard = ({ task, onEdit, onDelete }: TaskCardProps) => {
    const handleDragStart: DragEventHandler<HTMLDivElement> = (event) => {
        event.dataTransfer.setData("text/plain", task.id);
        event.dataTransfer.effectAllowed = "move";
    };

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            className="flex flex-col gap-3 rounded-2xl border border-[color:var(--border)] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
            <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-foreground">{task.title}</h3>
                <span className={`rounded-full px-2 py-1 text-xs font-semibold ${priorityStyles[task.priority]}`}>
                    {task.priority}
                </span>
            </div>
            {task.description ? <p className="text-sm text-zinc-600">{task.description}</p> : null}
            <div className="flex flex-wrap gap-2 text-xs text-zinc-500">
                <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
                {task.dueDate ? <span>Due: {task.dueDate}</span> : <span>No due date</span>}
            </div>
            {task.tags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                    {task.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full bg-[color:var(--surface-muted)] px-2 py-1 text-xs text-zinc-700"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            ) : null}
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={() => onEdit(task)}
                    className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-semibold text-zinc-700 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                >
                    Edit
                </button>
                <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-semibold text-zinc-700 hover:border-[color:var(--danger)] hover:text-[color:var(--danger)]"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};
