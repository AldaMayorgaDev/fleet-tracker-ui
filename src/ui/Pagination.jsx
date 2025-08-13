import { useUIStore } from '../store/uiStore'

export default function Pagination({ total }) {
  const { page, limit, setPage, setLimit } = useUIStore()
  const totalPages = Math.ceil(total / limit) || 1

  return (
    <div className="flex flex-wrap gap-4 items-center justify-between mt-4">
      <div className="flex items-center gap-2">
        <button
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Anterior
        </button>
        <span>Página {page} de {totalPages}</span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Siguiente
        </button>
      </div>
      <div>
        <label className="mr-2">Por página:</label>
        <select value={limit} onChange={e => setLimit(Number(e.target.value))}>
          {[5, 10, 15, 20].map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>
    </div>
  )
}