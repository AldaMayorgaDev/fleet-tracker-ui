// Importa Link de react-router-dom para navegación sin recargar la página
import { Link } from 'react-router-dom'
// Importa íconos de Heroicons para las acciones de ver, editar y eliminar
import { EyeIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline'

// Componente principal: recibe
// - vehicles: array de vehículos
// - onDelete: callback opcional para eliminar un vehículo
export default function VehiclesCards({ vehicles, onDelete }) {
  return (
    // Grid responsiva: 
    // - gap entre tarjetas
    // - 2 columnas en pantallas sm, 3 en pantallas grandes
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

      {/* Itera sobre cada vehículo y genera una card */}
      {vehicles.map(v => (
        <div key={v.id} className="card">
          <div className="card-body">

            {/* Encabezado de la tarjeta: placa, marca, modelo, estado */}
            <div className="flex items-start justify-between">
              <div>
                {/* Placa destacada */}
                <div className="h2">{v.licensePlate}</div>
                {/* Marca + modelo + año en estilo más sutil */}
                <p className="subtle">{v.make} {v.model} • {v.year}</p>
                
                {/* Badge con estado del vehículo */}
                <div className="mt-3">
                  <span
                    className={`badge ${
                      v.status === 'Disponible'
                        ? 'badge-success'  // Verde si disponible
                        : 'badge-muted'    // Gris si no
                    }`}
                  >
                    {v.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Acciones: Ver, Editar, Eliminar */}
            <div className="mt-5 flex flex-wrap gap-2">
              {/* Ver detalle en nueva pestaña */}
              <Link
                to={`/vehicles/${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-soft"
              >
                <EyeIcon className="w-5 h-5" />
                <span className="hidden sm:inline">Ver</span>
              </Link>

              {/* Editar vehículo (mismo layout pero con query param ?edit=1) */}
              <Link
                to={`/vehicles/${v.id}?edit=1`}
                className="btn btn-soft"
              >
                <PencilSquareIcon className="w-5 h-5" />
                <span className="hidden sm:inline">Editar</span>
              </Link>

              {/* Eliminar vehículo (usa callback onDelete si se proporcionó) */}
              <button
                onClick={() => onDelete?.(v.id)}
                className="btn btn-danger"
              >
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
