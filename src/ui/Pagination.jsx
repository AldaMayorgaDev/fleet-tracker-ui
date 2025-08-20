// Importa el store global de UI (Zustand) que contiene page, limit y setters
import { useUIStore } from '../store/uiStore'

// Componente de paginación
export default function Pagination({ total }) {
  // Extrae del store los valores y funciones
  const { page, limit, setPage, setLimit } = useUIStore()

  // Calcula el total de páginas (al menos 1)
  const totalPages = Math.max(1, Math.ceil(total / limit))

  return (
    // Contenedor principal: flex para organizar, gap entre elementos,
    // items centrados y espacio superior
    <div className="flex flex-wrap gap-4 items-center justify-between mt-4">
      
      {/* Controles de navegación (anterior / siguiente) */}
      <div className="flex items-center gap-2">
        {/* Botón de página anterior */}
        <button
          aria-label="Página anterior"                // Accesibilidad
          disabled={page <= 1}                        // Se desactiva en la primera página
          onClick={() => setPage(page - 1)}           // Resta 1 a la página actual
          className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Anterior
        </button>

        {/* Texto que muestra la página actual y el total de páginas */}
        <span className="text-sm">
          Página <strong>{page}</strong> de <strong>{totalPages}</strong>
        </span>

        {/* Botón de página siguiente */}
        <button
          aria-label="Página siguiente"
          disabled={page >= totalPages}               // Se desactiva en la última página
          onClick={() => setPage(page + 1)}           // Suma 1 a la página actual
          className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Siguiente
        </button>
      </div>

      {/* Selector para elegir cuántos registros mostrar por página */}
      <div className="flex items-center gap-2">
        <label className="text-sm">Por página:</label>
        <select
          value={limit}                                   // Valor actual (desde el store)
          onChange={e => setLimit(Number(e.target.value))} // Convierte a número y actualiza
          className="border rounded-lg px-2 py-1"
        >
          {/* Opciones fijas: 5, 10, 15, 20 */}
          {[5, 10, 15, 20].map(n => 
            <option key={n} value={n}>{n}</option>
          )}
        </select>
      </div>
    </div>
  )
}
