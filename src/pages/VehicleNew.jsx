// src/pages/VehicleNew.jsx
import Swal from 'sweetalert2'
import VehicleForm from '../ui/VehicleForm'
import { createVehicle } from '../api/vehicles'
import { useNavigate } from 'react-router-dom'

export default function VehicleNew() {
  const navigate = useNavigate()

  const handleSubmit = async (form) => {
    try {
      const payload = {
        ...form,
        year: Number(form.year),
        odometer: Number(form.odometer),
        location: {
          lat: Number(form.location?.lat),
          lng: Number(form.location?.lng),
        },
      }
      await createVehicle(payload)
      await Swal.fire('Éxito', 'Vehículo creado correctamente', 'success')
      navigate('/')
    } catch {
      Swal.fire('Error', 'No se pudo crear el vehículo', 'error')
    }
  }

  return (
    <div className="card">
      <div className="card-body">
        <h1 className="h1 mb-4">Nuevo vehículo</h1>
        <VehicleForm initialData={{}} onSubmit={handleSubmit} onCancel={() => navigate('/')} />
      </div>
    </div>
  )
}
