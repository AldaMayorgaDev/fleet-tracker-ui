
import { Link } from 'react-router-dom'
import { EyeIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline'

export default function VehiclesCards({ vehicles, onDelete }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {vehicles.map(v => (
        <div key={v.id} className="card">
          <div className="card-body">
            <div className="flex items-start justify-between">
              <div>
                <div className="h2">{v.licensePlate}</div>
                <p className="subtle">{v.make} {v.model} • {v.year}</p>
                <div className="mt-3">
                  <span className={`badge ${v.status === 'Disponible' ? 'badge-success' : 'badge-muted'}`}>
                    {v.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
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
          </div>
        </div>
      ))}
    </div>
  )
}
