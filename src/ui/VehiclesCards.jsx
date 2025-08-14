// src/ui/VehiclesCards.jsx
import { Link } from 'react-router-dom'

export default function VehiclesCards({ vehicles, onDelete }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {vehicles.map(v => (
        <div key={v.id} className="border rounded-lg p-4 shadow-sm bg-white">
          <div className="font-bold text-lg">{v.licensePlate}</div>
          <div className="text-sm text-gray-600">{v.make} {v.model}</div>
          <div className="text-sm text-gray-500">Año: {v.year}</div>
          <div className="mt-2 text-sm">Estado: <span className="font-medium">{v.status}</span></div>

          <div className="mt-4 flex flex-wrap gap-2">
            {/* 👇 Ver en nueva pestaña */}
            <Link
              to={`/vehicles/${v.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 text-sm border rounded hover:bg-gray-100"
              title="Abrir detalle en una pestaña nueva"
            >
              Ver
            </Link>

<Link
  to={`/vehicles/${v.id}?edit=1`}
  className="px-3 py-1 text-sm border rounded hover:bg-gray-100"
>
  Editar
</Link>

            <button
              onClick={() => onDelete?.(v.id)}
              className="px-3 py-1 text-sm border border-red-600 text-red-600 rounded hover:bg-red-50"
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
