import { useUIStore } from '../store/uiStore'

export default function Pagination({ total }) {
  const { page, limit, setPage, setLimit } = useUIStore()
const totalPages = Math.max(1, Math.ceil(total / limit))


  return (
    <div className="flex flex-wrap gap-4 items-center justify-between mt-4">
      <div className="flex items-center gap-2">
        <button
          aria-label="Página anterior"
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >Anterior</button>
        <span className="text-sm">Página <strong>{page}</strong> de <strong>{totalPages}</strong></span>
        <button
          aria-label="Página siguiente"
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >Siguiente</button>
      </div>
      <div className="flex items-center gap-2">
        <label className="text-sm">Por página:</label>
        <select value={limit} onChange={e => setLimit(Number(e.target.value))} className="border rounded-lg px-2 py-1">
          {[5, 10, 15, 20].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
    </div>
  )
}