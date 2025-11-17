import React from 'react'
function Sidebar({ categories, selectedCategory, onCategoryChange }) {
  return (
    <aside className="w-80 bg-gray-700 text-white p-6 flex flex-col">
      <h1 className="text-3xl font-bold mb-8">Notes App</h1>
      <nav className="space-y-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`w-full text-left px-4 py-3 rounded-lg text-lg transition-colors ${
              selectedCategory === category ? 'bg-gray-600' : 'hover:bg-gray-400'
            }`}
          >
            {category}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
