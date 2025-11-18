"use client";
import { useCallback, useEffect, useRef } from "react";
import { DialogCloseIcon } from "../assets/icons/dialog-close-icon";

interface CustomDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
}

export const CustomDialog: React.FC<CustomDialogProps> = (props) => {
  const { open, onOpenChange, title, children } = props;

  const dialogRef = useRef<any>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    },
    [onOpenChange]
  );

  useEffect(() => {
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      dialogRef.current?.focus();
    } else {
      document.removeEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, handleKeyDown]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#00000033] backdrop-blur-[18px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      tabIndex={-1}
      ref={dialogRef}
    >
      <div
        className="relative w-full max-w-[500px] mx-3 rounded-[20px] bg-white px-6 pt-6 pb-2 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <h2
            id="dialog-title"
            className="md:text-[24px] text-[20px] text-[#242B3A] font-normal text-center pt-3"
          >
            {title}
          </h2>
          <button
            type="button"
            className="absolute right-0 top-0"
            onClick={() => onOpenChange(false)}
            aria-label="Close"
          >
            <DialogCloseIcon />
          </button>
        </div>
        <div className="py-4">{children}</div>
      </div>
    </div>
  );
};
