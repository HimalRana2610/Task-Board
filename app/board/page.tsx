"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/useAuth";
import { useBoard } from "../../hooks/useBoard";
import { BoardColumn } from "../../components/BoardColumn";
import { TaskFormModal } from "../../components/TaskFormModal";
import { ActionFeed } from "../../components/ActionFeed";
import { AppHeader } from "../../components/AppHeader";
import { ConfirmModal } from "../../components/ConfirmModal";
import type { ColumnId, Priority, Task } from "../../lib/types";
import { columnLabels, sortTasksByDueDate, type SortDirection } from "../../lib/utils";

const columns: ColumnId[] = ["todo", "doing", "done"];

export default function BoardPage() {
    const router = useRouter();
    const { session, loading, logout } = useAuth();
    const { state, hydrated, actions, createTask, updateTask, deleteTask, moveTask, resetBoard } = useBoard();
    const [query, setQuery] = useState("");
    const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
    const [modalOpen, setModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [resetOpen, setResetOpen] = useState(false);

    useEffect(() => {
        if (!loading && !session) {
            router.replace("/login");
        }
    }, [loading, router, session]);

    const filteredTasks = useMemo(() => {
        const tasks = Object.values(state.tasks);

        const byQuery = query.trim().length
            ? tasks.filter((task) => task.title.toLowerCase().includes(query.trim().toLowerCase()))
            : tasks;

        const byPriority = priorityFilter === "all" ? byQuery : byQuery.filter((task) => task.priority === priorityFilter);

        return sortTasksByDueDate(byPriority, sortDirection);
    }, [priorityFilter, query, sortDirection, state.tasks]);

    const tasksByColumn = useMemo(() => {
        const grouped: Record<ColumnId, Task[]> = {
            todo: [],
            doing: [],
            done: [],
        };

        filteredTasks.forEach((task) => {
            grouped[task.status].push(task);
        });

        return grouped;
    }, [filteredTasks]);

    const handleCreate = () => {
        setEditingTask(null);
        setModalOpen(true);
    };

    const handleEdit = (task: Task) => {
        setEditingTask(task);
        setModalOpen(true);
    };

    const handleDelete = (taskId: string) => {
        deleteTask(taskId);
    };

    const handleSubmit = (draft: { title: string; description: string; priority: Priority; dueDate: string | null; tags: string[] }) => {
        if (editingTask) {
            updateTask(editingTask.id, draft);
        } else {
            createTask(draft, "todo");
        }
        setModalOpen(false);
    };

    const handleLogout = () => {
        logout();
        router.push("/login");
    };

    const handleReset = () => {
        setResetOpen(true);
    };

    const handleConfirmReset = () => {
        resetBoard();
        setResetOpen(false);
    };

    const handleCancelReset = () => {
        setResetOpen(false);
    };

    if (loading || !session) {
        return (
            <div className="flex min-h-screen items-center justify-center text-zinc-600">
                Checking session...
            </div>
        );
    }

    if (!hydrated) {
        return <div className="flex min-h-screen items-center justify-center text-zinc-600">Loading board...</div>;
    }

    return (
        <div className="min-h-screen px-4 py-8">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 stagger-children">
                <AppHeader
                    email={session?.email ?? "guest"}
                    onLogout={handleLogout}
                    onReset={handleReset}
                    onCreate={handleCreate}
                />
                <section className="grid gap-4 rounded-3xl border border-[color:var(--border)] bg-white p-6 shadow-sm md:grid-cols-3">
                    <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                        Search
                        <input
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search by title"
                            className="rounded-xl border border-[color:var(--border)] px-3 py-2 text-base shadow-sm outline-none focus:border-[color:var(--accent)]"
                        />
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                        Priority
                        <select
                            value={priorityFilter}
                            onChange={(event) => setPriorityFilter(event.target.value as Priority | "all")}
                            className="rounded-xl border border-[color:var(--border)] px-3 py-2 text-base shadow-sm outline-none focus:border-[color:var(--accent)]"
                        >
                            <option value="all">All</option>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </label>
                    <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                        Sort by due date
                        <select
                            value={sortDirection}
                            onChange={(event) => setSortDirection(event.target.value as SortDirection)}
                            className="rounded-xl border border-[color:var(--border)] px-3 py-2 text-base shadow-sm outline-none focus:border-[color:var(--accent)]"
                        >
                            <option value="asc">Soonest first</option>
                            <option value="desc">Latest first</option>
                        </select>
                    </label>
                </section>
                <section className="grid gap-4 lg:grid-cols-[1fr_1fr_1fr_320px]">
                    <div className="grid gap-4 lg:col-span-3 lg:grid-cols-3">
                        {columns.map((columnId) => (
                            <BoardColumn
                                key={columnId}
                                id={columnId}
                                title={columnLabels[columnId]}
                                tasks={tasksByColumn[columnId]}
                                onDropTask={moveTask}
                                onEditTask={handleEdit}
                                onDeleteTask={handleDelete}
                            />
                        ))}
                    </div>
                    <ActionFeed actions={actions} />
                </section>
            </div>
            <TaskFormModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                onSubmit={handleSubmit}
                task={editingTask}
            />
            <ConfirmModal
                open={resetOpen}
                title="Reset the board?"
                description="This clears every task and action. You cannot undo this reset."
                confirmLabel="Yes, reset"
                cancelLabel="Keep board"
                onConfirm={handleConfirmReset}
                onCancel={handleCancelReset}
            />
        </div>
    );
}
