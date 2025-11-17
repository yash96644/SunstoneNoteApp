import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import NoteCard from "./components/NoteCard";
import NoteModal from "./components/NoteModal";
import DeleteModal from "./components/DeleteModal";
import { CATEGORIES, INITIAL_NOTES } from "./constants";
import { saveToLocalStorage, loadFromLocalStorage } from "./utils/storage";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All Notes");
  const [editingNote, setEditingNote] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState(null);

  useEffect(() => {
    const loadedNotes = loadFromLocalStorage();
    if (loadedNotes && loadedNotes.length > 0) {
      setNotes(loadedNotes);
    } else {
      setNotes(INITIAL_NOTES);
      saveToLocalStorage(INITIAL_NOTES);
    }
  }, []);

  useEffect(() => {
    if (notes.length > 0) saveToLocalStorage(notes);
  }, [notes]);

  const filteredNotes =
    selectedCategory === "All Notes"
      ? notes
      : notes.filter((note) => note.category === selectedCategory);

  const hasDuplicateTitle = (title, category, currentId) => {
    const duplicates = notes.filter(
      (n) => n.title === title && n.category === category && n.id !== currentId
    );
    return duplicates.length > 0;
  };

  const handleSaveNote = (formData) => {
    const duplicates = notes.filter(
      (n) =>
        n.category === formData.category &&
        n.title === formData.title &&
        n.id !== formData.id
    );
    let finalTitle = formData.title;
    if (duplicates.length > 0)
      finalTitle = `${formData.title} (${duplicates.length + 1})`;

    if (formData.id) {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === formData.id
            ? {
                ...note,
                title: finalTitle,
                description: formData.description,
                category: formData.category,
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: Date.now(),
        title: finalTitle,
        description: formData.description,
        category: formData.category,
        createdAt: new Date().toISOString(),
      };
      setNotes((prev) => [newNote, ...prev]);
    }

    closeModal();
  };

  const openNewNote = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };
  const openEditNote = (note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingNote(null);
  };
  const openDeleteConfirmation = (note) => {
    setNoteToDelete(note);
    setIsDeleteModalOpen(true);
  };
  const confirmDelete = () => {
    if (noteToDelete)
      setNotes((prev) => prev.filter((n) => n.id !== noteToDelete.id));
    setIsDeleteModalOpen(false);
    setNoteToDelete(null);
  };
  const cancelDelete = () => {
    setIsDeleteModalOpen(false);
    setNoteToDelete(null);
  };

  return (
    <div className="flex h-screen bg-gray-200 font-sans overflow-hidden">
      <Sidebar
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onNewNote={openNewNote} />

        <main className="flex-1 overflow-auto p-6">
          {filteredNotes.length === 0 ? (
            <div className="text-center text-gray-500 mt-20">
              <p className="text-xl">No notes in this category</p>
              <p className="mt-2">Click "New Note" to create one</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 max-w-7xl">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={openEditNote}
                  onDelete={openDeleteConfirmation}
                  hasDuplicate={hasDuplicateTitle(
                    note.title,
                    note.category,
                    note.id
                  )}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      <NoteModal
        isOpen={isModalOpen}
        onClose={closeModal}
        note={editingNote}
        onSave={handleSaveNote}
        categories={CATEGORIES}
      />

      <DeleteModal
        isOpen={isDeleteModalOpen}
        note={noteToDelete}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}
