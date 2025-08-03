import { useEffect } from "react";
import { cn } from "../../utils/helper";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Modal({ isOpen, onClose, title, children, className}: ModalProps){

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={cn("fixed inset-0 z-50 flex items-center justify-center bg-black/50", className)}
      onClick={onClose} 
    >
      <div
        className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 relative animate-fade-in-up"
        onClick={(e) => e.stopPropagation()} // Prevent modal click from bubbling
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-500 hover:text-zinc-700"
        >
          ✕
        </button>

        {title && (
          <h2 className="text-lg font-semibold mb-4">
            {title}
          </h2>
        )}

        <div className="">{children}</div>
      </div>
    </div>
  );
};