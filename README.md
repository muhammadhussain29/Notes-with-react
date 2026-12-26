# Docs: notes in your browser

A small notes app. Notes are saved in the browser, so there is no account and no server.

**[Live demo](https://muhammadhussain29.github.io/Notes-with-react/)**

![A grid of notes with buttons to add, edit and delete](docs/screenshot.png)

## Features

- Add, read, edit and delete notes, or clear them all
- Notes stay after a reload, using `localStorage`
- Deleting asks for confirmation, and cancelling an edit leaves the note as it was
- Dialogs built on the browser's own `<dialog>`, with keyboard and Escape support
- Works on phones and desktops

## Built with

React 18, Vite, Tailwind CSS and React Icons.

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/muhammadhussain29/Notes-with-react.git
cd Notes-with-react
npm install
npm run dev
```

Vite prints the address, usually `http://localhost:5173/Notes-with-react/`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Serves the build |
| `npm run lint` | Runs ESLint |
| `npm run deploy` | Builds and publishes to GitHub Pages |

## Project structure

```
src/
├── hooks/useNotes.js   The notes, and saving them
├── components/         Header, list, card, viewer, editor and dialogs
├── App.jsx             Which dialog is open
└── index.css
```

Each note is stored as `{ id, heading, description, date }` under the `list` key.

## Author

[Muhammad Hussain](https://www.linkedin.com/in/muhammad-hussain-mughal-213069248/)
