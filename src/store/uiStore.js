import { create } from 'zustand' // Importa la función create para crear un store global

// Estado inicial de la UI
const initial = {
  view: 'table', // Vista actual de los datos: 'table' o 'cards'
  page: 1,       // Página actual en la paginación
  limit: 10,     // Límite de registros por página
  q: '',         // Texto de búsqueda
  status: '',    // Filtro de estado de los vehículos
}

// Definición del store global de UI con Zustand
export const useUIStore = create((set) => ({
  // Se propagan los valores iniciales al estado
  ...initial,

  // --- Acciones para modificar el estado ---

  // Cambia la vista de la UI (ej: 'table' -> 'cards')
  setView: (view) => set({ view }),

  // Cambia el número de página actual
  setPage: (page) => set({ page }),

  // Cambia el número de registros por página
  setLimit: (limit) => set({ limit }),

  // Cambia el término de búsqueda y reinicia la página a 1
  setQuery: (q) => set({ q, page: 1 }),

  // Cambia el estado de filtro (ej: 'disponible', 'taller') y reinicia página a 1
  setStatus: (status) => set({ status, page: 1 }),

  // Reinicia todo el estado a los valores iniciales
  reset: () => set(initial),
}))
