import NoteCard from "./NoteCard";

export default function NoteList({ notes, onView, onEdit, onDelete, onAdd }) {
  if (notes.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-400 px-6 py-20 text-center">
        <h2 className="text-xl font-semibold">No notes yet</h2>
        <p className="mt-2 text-slate-600">Notes are saved in this browser. Nothing is sent to a server.</p>
        <button type="button" onClick={onAdd} className="button-primary mt-6">
          Write your first note
        </button>
      </div>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onView={onView} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}
