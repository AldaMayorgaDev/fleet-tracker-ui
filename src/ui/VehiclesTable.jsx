
import { Link } from 'react-router-dom'
import { EyeIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline'

export default function VehiclesTable({ vehicles, onDelete }) {
  return (
    <div className="table-wrap card">
      <div className="card-body">
        <table className="table min-w-[640px]">
          <thead>
            <tr>
              <th>Placa</th><th>Marca</th><th>Modelo</th><th>Año</th><th>Estado</th><th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map(v => (
              <tr key={v.id}>
                <td className="font-medium text-slate-900">{v.licensePlate}</td>
                <td>{v.make}</td>
                <td>{v.model}</td>
                <td>{v.year}</td>
                <td>
                  <span className={`badge ${v.status === 'Disponible' ? 'badge-success' : 'badge-muted'}`}>
                    {v.status}
                  </span>
                </td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    <Link to={`/vehicles/${v.id}`} target="_blank" rel="noopener noreferrer" className="btn btn-soft">
                      <EyeIcon className="w-5 h-5" />
                      <span className="hidden sm:inline">Ver</span>
                    </Link>
                    <Link to={`/vehicles/${v.id}?edit=1`} className="btn btn-soft">
                      <PencilSquareIcon className="w-5 h-5" />
                      <span className="hidden sm:inline">Editar</span>
                    </Link>
                    <button onClick={() => onDelete?.(v.id)} className="btn btn-danger">
                      <TrashIcon className="w-5 h-5" />
                      <span className="hidden sm:inline">Eliminar</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
