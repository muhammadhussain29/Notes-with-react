import { useEffect, useState } from "react";

// The first version of the app used this key, so notes saved with it are still found.
const STORAGE_KEY = "list";

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

/** For example "9-Aug-2026". */
function today() {
  const now = new Date();
  return `${now.getDate()}-${now.toLocaleString("en", { month: "short" })}-${now.getFullYear()}`;
}

/** The notes, kept in localStorage. */
export function useNotes() {
  const [notes, setNotes] = useState(read);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Storage can be blocked or full. The notes then last until the tab closes.
    }
  }, [notes]);

  /** Adds a note, or replaces the one with the same id. */
  const save = ({ id, heading, description }) => {
    const note = { id: id ?? crypto.randomUUID(), heading, description, date: today() };
    setNotes((all) => (id ? all.map((old) => (old.id === id ? note : old)) : [...all, note]));
  };

  const remove = (id) => setNotes((all) => all.filter((note) => note.id !== id));
  const clear = () => setNotes([]);

  return { notes, save, remove, clear };
}
