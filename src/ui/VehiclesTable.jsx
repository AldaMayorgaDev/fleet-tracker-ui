// Importa Link de react-router-dom para navegación SPA
import { Link } from 'react-router-dom'
// Importa íconos de Heroicons para botones de acción
import { EyeIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline'

// Componente principal: recibe
// - vehicles: array de objetos vehículo
// - onDelete: función opcional para eliminar un vehículo
export default function VehiclesTable({ vehicles, onDelete }) {
  return (
    // Contenedor con estilos de tarjeta que envuelve la tabla
    <div className="table-wrap card">
      <div className="card-body">

        {/* Tabla principal con ancho mínimo (640px) para evitar deformaciones en pantallas pequeñas */}
        <table className="table min-w-[640px]">
          <thead>
            <tr>
              {/* Encabezados de la tabla */}
              <th>Placa</th>
              <th>Marca</th>
              <th>Modelo</th>
              <th>Año</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {/* Itera sobre los vehículos y genera una fila para cada uno */}
            {vehicles.map(v => (
              <tr key={v.id}>
                {/* Columna Placa destacada en negritas */}
                <td className="font-medium text-slate-900">{v.licensePlate}</td>
                {/* Marca */}
                <td>{v.make}</td>
                {/* Modelo */}
                <td>{v.model}</td>
                {/* Año */}
                <td>{v.year}</td>
                {/* Estado con badge condicional (verde si disponible, gris si no) */}
                <td>
                  <span
                    className={`badge ${
                      v.status === 'Disponible'
                        ? 'badge-success'
                        : 'badge-muted'
                    }`}
                  >
                    {v.status}
                  </span>
                </td>

                {/* Columna de acciones */}
                <td>
                  <div className="flex flex-wrap gap-2">
                    {/* Ver: abre en nueva pestaña el detalle */}
                    <Link
                      to={`/vehicles/${v.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-soft"
                    >
                      <EyeIcon className="w-5 h-5" />
                      <span className="hidden sm:inline">Ver</span>
                    </Link>

                    {/* Editar: abre el mismo detalle en modo edición (?edit=1) */}
                    <Link
                      to={`/vehicles/${v.id}?edit=1`}
                      className="btn btn-soft"
                    >
                      <PencilSquareIcon className="w-5 h-5" />
                      <span className="hidden sm:inline">Editar</span>
                    </Link>

                    {/* Eliminar: ejecuta callback onDelete si existe */}
                    <button
                      onClick={() => onDelete?.(v.id)}
                      className="btn btn-danger"
                    >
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
