// src/ui/VehiclesTable.jsx
import { Link } from 'react-router-dom'

export default function VehiclesTable({ vehicles, onDelete }) {
  return (
    <table className="w-full border-collapse border border-gray-300 rounded-lg overflow-hidden">
      <thead className="bg-gray-100">
        <tr>
          <th className="border p-2 text-left">Placa</th>
          <th className="border p-2 text-left">Marca</th>
          <th className="border p-2 text-left">Modelo</th>
          <th className="border p-2 text-left">Año</th>
          <th className="border p-2 text-left">Estado</th>
          <th className="border p-2 text-left">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {vehicles.map(v => (
          <tr key={v.id} className="odd:bg-white even:bg-gray-50">
            <td className="border p-2">{v.licensePlate}</td>
            <td className="border p-2">{v.make}</td>
            <td className="border p-2">{v.model}</td>
            <td className="border p-2">{v.year}</td>
            <td className="border p-2">{v.status}</td>
            <td className="border p-2">
              <div className="flex items-center gap-2">
                {/* 👇 Ver en nueva pestaña */}
                <Link
                  to={`/vehicles/${v.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 text-sm border rounded hover:bg-gray-100"
                  title="Abrir detalle en una pestaña nueva"
                >
                  Ver
                </Link>

              <Link
  to={`/vehicles/${v.id}?edit=1`}
  className="px-2 py-1 text-sm border rounded hover:bg-gray-100"
>
  Editar
</Link>


                <button
                  onClick={() => onDelete?.(v.id)}
                  className="px-2 py-1 text-sm border border-red-600 text-red-600 rounded hover:bg-red-50"
                >
                  Eliminar
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
