import React from 'react'

 function DeleteModal({ isOpen, note, onConfirm, onCancel }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Delete Note</h2>
        <p className="text-gray-700 mb-6">Are you sure you want to delete "{note?.title}"? This action cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={onConfirm} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors">Delete</button>
          <button onClick={onCancel} className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-lg transition-colors">Cancel</button>
        </div>
      </div>
    </div>
  )
}

export default DeleteModal