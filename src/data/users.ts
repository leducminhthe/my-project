export type User = {
  id: string
  name: string
  email: string
  role: 'Admin' | 'Editor' | 'Viewer'
  status: 'Active' | 'Invited' | 'Suspended'
}

export const users: User[] = Array.from({ length: 24 }, (_, i) => ({
  id: String(i + 1),
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: (['Admin', 'Editor', 'Viewer'] as const)[i % 3],
  status: (['Active', 'Invited', 'Suspended'] as const)[i % 3],
}))
