import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Swal from 'sweetalert2'
import { getVehicle, updateVehicle } from '../api/vehicles'
import VehicleForm from '../ui/VehicleForm'
import MapView from '../ui/MapView'

/**
 * Componente: VehicleDetail
 * - Muestra el detalle de un vehículo (modo lectura)
 * - Permite editarlo (modo edición)
 * - Renderiza un mapa con la ubicación si hay coordenadas válidas
 */
export default function VehicleDetail() {
  const { id } = useParams() // Lee el :id desde la URL
  const navigate = useNavigate() // Disponible para navegar (no se usa en este snippet)
  const [searchParams] = useSearchParams() // Lee query params (?edit=1, etc.)
  const startInEdit = searchParams.get('edit') === '1' // Si edit=1, inicia en modo edición

  // Estado local del componente
  const [vehicle, setVehicle] = useState(null)      // Datos del vehículo a mostrar/editar
  const [editMode, setEditMode] = useState(startInEdit) // Controla ver/editar
  const [saving, setSaving] = useState(false)       // Bandera de guardado (para deshabilitar UI/spinners)

  // Efecto: cargar vehículo cuando cambia el id
  useEffect(() => {
    getVehicle(id).then(setVehicle) // Obtiene y setea el vehículo
    // Podrías manejar errores aquí con .catch(...) y mostrar un mensaje de error
  }, [id])

  // Deriva y memoiza coordenadas para el mapa (evita recomputar en cada render)
  const coords = useMemo(() => {
    const lat = Number(vehicle?.location?.lat ?? 0)
    const lng = Number(vehicle?.location?.lng ?? 0)
    return { lat, lng }
  }, [vehicle])

  // Handler: guardar cambios del formulario
  const handleSave = async (form) => {
    setSaving(true)
    try {
      // Normaliza payload: asegura tipos numéricos y estructura de location
      const payload = {
        ...form,
        id: vehicle.id,                 // Garantiza que se envíe el mismo id
        year: Number(form.year),        // Convierte a número
        odometer: Number(form.odometer),
        location: {
          lat: Number(form.location?.lat),
          lng: Number(form.location?.lng),
        },
      }
      await updateVehicle(id, payload)  // Llama a la API para actualizar
      Swal.fire('Éxito', 'Vehículo actualizado', 'success') // Notifica éxito
      setVehicle(payload)               // Actualiza el estado local (optimista)
      setEditMode(false)                // Vuelve a modo lectura
      // Sugerencia: usar la respuesta real de la API si devuelve datos normalizados
      // const updated = await updateVehicle(id, payload); setVehicle(updated)
    } catch {
      Swal.fire('Error', 'No se pudo actualizar', 'error') // Notifica error
    } finally {
      setSaving(false)                  // Quita bandera de guardado
    }
  }

  // Handler: cancelar edición (descarta cambios no guardados)
  const handleCancel = () => {
    setEditMode(false)
  }

  // Estado de carga simple mientras llega el vehículo
  if (!vehicle) return <p>Cargando...</p>

  return (
    <div className="space-y-6">
      {/* Si NO estamos editando: modo lectura */}
      {!editMode ? (
        <div className="bg-white rounded-xl shadow-sm border border-black/10">
          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b border-black/10">
            <div>
              <h1 className="text-xl font-bold">Detalle del vehículo</h1>
              <p className="text-sm text-gray-500 mt-1">
                Información y ubicación actual
              </p>
            </div>
            <button
              onClick={() => setEditMode(true)} // Activa modo edición
              className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700"
              aria-label="Editar vehículo"
              disabled={saving} // Opcional: deshabilitar si está guardando
            >
              Editar
            </button>
          </div>

          {/* Contenido */}
          <div className="p-6">
            <div className="grid gap-6 md:grid-cols-2 items-start">
              {/* Datos del vehículo */}
              <div className="space-y-5">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Placa" value={vehicle.licensePlate} />
                  <Field label="Marca" value={vehicle.make} />
                  <Field label="Modelo" value={vehicle.model} />
                  <Field label="Año" value={vehicle.year} />
                  <Field label="Estado" value={vehicle.status} />
                  <Field label="Último servicio" value={vehicle.lastService} />
                  <Field label="Kilometraje" value={`${vehicle.odometer} km`} />
                  <Field label="GPS Activo" value={vehicle.gpsActive ? 'Sí' : 'No'} />
                  <Field label="Latitud" value={vehicle.location?.lat} />
                  <Field label="Longitud" value={vehicle.location?.lng} />
                </dl>

                {/* Chips/etiquetas rápidas */}
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {vehicle.make}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs bg-gray-50 text-gray-700 border border-gray-200">
                    {vehicle.model}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs bg-emerald-50 text-emerald-700 border border-emerald-100">
                    {vehicle.status}
                  </span>
                </div>
              </div>

              {/* Mapa / ubicación */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-gray-700">Ubicación</h2>
                  <span className="text-xs text-gray-500">
                    {Number(coords.lat).toFixed(4)}, {Number(coords.lng).toFixed(4)}
                  </span>
                </div>
                {/* Muestra MapView si las coordenadas son finitas; si no, placeholder */}
                {(Number.isFinite(coords.lat) && Number.isFinite(coords.lng)) ? (
                  <MapView lat={coords.lat} lng={coords.lng} height={320} />
                ) : (
                  <div className="h-[320px] rounded-lg border border-dashed border-gray-300 text-gray-500 grid place-items-center">
                    No hay coordenadas válidas.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Si estamos editando: modo edición (renderiza el formulario)
        <div className="bg-white rounded-xl p-6 shadow-sm border border-black/10">
          <h1 className="text-xl font-bold mb-4">Editar vehículo</h1>
          <VehicleForm
            key={vehicle.id}           // Forza remount del form si cambia el vehículo
            initialData={vehicle}      // Datos iniciales del formulario
            onSubmit={handleSave}      // Guardar
            onCancel={handleCancel}    // Cancelar
          />
        </div>
      )}
    </div>
  )
}

/** Componente auxiliar: Campo de sólo lectura (label + valor) */
function Field({ label, value }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-gray-500">{label}</dt>
      {/* Convierte null/undefined en '—' para evitar celdas vacías */}
      <dd className="mt-1 font-medium">{String(value ?? '—')}</dd>
    </div>
  )
}
