import Dialog from "./Dialog";

export default function ConfirmDialog({ title, message, action, onConfirm, onClose }) {
  return (
    <Dialog labelledBy="confirm-title" onClose={onClose} className="max-w-md">
      <h2 id="confirm-title" className="text-xl font-semibold">
        {title}
      </h2>
      <p className="mt-2 break-words text-slate-600">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" autoFocus onClick={onClose} className="button-secondary">
          Cancel
        </button>
        <button type="button" onClick={onConfirm} className="button-danger">
          {action}
        </button>
      </div>
    </Dialog>
  );
}
