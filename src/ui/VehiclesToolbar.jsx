import { useUIStore } from '../store/uiStore'
import { MagnifyingGlassIcon, Squares2X2Icon, TableCellsIcon } from '@heroicons/react/24/outline'

export default function VehiclesToolbar() {
  const { q, setQuery, status, setStatus, view, setView } = useUIStore()
  const statuses = ['', 'En servicio', 'Taller', 'Disponible']

  return (
    <div className="card mb-4">
      <div className="card-body flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
        <label className="flex items-center gap-2 w-full sm:w-auto">
          <MagnifyingGlassIcon className="w-5 h-5 text-slate-500" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por placa, marca, modelo, año o estado…"
            className="input w-full sm:w-72"
            aria-label="Buscar vehículos"
          />
        </label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="select w-full sm:w-52"
          aria-label="Filtrar por estado"
        >
          {statuses.map(s => <option key={s} value={s}>{s || 'Todos'}</option>)}
        </select>

        <div className="sm:ml-auto flex gap-2">
          <button
            onClick={() => setView('table')}
            className={`btn-icon ${view === 'table' ? 'ring-2 ring-indigo-500' : ''}`}
            title="Vista de tabla"
            aria-pressed={view === 'table'}
          >
            <TableCellsIcon className="w-5 h-5 text-slate-700" />
          </button>
          <button
            onClick={() => setView('cards')}
            className={`btn-icon ${view === 'cards' ? 'ring-2 ring-indigo-500' : ''}`}
            title="Vista de tarjetas"
            aria-pressed={view === 'cards'}
          >
            <Squares2X2Icon className="w-5 h-5 text-slate-700" />
          </button>
        </div>
      </div>
    </div>
  )
}
