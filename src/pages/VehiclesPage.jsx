import { useVehicles } from '../hooks/useVehicles'
import { useUIStore } from '../store/uiStore'
import VehiclesToolbar from '../ui/VehiclesToolbar'
import VehiclesTable from '../ui/VehiclesTable'
import VehiclesCards from '../ui/VehiclesCards'
import Pagination from '../ui/Pagination'
import Loader from '../ui/Loader'
import EmptyState from '../ui/EmptyState'

export default function VehiclesPage() {
  const { data, total, loading, error } = useVehicles()
  const view = useUIStore(s => s.view)

  return (
    <div>
      <VehiclesToolbar />
      {loading && <Loader />}
      {error && <EmptyState message={error} />}
      {!loading && !error && data.length === 0 && <EmptyState message="No hay vehículos que coincidan con la búsqueda" />}
      {!loading && !error && data.length > 0 && (
        <>
          {view === 'table' ? <VehiclesTable vehicles={data} /> : <VehiclesCards vehicles={data} />}
          <Pagination total={total} />
        </>
      )}
    </div>
  )
}