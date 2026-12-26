import { useState } from "react";
import ConfirmDialog from "./components/ConfirmDialog";
import Header from "./components/Header";
import NoteEditor from "./components/NoteEditor";
import NoteList from "./components/NoteList";
import NoteViewer from "./components/NoteViewer";
import { useNotes } from "./hooks/useNotes";

const BLANK = { heading: "", description: "" };

export default function App() {
  const { notes, save, remove, clear } = useNotes();
  // One dialog is open at a time: { type: "view" | "edit" | "delete" | "clear", note }
  const [dialog, setDialog] = useState(null);

  const close = () => setDialog(null);
  const view = (note) => setDialog({ type: "view", note });
  const edit = (note) => setDialog({ type: "edit", note });
  const askToDelete = (note) => setDialog({ type: "delete", note });

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-12 sm:px-6">
      <Header count={notes.length} onAdd={() => edit(BLANK)} onClear={() => setDialog({ type: "clear" })} />

      <main>
        <NoteList notes={notes} onView={view} onEdit={edit} onDelete={askToDelete} onAdd={() => edit(BLANK)} />
      </main>

      {dialog?.type === "view" ? (
        <NoteViewer note={dialog.note} onEdit={edit} onDelete={askToDelete} onClose={close} />
      ) : null}
      {dialog?.type === "edit" ? (
        <NoteEditor
          note={dialog.note}
          onSave={(note) => {
            save(note);
            close();
          }}
          onClose={close}
        />
      ) : null}
      {dialog?.type === "delete" ? (
        <ConfirmDialog
          title="Delete this note?"
          message={`“${dialog.note.heading || "Untitled"}” will be gone for good.`}
          action="Delete note"
          onConfirm={() => {
            remove(dialog.note.id);
            close();
          }}
          onClose={close}
        />
      ) : null}
      {dialog?.type === "clear" ? (
        <ConfirmDialog
          title="Delete all notes?"
          message={`${notes.length === 1 ? "Your note" : `All ${notes.length} notes`} will be gone for good.`}
          action="Delete all"
          onConfirm={() => {
            clear();
            close();
          }}
          onClose={close}
        />
      ) : null}
    </div>
  );
}
