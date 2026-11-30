// Language-independent data. Names/labels live in translations.js.

// [name, categoryIndex, inUse]
export const SKILLS = [
  { cat: 0, items: [['HTML5', true], ['CSS3', true], ['JavaScript', true], ['React', true]] },
  { cat: 1, items: [['Python', true], ['PHP', true], ['Django', false]] },
  { cat: 2, items: [['SQL', true], ['MySQL', true]] },
  { cat: 3, items: [['Git', true], ['GitHub', true], ['VS Code', true]] },
]

export const PROJECTS = [
  { id: 'inventory', tech: ['Python', 'SQL'], done: true, from: '#22D3EE', to: '#3B82F6', initials: 'GS' },
  { id: 'expenses', tech: ['Python', 'Django'], done: false, from: '#a78bfa', to: '#6D28D9', initials: 'ET' },
  { id: 'cloud', tech: ['PHP', 'MySQL', 'JavaScript'], done: false, from: '#3B82F6', to: '#6D28D9', initials: 'CC' },
]
