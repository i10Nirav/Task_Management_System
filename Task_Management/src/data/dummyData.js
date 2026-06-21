export const projects = [
  { id: 'p1', name: 'Website Redesign', color: '#FF6B4A' },
  { id: 'p2', name: 'Mobile App', color: '#2F9E8F' },
  { id: 'p3', name: 'Q3 Marketing Campaign', color: '#8C7BFF' },
]

export const team = [
  { id: 'u1', name: 'Ava Chen', initials: 'AC', role: 'Product Designer' },
  { id: 'u2', name: 'Noah Patel', initials: 'NP', role: 'Frontend Engineer' },
  { id: 'u3', name: 'Mia Torres', initials: 'MT', role: 'Backend Engineer' },
  { id: 'u4', name: 'Leo Kim', initials: 'LK', role: 'Marketing Lead' },
]

// status: 'todo' | 'in-progress' | 'in-review' | 'done'
// priority: 'low' | 'medium' | 'high' | 'urgent'
export const tasks = [
  {
    id: 'T-101', title: 'Design new landing page hero',
    description: 'Explore three directions for the hero section and pick one for dev handoff.',
    status: 'in-progress', priority: 'high', projectId: 'p1', assigneeId: 'u1',
    createdAt: '2026-06-15', dueDate: '2026-06-23', tags: ['design', 'web'],
  },
  {
    id: 'T-102', title: 'Set up CI/CD pipeline',
    description: 'Automate build and deploy to staging on every merge to main.',
    status: 'todo', priority: 'medium', projectId: 'p1', assigneeId: 'u2',
    createdAt: '2026-06-18', dueDate: '2026-06-26', tags: ['infra'],
  },
  {
    id: 'T-103', title: 'Fix checkout page layout bug',
    description: 'Cart summary overlaps the payment form on smaller viewports.',
    status: 'in-review', priority: 'urgent', projectId: 'p1', assigneeId: 'u2',
    createdAt: '2026-06-19', dueDate: '2026-06-20', tags: ['bug', 'web'],
  },
  {
    id: 'T-104', title: 'Write API docs for v1 endpoints',
    description: 'Document auth, tasks, and projects endpoints for the public API.',
    status: 'done', priority: 'low', projectId: 'p1', assigneeId: 'u3',
    createdAt: '2026-06-11', dueDate: '2026-06-17', tags: ['docs'],
  },
  {
    id: 'T-105', title: 'Implement push notifications',
    description: 'Add support for task reminders and due-date alerts on iOS and Android.',
    status: 'in-progress', priority: 'high', projectId: 'p2', assigneeId: 'u3',
    createdAt: '2026-06-16', dueDate: '2026-06-24', tags: ['mobile'],
  },
  {
    id: 'T-106', title: 'Onboarding flow wireframes',
    description: 'First-run experience for new users, including permission prompts.',
    status: 'todo', priority: 'medium', projectId: 'p2', assigneeId: 'u1',
    createdAt: '2026-06-20', dueDate: '2026-06-28', tags: ['design', 'mobile'],
  },
  {
    id: 'T-107', title: 'Crash on app launch (Android 12)',
    description: 'Reported by several beta testers on Android 12 devices only.',
    status: 'in-review', priority: 'urgent', projectId: 'p2', assigneeId: 'u2',
    createdAt: '2026-06-20', dueDate: '2026-06-21', tags: ['bug', 'mobile'],
  },
  {
    id: 'T-108', title: 'Offline mode for task list',
    description: 'Cache the last-synced task list so the app is usable without a connection.',
    status: 'todo', priority: 'low', projectId: 'p2', assigneeId: 'u3',
    createdAt: '2026-06-12', dueDate: '2026-07-02', tags: ['mobile'],
  },
  {
    id: 'T-109', title: 'Draft social media calendar',
    description: 'Plan posts across channels for the Q3 product launch.',
    status: 'in-progress', priority: 'medium', projectId: 'p3', assigneeId: 'u4',
    createdAt: '2026-06-17', dueDate: '2026-06-25', tags: ['marketing'],
  },
  {
    id: 'T-110', title: 'Finalize launch email copy',
    description: 'Three rounds of edits with legal and brand review still needed.',
    status: 'todo', priority: 'high', projectId: 'p3', assigneeId: 'u4',
    createdAt: '2026-06-19', dueDate: '2026-06-22', tags: ['marketing', 'copy'],
  },
  {
    id: 'T-111', title: 'Analyze last campaign performance',
    description: 'Pull CTR, conversion, and spend data from the spring campaign.',
    status: 'done', priority: 'low', projectId: 'p3', assigneeId: 'u4',
    createdAt: '2026-06-09', dueDate: '2026-06-15', tags: ['marketing', 'analytics'],
  },
  {
    id: 'T-112', title: 'Press kit asset refresh',
    description: 'Update logo pack and screenshots for the new release.',
    status: 'in-review', priority: 'medium', projectId: 'p3', assigneeId: 'u1',
    createdAt: '2026-06-14', dueDate: '2026-06-22', tags: ['design', 'marketing'],
  },
]

export const statusMeta = {
  'todo': { label: 'To Do', color: '#8A95A1' },
  'in-progress': { label: 'In Progress', color: '#3B82C4' },
  'in-review': { label: 'In Review', color: '#E8A33D' },
  'done': { label: 'Done', color: '#2F9E8F' },
}

export const priorityMeta = {
  low: { label: 'Low', color: '#8A95A1' },
  medium: { label: 'Medium', color: '#3B82C4' },
  high: { label: 'High', color: '#E8A33D' },
  urgent: { label: 'Urgent', color: '#E2533D' },
}
