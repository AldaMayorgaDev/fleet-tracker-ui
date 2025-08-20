import Swal from 'sweetalert2'
import VehicleForm from '../ui/VehicleForm'
import { createVehicle } from '../api/vehicles'
import { useNavigate } from 'react-router-dom'

/**
 * Componente: VehicleNew
 * - Permite crear un nuevo vehículo
 * - Usa el formulario reutilizable VehicleForm
 * - Normaliza los datos antes de enviarlos a la API
 * - Muestra mensajes de éxito/error con SweetAlert2
 * - Redirige al home después de guardar o cancelar
 */
export default function VehicleNew() {
  const navigate = useNavigate() // Hook de React Router para navegar por código

  // Handler: se ejecuta al enviar el formulario
  const handleSubmit = async (form) => {
    try {
      // Construye el payload asegurando tipos numéricos en year, odometer y location
      const payload = {
        ...form,
        year: Number(form.year),              // Convierte el año a número
        odometer: Number(form.odometer),      // Convierte el odómetro a número
        location: {
          lat: Number(form.location?.lat),    // Convierte latitud a número
          lng: Number(form.location?.lng),    // Convierte longitud a número
        },
      }

      // Llama a la API para crear un vehículo con los datos preparados
      await createVehicle(payload)

      // Muestra notificación de éxito
      await Swal.fire('Éxito', 'Vehículo creado correctamente', 'success')

      // Redirige al home (ej: listado principal de vehículos)
      navigate('/')
    } catch {
      // En caso de error, muestra notificación
      Swal.fire('Error', 'No se pudo crear el vehículo', 'error')
    }
  }

  // Render del componente
  return (
    <div className="card">
      <div className="card-body">
        <h1 className="h1 mb-4">Nuevo vehículo</h1>

        {/* Formulario de vehículo reutilizable */}
        <VehicleForm
          initialData={{}}                 // No hay datos iniciales porque es un vehículo nuevo
          onSubmit={handleSubmit}          // Al enviar el form, ejecuta handleSubmit
          onCancel={() => navigate('/')}   // Si se cancela, regresa al home
        />
      </div>
    </div>
  )
}
