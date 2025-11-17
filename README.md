# Notes App (React)

A simple, elegant note-taking app built with React and Tailwind CSS. Create, edit, categorize, and delete notes — all stored locally in your browser via `localStorage`.

## Features

- Create and edit notes with title, description, and category
- Categorize notes and filter by category from the sidebar
- Delete notes with a confirmation modal
- Duplicate title handling: duplicate titles are suffixed automatically
- Responsive UI built with Tailwind CSS
- Persistent storage using `localStorage` (no backend required)

## Tech Stack

- React 18
- Vite (dev server & build)
- Tailwind CSS for styling

## Quick Start (Windows / PowerShell)

Ensure you have Node.js and npm installed.

1. Install dependencies

```powershell
npm install
```

2. Start the dev server

```powershell
npm run dev
```

The app should open at `http://localhost:5173` (or the port Vite reports).

## Available Scripts

- `npm run dev` - start development server
- `npm run build` - build for production
- `npm run preview` - preview production build

## Project Structure

```
README.md
index.html
package.json
src/
  App.jsx                # main application file
  main.jsx               # app entry
  index.css              # global styles (Tailwind)
  constants.js           # categories, initial notes, storage key
  components/
    Header.jsx
    Sidebar.jsx
    NoteCard.jsx
    NoteModal.jsx
    DeleteModal.jsx
  utils/
    format.js            # date formatting
    storage.js           # helpers for saving/loading localStorage
```

Key files:
- `src/constants.js` contains `CATEGORIES` and `INITIAL_NOTES` used on first load.
- `src/utils/storage.js` reads/writes notes to `localStorage` using `STORAGE_KEY`.

## Usage Notes

- Notes are persisted in the browser's `localStorage`. Clearing site data or using a different browser/device will not retain your notes.
- When saving a note with a title that already exists in the same category, the app will append a numeric suffix to avoid collisions (e.g., `Note Title (2)`).

## Customization

- To change categories, edit `src/constants.js` (the `CATEGORIES` array).
- Tailwind configuration is located in `tailwind.config.cjs` if you want to customize design tokens.

## Next Steps / Improvements

- Add search across notes
- Add sync/backups with a backend (optional)
- Add tests and CI for code quality
- Add screenshots and a live demo link

## Contributing

Feel free to open issues or pull requests. Keep changes focused and consistent with the project's style.

---

Built with ❤️ — enjoy taking notes.
