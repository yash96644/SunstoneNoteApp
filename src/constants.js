export const STORAGE_KEY = 'notes_app_data_v1';

export const INITIAL_NOTES = [
  {
    id: 1,
    title: 'Meeting Notes',
    description: 'Discussion about project milestones',
    category: 'Work',
    createdAt: '2025-01-12T09:00:00Z'
  },
  {
    id: 2,
    title: 'Shopping List',
    description: 'bread, milk, eggs, fruits',
    category: 'Personal',
    createdAt: '2025-01-12T10:00:00Z'
  },
  {
    id: 3,
    title: 'Book Ideas',
    description: 'Brainstorming plot for new novel',
    category: 'Ideas',
    createdAt: '2025-01-12T12:00:00Z'
  }
];

export const CATEGORIES = ['All Notes', 'Work', 'Personal', 'Ideas'];
