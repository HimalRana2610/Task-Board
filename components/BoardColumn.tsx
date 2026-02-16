"use client";

import { useState } from "react";
import type { DragEventHandler } from "react";
import type { ColumnId, Task } from "../lib/types";
import { TaskCard } from "./TaskCard";

type BoardColumnProps = {
    id: ColumnId;
    title: string;
    tasks: Task[];
    onDropTask: (taskId: string, status: ColumnId) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (taskId: string) => void;
};

export const BoardColumn = ({
    id,
    title,
    tasks,
    onDropTask,
    onEditTask,
    onDeleteTask,
}: BoardColumnProps) => {
    const [isOver, setIsOver] = useState(false);

    const handleDragOver: DragEventHandler<HTMLDivElement> = (event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        setIsOver(true);
    };

    const handleDragLeave = () => {
        setIsOver(false);
    };

    const handleDrop: DragEventHandler<HTMLDivElement> = (event) => {
        event.preventDefault();
        const taskId = event.dataTransfer.getData("text/plain");
        setIsOver(false);
        if (taskId) {
            onDropTask(taskId, id);
        }
    };

    return (
        <section
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`flex min-h-[360px] flex-col gap-4 rounded-3xl border border-dashed p-4 transition ${isOver ? "border-[color:var(--accent)] bg-[color:var(--surface-muted)]" : "border-[color:var(--border)]"
                }`}
        >
            <header className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">{title}</h2>
                <span className="rounded-full bg-[color:var(--surface-muted)] px-3 py-1 text-xs font-semibold text-zinc-600">
                    {tasks.length}
                </span>
            </header>
            <div className="flex flex-col gap-3">
                {tasks.length === 0 ? (
                    <p className="text-sm text-zinc-500">Drop tasks here or create a new one.</p>
                ) : null}
                {tasks.map((task) => (
                    <TaskCard key={task.id} task={task} onEdit={onEditTask} onDelete={onDeleteTask} />
                ))}
            </div>
        </section>
    );
};
