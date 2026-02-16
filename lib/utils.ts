import type { ColumnId, Task } from "./types";

export const columnLabels: Record<ColumnId, string> = {
    todo: "Todo",
    doing: "Doing",
    done: "Done",
};

export type SortDirection = "asc" | "desc";

export const createId = (): string => {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
        return crypto.randomUUID();
    }

    return `id_${Date.now()}_${Math.random().toString(16).slice(2)}`;
};

export const normalizeTags = (tags: string[]): string[] => {
    const trimmed = tags
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);

    return Array.from(new Set(trimmed));
};

export const sortTasksByDueDate = (
    tasks: Task[],
    direction: SortDirection
): Task[] => {
    const multiplier = direction === "asc" ? 1 : -1;

    return [...tasks].sort((left, right) => {
        const leftValue = left.dueDate ? Date.parse(left.dueDate) : Number.POSITIVE_INFINITY;
        const rightValue = right.dueDate ? Date.parse(right.dueDate) : Number.POSITIVE_INFINITY;

        if (leftValue === Number.POSITIVE_INFINITY && rightValue === Number.POSITIVE_INFINITY) {
            return left.title.localeCompare(right.title);
        }

        if (leftValue === Number.POSITIVE_INFINITY) {
            return 1;
        }

        if (rightValue === Number.POSITIVE_INFINITY) {
            return -1;
        }

        if (leftValue === rightValue) {
            return left.title.localeCompare(right.title);
        }

        return (leftValue - rightValue) * multiplier;
    });
};
