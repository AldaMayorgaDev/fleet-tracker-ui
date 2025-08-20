// Importa el store global de UI (Zustand) para controlar búsqueda, filtros y vista
import { useUIStore } from '../store/uiStore'
// Importa íconos de Heroicons para buscador, vista en tarjetas y vista en tabla
import { MagnifyingGlassIcon, Squares2X2Icon, TableCellsIcon } from '@heroicons/react/24/outline'

// Componente principal
export default function VehiclesToolbar() {
  // Desestructura del store:
  // - q: texto de búsqueda
  // - setQuery: setter para actualizar búsqueda
  // - status: filtro de estado actual
  // - setStatus: setter del filtro
  // - view: vista actual (table | cards)
  // - setView: setter para cambiar vista
  const { q, setQuery, status, setStatus, view, setView } = useUIStore()

  // Lista de estados para el filtro (incluye '' = Todos)
  const statuses = ['', 'En servicio', 'Taller', 'Disponible']

  return (
    // Contenedor principal con estilo de tarjeta
    <div className="card mb-4">
      {/* Cuerpo de la tarjeta: usa flex para acomodar elementos en fila o columna según el viewport */}
      <div className="card-body flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">

        {/* Campo de búsqueda */}
        <label className="flex items-center gap-2 w-full sm:w-auto">
          {/* Icono de lupa */}
          <MagnifyingGlassIcon className="w-5 h-5 text-slate-500" />
          <input
            type="search"
            value={q}                        // Valor ligado al estado global
            onChange={(e) => setQuery(e.target.value)} // Actualiza la búsqueda
            placeholder="Buscar por placa, marca, modelo, año o estado…"
            className="input w-full sm:w-72"
            aria-label="Buscar vehículos"   // Accesibilidad
          />
        </label>

        {/* Select de estados */}
        <select
          value={status}                    // Valor actual del filtro
          onChange={(e) => setStatus(e.target.value)} // Actualiza el estado seleccionado
          className="select w-full sm:w-52"
          aria-label="Filtrar por estado"
        >
          {/* Renderiza las opciones de filtro. Si es '', se muestra como 'Todos' */}
          {statuses.map(s => <option key={s} value={s}>{s || 'Todos'}</option>)}
        </select>

        {/* Botones para cambiar vista (tabla o tarjetas) */}
        <div className="sm:ml-auto flex gap-2">
          {/* Botón vista tabla */}
          <button
            onClick={() => setView('table')}   // Cambia la vista a 'table'
            className={`btn-icon ${view === 'table' ? 'ring-2 ring-indigo-500' : ''}`}
            title="Vista de tabla"
            aria-pressed={view === 'table'}    // Accesibilidad: indica si está activo
          >
            <TableCellsIcon className="w-5 h-5 text-slate-700" />
          </button>

          {/* Botón vista tarjetas */}
          <button
            onClick={() => setView('cards')}   // Cambia la vista a 'cards'
            className={`btn-icon ${view === 'cards' ? 'ring-2 ring-indigo-500' : ''}`}
            title="Vista de tarjetas"
            aria-pressed={view === 'cards'}    // Accesibilidad
          >
            <Squares2X2Icon className="w-5 h-5 text-slate-700" />
          </button>
        </div>
      </div>
    </div>
  )
}
