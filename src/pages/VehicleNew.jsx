import Swal from 'sweetalert2'
import VehicleForm from '../ui/VehicleForm'
import { createVehicle } from '../api/vehicles'
import { useNavigate } from 'react-router-dom'

export default function VehicleNew() {
  const navigate = useNavigate()

  const handleSubmit = async (form) => {
    try {
      await createVehicle(form)
      Swal.fire('Éxito', 'Vehículo creado correctamente', 'success')
      navigate('/')
    } catch {
      Swal.fire('Error', 'No se pudo crear el vehículo', 'error')
    }
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Nuevo vehículo</h1>
      <VehicleForm onSubmit={handleSubmit} />
    </div>
  )
}