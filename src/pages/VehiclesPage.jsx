import { useVehicles } from '../hooks/useVehicles'
import { useUIStore } from '../store/uiStore'
import VehiclesToolbar from '../ui/VehiclesToolbar'
import VehiclesTable from '../ui/VehiclesTable'
import VehiclesCards from '../ui/VehiclesCards'
import Pagination from '../ui/Pagination'
import Loader from '../ui/Loader'
import EmptyState from '../ui/EmptyState'

/**
 * Componente: VehiclesPage
 * - Muestra barra de herramientas, resultados (tabla o tarjetas), paginación
 * - Gestiona estados de carga, error y vacíos
 */
export default function VehiclesPage() {
  // Hook de datos: trae vehículos, total y estados de UI (loading/error)
  const { data, total, loading, error } = useVehicles()

  // Vista preferida desde el store global (ej. 'table' | 'cards')
  const view = useUIStore(s => s.view)

  return (
    <div>
      {/* Controles superiores: búsqueda, filtros, acciones */}
      <VehiclesToolbar />

      {/* Estado de carga */}
      {loading && <Loader />}

      {/* Estado de error */}
      {error && <EmptyState message={error} />}

      {/* Estado vacío sin error (no hay coincidencias) */}
      {!loading && !error && data.length === 0 && (
        <EmptyState message="No hay vehículos que coincidan con la búsqueda" />
      )}

      {/* Estado con datos: render condicional por vista + paginación */}
      {!loading && !error && data.length > 0 && (
        <>
          {view === 'table'
            ? <VehiclesTable vehicles={data} />   // Render en tabla
            : <VehiclesCards vehicles={data} />   // Render en tarjetas
          }

          {/* Paginación basada en 'total' (el control internamente usa page/limit del store) */}
          <Pagination total={total} />
        </>
      )}
    </div>
  )
}
