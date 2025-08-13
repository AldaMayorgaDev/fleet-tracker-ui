import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import VehicleForm from '../ui/VehicleForm'
import { getVehicle, updateVehicle, deleteVehicle } from '../api/vehicles'

export default function VehicleDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [vehicle, setVehicle] = useState(null)

  useEffect(() => {
    getVehicle(id).then(setVehicle)
  }, [id])

  const handleUpdate = async (form) => {
    try {
      await updateVehicle(id, form)
      Swal.fire('Éxito', 'Vehículo actualizado', 'success')
    } catch {
      Swal.fire('Error', 'No se pudo actualizar', 'error')
    }
  }

  const handleDelete = async () => {
    const res = await Swal.fire({
      title: '¿Eliminar vehículo?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    })
    if (res.isConfirmed) {
      try {
        await deleteVehicle(id)
        Swal.fire('Eliminado', 'Vehículo borrado', 'success')
        navigate('/')
      } catch {
        Swal.fire('Error', 'No se pudo eliminar', 'error')
      }
    }
  }

  if (!vehicle) return <p>Cargando...</p>

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Editar vehículo</h1>
      <VehicleForm initialData={vehicle} onSubmit={handleUpdate} />
      <button onClick={handleDelete} className="mt-4 bg-red-600 text-white px-4 py-2 rounded">Eliminar</button>
    </div>
  )
}