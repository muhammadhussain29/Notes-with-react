import Dialog from "./Dialog";

export default function NoteViewer({ note, onEdit, onDelete, onClose }) {
  return (
    <Dialog labelledBy="note-title" onClose={onClose} className="max-w-2xl">
      <h2 id="note-title" className="break-words text-2xl font-semibold">
        {note.heading || "Untitled"}
      </h2>
      <p className="mt-1 text-sm text-slate-600">{note.date}</p>
      <p className="mt-5 max-h-[50vh] overflow-y-auto whitespace-pre-line break-words leading-relaxed">
        {note.description || "This note has no text."}
      </p>
      <div className="mt-7 flex flex-wrap justify-end gap-3">
        <button type="button" onClick={() => onDelete(note)} className="button mr-auto text-red-700 hover:bg-red-50">
          Delete
        </button>
        <button type="button" onClick={() => onEdit(note)} className="button-secondary">
          Edit
        </button>
        <button type="button" autoFocus onClick={onClose} className="button-primary">
          Close
        </button>
      </div>
    </Dialog>
  );
}
