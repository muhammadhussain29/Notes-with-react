import { MdAdd } from "react-icons/md";
import { SlDocs } from "react-icons/sl";

export default function Header({ count, onAdd, onClear }) {
  return (
    <header className="flex flex-wrap items-center gap-3 py-6">
      <h1 className="mr-auto flex items-center gap-2.5 text-2xl font-bold text-blue-700">
        <SlDocs aria-hidden />
        Docs
      </h1>
      {count > 0 ? (
        <button type="button" onClick={onClear} className="button-secondary">
          Clear all
        </button>
      ) : null}
      <button type="button" onClick={onAdd} className="button-primary">
        <MdAdd aria-hidden className="text-xl" />
        Add note
      </button>
    </header>
  );
}
