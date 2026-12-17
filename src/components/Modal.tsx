import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

/** Native <dialog>: focus trapping, Escape and inert background come for free. */
const Modal = ({ title, onClose, children }: ModalProps) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="panel m-auto max-h-[88vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto p-0 text-left text-gray-300 shadow-2xl backdrop:bg-black/80"
    >
      <div className="p-6 sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-6">
          <h3 className="text-2xl font-bold sm:text-3xl">{title}</h3>
          <button onClick={onClose} className="icon-btn shrink-0" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </dialog>,
    document.body,
  );
};

export default Modal;
