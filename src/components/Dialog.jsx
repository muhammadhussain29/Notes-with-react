import { useEffect, useRef } from "react";

/** A modal built on the browser's own dialog, which handles focus, Escape and the page behind it. */
export default function Dialog({ labelledBy, onClose, className = "", children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className={`w-[calc(100%-2rem)] rounded-2xl bg-white p-5 text-slate-900 shadow-xl sm:p-7 ${className}`}
    >
      {children}
    </dialog>
  );
}
