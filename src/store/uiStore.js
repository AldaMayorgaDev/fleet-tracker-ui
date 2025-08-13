import { create } from 'zustand'

const initial = {
  view: 'table', // 'table' | 'cards'
  page: 1,
  limit: 10,
  q: '',
  status: '',
}

export const useUIStore = create((set) => ({
  ...initial,
  setView: (view) => set({ view }),
  setPage: (page) => set({ page }),
  setLimit: (limit) => set({ limit }),
  setQuery: (q) => set({ q, page: 1 }),
  setStatus: (status) => set({ status, page: 1 }),
  reset: () => set(initial),
}))