import { useState } from "react";
import Dialog from "./Dialog";

export default function NoteEditor({ note, onSave, onClose }) {
  const [heading, setHeading] = useState(note.heading);
  const [description, setDescription] = useState(note.description);
  const [error, setError] = useState("");

  const onSubmit = (event) => {
    event.preventDefault();
    if (!heading.trim() && !description.trim()) {
      setError("Write a title or some text first.");
      return;
    }
    onSave({ id: note.id, heading: heading.trim(), description: description.trim() });
  };

  return (
    <Dialog labelledBy="editor-title" onClose={onClose} className="max-w-2xl">
      <h2 id="editor-title" className="text-xl font-semibold">
        {note.id ? "Edit note" : "New note"}
      </h2>
      <form onSubmit={onSubmit} className="mt-5 space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Title</span>
          <input autoFocus type="text" value={heading} onChange={(event) => setHeading(event.target.value)} className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Text</span>
          <textarea
            rows={8}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className="field block resize-y"
          />
        </label>
        <p role="alert" className="text-sm text-red-700 empty:hidden">
          {error}
        </p>
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="button-secondary">
            Cancel
          </button>
          <button type="submit" className="button-primary">
            Save note
          </button>
        </div>
      </form>
    </Dialog>
  );
}
