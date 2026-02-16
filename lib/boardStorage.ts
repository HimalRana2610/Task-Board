import type { BoardState, Task, Priority, ColumnId, ActionItem, ActionType } from "./types";
import { emptyBoardState } from "./boardReducer";

const STORAGE_KEY = "taskboard.board";

const isBrowser = () => typeof window !== "undefined";

const isValidPriority = (value: unknown): value is Priority =>
    value === "low" || value === "medium" || value === "high";

const isValidColumn = (value: unknown): value is ColumnId =>
    value === "todo" || value === "doing" || value === "done";

const isValidActionType = (value: unknown): value is ActionType =>
    value === "created" || value === "edited" || value === "moved" || value === "deleted";

const safeString = (value: unknown, fallback = ""): string =>
    typeof value === "string" ? value : fallback;

const coerceTask = (input: Task): Task | null => {
    if (!input || typeof input !== "object") {
        return null;
    }

    if (typeof input.id !== "string" || typeof input.title !== "string") {
        return null;
    }

    return {
        id: input.id,
        title: input.title,
        description: safeString(input.description),
        priority: isValidPriority(input.priority) ? input.priority : "medium",
        dueDate: input.dueDate ? safeString(input.dueDate) : null,
        tags: Array.isArray(input.tags) ? input.tags.map((tag) => safeString(tag)).filter(Boolean) : [],
        createdAt: safeString(input.createdAt, new Date().toISOString()),
        status: isValidColumn(input.status) ? input.status : "todo",
    };
};

const coerceAction = (input: ActionItem): ActionItem | null => {
    if (!input || typeof input !== "object") {
        return null;
    }

    if (typeof input.id !== "string" || typeof input.detail !== "string") {
        return null;
    }

    if (!isValidActionType(input.type)) {
        return null;
    }

    return {
        id: input.id,
        type: input.type,
        taskId: safeString(input.taskId),
        timestamp: safeString(input.timestamp, new Date().toISOString()),
        detail: safeString(input.detail),
    };
};

export const loadBoardState = (): BoardState => {
    if (!isBrowser()) {
        return emptyBoardState;
    }

    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return emptyBoardState;
        }

        const parsed = JSON.parse(raw) as {
            tasks?: Task[] | Record<string, Task>;
            actions?: ActionItem[];
        };

        const taskList = Array.isArray(parsed.tasks)
            ? parsed.tasks
            : parsed.tasks && typeof parsed.tasks === "object"
                ? Object.values(parsed.tasks)
                : [];

        const tasks = taskList.reduce<Record<string, Task>>((accumulator, task) => {
            const coerced = coerceTask(task);
            if (coerced) {
                accumulator[coerced.id] = coerced;
            }
            return accumulator;
        }, {});

        const actions = Array.isArray(parsed.actions)
            ? parsed.actions
                .map((action) => coerceAction(action))
                .filter((action): action is ActionItem => Boolean(action))
            : [];

        return {
            tasks,
            actions,
        };
    } catch (error) {
        return emptyBoardState;
    }
};

export const saveBoardState = (state: BoardState): void => {
    if (!isBrowser()) {
        return;
    }

    const payload = {
        tasks: Object.values(state.tasks),
        actions: state.actions,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
};

export const clearBoardState = (): void => {
    if (!isBrowser()) {
        return;
    }

    localStorage.removeItem(STORAGE_KEY);
};
