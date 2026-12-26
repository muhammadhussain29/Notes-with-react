import { MdDelete, MdEdit } from "react-icons/md";

const ICON_BUTTON =
  "relative flex size-10 items-center justify-center rounded-lg text-xl text-slate-600 transition-colors hover:bg-slate-100";

export default function NoteCard({ note, onView, onEdit, onDelete }) {
  const title = note.heading || "Untitled";

  return (
    <li className="relative flex h-56 flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-700">
      <h2 className="truncate text-lg font-semibold">
        {/* The button covers the whole card. The edit and delete buttons sit above it. */}
        <button
          type="button"
          onClick={() => onView(note)}
          className="max-w-full truncate after:absolute after:inset-0 after:rounded-2xl"
        >
          {title}
        </button>
      </h2>
      <p className="mt-2 line-clamp-4 whitespace-pre-line break-words text-slate-600">{note.description}</p>
      <div className="mt-auto flex items-center justify-between pt-2">
        <p className="text-sm text-slate-600">{note.date}</p>
        <div className="-mr-2 flex">
          <button type="button" onClick={() => onEdit(note)} aria-label={`Edit ${title}`} className={`${ICON_BUTTON} hover:text-blue-700`}>
            <MdEdit aria-hidden />
          </button>
          <button type="button" onClick={() => onDelete(note)} aria-label={`Delete ${title}`} className={`${ICON_BUTTON} hover:text-red-700`}>
            <MdDelete aria-hidden />
          </button>
        </div>
      </div>
    </li>
  );
}
