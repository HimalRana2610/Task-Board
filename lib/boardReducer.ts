import type { BoardState, ActionItem, Task, ColumnId } from "./types";
import { columnLabels, createId } from "./utils";

export type BoardAction =
    | { type: "HYDRATE"; payload: BoardState }
    | { type: "CREATE_TASK"; payload: Task }
    | { type: "UPDATE_TASK"; payload: Task }
    | { type: "DELETE_TASK"; payload: { id: string } }
    | { type: "MOVE_TASK"; payload: { id: string; status: ColumnId } }
    | { type: "RESET_BOARD" };

export const emptyBoardState: BoardState = {
    tasks: {},
    actions: [],
};

const MAX_ACTIONS = 8;

const buildAction = (type: ActionItem["type"], task: Task, detail: string): ActionItem => ({
    id: createId(),
    type,
    taskId: task.id,
    timestamp: new Date().toISOString(),
    detail,
});

const appendAction = (state: BoardState, item: ActionItem): ActionItem[] => {
    return [item, ...state.actions].slice(0, MAX_ACTIONS);
};

export const boardReducer = (state: BoardState, action: BoardAction): BoardState => {
    switch (action.type) {
        case "HYDRATE": {
            return {
                tasks: action.payload.tasks,
                actions: action.payload.actions,
            };
        }
        case "CREATE_TASK": {
            const task = action.payload;
            return {
                tasks: {
                    ...state.tasks,
                    [task.id]: task,
                },
                actions: appendAction(
                    state,
                    buildAction("created", task, `Task created: ${task.title}`)
                ),
            };
        }
        case "UPDATE_TASK": {
            const task = action.payload;
            if (!state.tasks[task.id]) {
                return state;
            }

            return {
                tasks: {
                    ...state.tasks,
                    [task.id]: task,
                },
                actions: appendAction(
                    state,
                    buildAction("edited", task, `Task edited: ${task.title}`)
                ),
            };
        }
        case "DELETE_TASK": {
            const task = state.tasks[action.payload.id];
            if (!task) {
                return state;
            }

            const nextTasks = { ...state.tasks };
            delete nextTasks[action.payload.id];

            return {
                tasks: nextTasks,
                actions: appendAction(
                    state,
                    buildAction("deleted", task, `Task deleted: ${task.title}`)
                ),
            };
        }
        case "MOVE_TASK": {
            const task = state.tasks[action.payload.id];
            if (!task || task.status === action.payload.status) {
                return state;
            }

            const updated = {
                ...task,
                status: action.payload.status,
            };

            const detail = `Task moved: ${task.title} -> ${columnLabels[action.payload.status]}`;

            return {
                tasks: {
                    ...state.tasks,
                    [updated.id]: updated,
                },
                actions: appendAction(state, buildAction("moved", updated, detail)),
            };
        }
        case "RESET_BOARD": {
            return emptyBoardState;
        }
        default:
            return state;
    }
};
