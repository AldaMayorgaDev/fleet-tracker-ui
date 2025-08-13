import { useUIStore } from '../store/uiStore'
import { MagnifyingGlassIcon, Squares2X2Icon, TableCellsIcon } from '@heroicons/react/24/outline'

export default function VehiclesToolbar() {
  const { q, setQuery, status, setStatus, view, setView } = useUIStore()
  const statuses = ['', 'En servicio', 'Taller', 'Disponible']

  return (
    <div className="flex flex-wrap gap-4 items-center mb-4">
      <div className="flex items-center gap-2 border rounded px-2">
        <MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />
        <input
          value={q}
          onChange={e => setQuery(e.target.value)}
          placeholder="Buscar..."
          className="outline-none py-1"
        />
      </div>
      <select
        value={status}
        onChange={e => setStatus(e.target.value)}
        className="border rounded px-2 py-1"
      >
        {statuses.map(s => <option key={s} value={s}>{s || 'Todos'}</option>)}
      </select>
      <div className="flex gap-2 ml-auto">
        <button onClick={() => setView('table')} className={`p-2 rounded ${view==='table'?'bg-indigo-500 text-white':''}`}>
          <TableCellsIcon className="w-5 h-5" />
        </button>
        <button onClick={() => setView('cards')} className={`p-2 rounded ${view==='cards'?'bg-indigo-500 text-white':''}`}>
          <Squares2X2Icon className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}