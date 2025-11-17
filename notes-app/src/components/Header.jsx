import React from 'react'

export default function Header({ onNewNote }) {
  return (
    <header className="bg-gray-300 p-6 flex justify-between items-center border-b border-gray-400">
      <div className="w-full"></div>
      <button
        onClick={onNewNote}
        className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 text-lg transition-colors"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        New Note
      </button>
    </header>
  )
}
