import { X, CheckCircle, AlertCircle } from "lucide-react";
import { useEffect } from "react";

interface ConfirmDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    type?: "confirm" | "success" | "error";
}

export default function ConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    type = "confirm"
}: ConfirmDialogProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={handleBackdropClick}
        >
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in">
                {/* Header */}
                <div className={`p-6 ${type === "success" ? "bg-green-50" : type === "error" ? "bg-red-50" : "bg-brand-50"}`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {type === "success" && (
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            )}
                            {type === "error" && (
                                <AlertCircle className="w-8 h-8 text-red-600" />
                            )}
                            {type === "confirm" && (
                                <AlertCircle className="w-8 h-8 text-brand-600" />
                            )}
                            <h2 className={`text-xl font-bold ${type === "success" ? "text-green-900" : type === "error" ? "text-red-900" : "text-brand-900"}`}>
                                {title}
                            </h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <p className="text-gray-700 leading-relaxed">{message}</p>
                </div>

                {/* Actions */}
                <div className="p-6 bg-gray-50 flex gap-3 justify-end">
                    {type === "confirm" && (
                        <>
                            <button
                                onClick={onClose}
                                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium"
                            >
                                {cancelText}
                            </button>
                            <button
                                onClick={onConfirm}
                                className="px-6 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-medium"
                            >
                                {confirmText}
                            </button>
                        </>
                    )}
                    {type === "success" && (
                        <button
                            onClick={onConfirm}
                            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                        >
                            {confirmText}
                        </button>
                    )}
                    {type === "error" && (
                        <button
                            onClick={onClose}
                            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                        >
                            Close
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
