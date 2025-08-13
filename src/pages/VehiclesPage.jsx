import { useVehicles } from '../hooks/useVehicles'
import { useUIStore } from '../store/uiStore'
import VehiclesToolbar from '../ui/VehiclesToolbar'
import VehiclesTable from '../ui/VehiclesTable'
import VehiclesCards from '../ui/VehiclesCards'

export default function VehiclesPage() {
  const { data, loading } = useVehicles()
  const view = useUIStore(s => s.view)

  return (
    <div>
      <VehiclesToolbar />
      {loading ? <p>Cargando...</p> : (
        view === 'table' ? <VehiclesTable vehicles={data} /> : <VehiclesCards vehicles={data} />
      )}
    </div>
  )
}