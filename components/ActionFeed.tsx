"use client";

import type { ActionItem } from "../lib/types";

type ActionFeedProps = {
    actions: ActionItem[];
};

export const ActionFeed = ({ actions }: ActionFeedProps) => {
    return (
        <section className="rounded-3xl border border-[color:var(--border)] bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-foreground">Latest actions</h3>
            <div className="mt-4 flex flex-col gap-3">
                {actions.length === 0 ? (
                    <p className="text-sm text-zinc-500">No actions yet. Start by adding a task.</p>
                ) : null}
                {actions.map((action) => (
                    <div key={action.id} className="flex items-start justify-between gap-3 text-sm">
                        <div className="text-zinc-700">{action.detail}</div>
                        <span className="text-xs text-zinc-500">
                            {new Date(action.timestamp).toLocaleTimeString()}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
};
