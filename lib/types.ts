export type ColumnId = "todo" | "doing" | "done";
export type Priority = "low" | "medium" | "high";

export type Task = {
    id: string;
    title: string;
    description: string;
    priority: Priority;
    dueDate: string | null;
    tags: string[];
    createdAt: string;
    status: ColumnId;
};

export type TaskDraft = {
    title: string;
    description: string;
    priority: Priority;
    dueDate: string | null;
    tags: string[];
};

export type ActionType = "created" | "edited" | "moved" | "deleted";

export type ActionItem = {
    id: string;
    type: ActionType;
    taskId: string;
    timestamp: string;
    detail: string;
};

export type BoardState = {
    tasks: Record<string, Task>;
    actions: ActionItem[];
};
