"use client";

type ConfirmModalProps = {
    open: boolean;
    title: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
};

export const ConfirmModal = ({
    open,
    title,
    description,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    onConfirm,
    onCancel,
}: ConfirmModalProps) => {
    if (!open) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-8"
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onCancel();
                }
            }}
            role="dialog"
            aria-modal="true"
        >
            <div className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-lg animate-fade-up">
                <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
                <p className="mt-3 text-sm text-zinc-600">{description}</p>
                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-full border border-[color:var(--border)] px-4 py-2 text-sm font-semibold text-zinc-600 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                    >
                        {cancelLabel}
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="rounded-full bg-[color:var(--danger)] px-5 py-2 text-sm font-semibold text-white hover:brightness-95"
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
};
