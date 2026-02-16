"use client";

import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import { boardReducer, emptyBoardState } from "../lib/boardReducer";
import { clearBoardState, loadBoardState, saveBoardState } from "../lib/boardStorage";
import type { BoardState, ColumnId, Task, TaskDraft } from "../lib/types";
import { createId, normalizeTags } from "../lib/utils";

export const useBoard = () => {
    const [state, dispatch] = useReducer(boardReducer, emptyBoardState);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const stored = loadBoardState();
        dispatch({ type: "HYDRATE", payload: stored });
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!hydrated) {
            return;
        }

        saveBoardState(state);
    }, [state, hydrated]);

    const createTask = useCallback((draft: TaskDraft, status: ColumnId) => {
        const now = new Date().toISOString();
        const task: Task = {
            id: createId(),
            title: draft.title.trim(),
            description: draft.description.trim(),
            priority: draft.priority,
            dueDate: draft.dueDate,
            tags: normalizeTags(draft.tags),
            createdAt: now,
            status,
        };

        dispatch({ type: "CREATE_TASK", payload: task });
    }, []);

    const updateTask = useCallback(
        (id: string, draft: TaskDraft) => {
            const existing = state.tasks[id];
            if (!existing) {
                return;
            }

            const updated: Task = {
                ...existing,
                title: draft.title.trim(),
                description: draft.description.trim(),
                priority: draft.priority,
                dueDate: draft.dueDate,
                tags: normalizeTags(draft.tags),
            };

            dispatch({ type: "UPDATE_TASK", payload: updated });
        },
        [state.tasks]
    );

    const deleteTask = useCallback((id: string) => {
        dispatch({ type: "DELETE_TASK", payload: { id } });
    }, []);

    const moveTask = useCallback((id: string, status: ColumnId) => {
        dispatch({ type: "MOVE_TASK", payload: { id, status } });
    }, []);

    const resetBoard = useCallback(() => {
        clearBoardState();
        dispatch({ type: "RESET_BOARD" });
    }, []);

    const actions = useMemo(() => state.actions, [state.actions]);

    return {
        state: state as BoardState,
        hydrated,
        actions,
        createTask,
        updateTask,
        deleteTask,
        moveTask,
        resetBoard,
    };
};
