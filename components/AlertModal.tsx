"use client";

type AlertModalProps = {
    open: boolean;
    title: string;
    description: string;
    buttonLabel?: string;
    onClose: () => void;
};

export const AlertModal = ({
    open,
    title,
    description,
    buttonLabel = "Got it",
    onClose,
}: AlertModalProps) => {
    if (!open) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-8"
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
            role="alertdialog"
            aria-modal="true"
        >
            <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg animate-fade-up">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--surface-muted)] text-[color:var(--danger)]">
                        !
                    </div>
                    <div>
                        <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
                        <p className="mt-2 text-sm text-zinc-600">{description}</p>
                    </div>
                </div>
                <div className="mt-6 flex justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full bg-[color:var(--danger)] px-5 py-2 text-sm font-semibold text-white hover:brightness-95"
                    >
                        {buttonLabel}
                    </button>
                </div>
            </div>
        </div>
    );
};
