
import { useUIStore } from '../store/uiStore'
import { MagnifyingGlassIcon, Squares2X2Icon, TableCellsIcon } from '@heroicons/react/24/outline'

export default function VehiclesToolbar() {
  const { q, setQuery, status, setStatus, view, setView } = useUIStore()
  const statuses = ['', 'En servicio', 'Taller', 'Disponible']

  return (
    <div className="flex flex-wrap gap-4 items-center mb-4">
      <label className="flex items-center gap-2 border rounded px-2 bg-white">
        <MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />
        <input
          type="search"
          value={q}
          onChange={e => setQuery(e.target.value)}
          placeholder="Buscar por placa, marca, modelo, año, estado…"
          aria-label="Buscar vehículos"
          className="outline-none py-1 bg-transparent min-w-56"
        />
      </label>

      <select
        value={status}
        onChange={e => setStatus(e.target.value)}
        className="border rounded px-2 py-1 bg-white"
        aria-label="Filtrar por estado"
      >
        {statuses.map(s => <option key={s} value={s}>{s || 'Todos'}</option>)}
      </select>

      <div className="flex gap-2 ml-auto">
        <button
          onClick={() => setView('table')}
          className={`p-2 rounded border ${view==='table' ? 'bg-indigo-600 text-white border-indigo-600' : 'hover:bg-gray-100'}`}
          aria-pressed={view==='table'}
          aria-label="Vista de tabla"
        >
          <TableCellsIcon className="w-5 h-5" />
        </button>
        <button
          onClick={() => setView('cards')}
          className={`p-2 rounded border ${view==='cards' ? 'bg-indigo-600 text-white border-indigo-600' : 'hover:bg-gray-100'}`}
          aria-pressed={view==='cards'}
          aria-label="Vista de tarjetas"
        >
          <Squares2X2Icon className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
