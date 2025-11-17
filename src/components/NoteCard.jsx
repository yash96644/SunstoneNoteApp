import React from 'react'
import { formatDateTime } from '../utils/format'

function NoteCard({ note, onEdit, onDelete, hasDuplicate }) {
  const renderPlaceholder = () => (
    <div className="space-y-2">
      <div className="h-3 bg-gray-200 rounded w-full"></div>
      <div className="h-3 bg-gray-200 rounded w-full"></div>
      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
    </div>
  )

  return (
    <article
      onClick={() => onEdit(note)}
      className="bg-white rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer relative"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-semibold text-gray-900 pr-8">
          {note.title}
          {hasDuplicate && (
            <span className="ml-2 text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">Duplicate Title</span>
          )}
        </h3>
      </div>

      <p className="text-sm text-gray-600 mb-3">{formatDateTime(note.createdAt)}</p>

      {note.description ? (
        <p className="text-gray-700 whitespace-pre-wrap line-clamp-3">{note.description}</p>
      ) : (
        renderPlaceholder()
      )}

      <button
        onClick={(e) => { e.stopPropagation(); onDelete(note); }}
        className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    </article>
  )
}


export default NoteCard