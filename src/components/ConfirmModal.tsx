import Button from "./Button";

type ConfirmModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
};

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
}: ConfirmModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 animate-in fade-in zoom0-in-95 duration-200">
                <h3 className="text-xl font-bold text-[#141413] mb-2">
                    {title}
                </h3>
                <p className="text-[#6B7280] mb-6">{message}</p>

                <div className="flex justify-end gap-2">
                    <Button variant="ghost" className="border border-[#141413]" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button
                        variant="danger"
                        className="bg-red-400"
                        onClick={onConfirm}
                    >
                        Yes, delete it
                    </Button>
                </div>
            </div>
        </div>
    );
}
