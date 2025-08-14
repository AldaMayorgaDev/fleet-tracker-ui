import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Swal from 'sweetalert2'
import { getVehicle, updateVehicle } from '../api/vehicles'
import VehicleForm from '../ui/VehicleForm'
import MapView from '../ui/MapView'

export default function VehicleDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const startInEdit = searchParams.get('edit') === '1'

  const [vehicle, setVehicle] = useState(null)
  const [editMode, setEditMode] = useState(startInEdit)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getVehicle(id).then(setVehicle)
  }, [id])

  const coords = useMemo(() => {
    const lat = Number(vehicle?.location?.lat ?? 0)
    const lng = Number(vehicle?.location?.lng ?? 0)
    return { lat, lng }
  }, [vehicle])

  const handleSave = async (form) => {
    setSaving(true)
    try {
      // Sanitizar algunos campos numéricos/dates si vienen como string
      const payload = {
        ...form,
        year: Number(form.year),
        odometer: Number(form.odometer),
        location: {
          lat: Number(form.location?.lat),
          lng: Number(form.location?.lng),
        },
      }
      await updateVehicle(id, payload)
      Swal.fire('Éxito', 'Vehículo actualizado', 'success')
      setVehicle(payload)
      setEditMode(false)
    } catch {
      Swal.fire('Error', 'No se pudo actualizar', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setEditMode(false)
  }

  if (!vehicle) return <p>Cargando...</p>

  return (
    <div className="space-y-6">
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
        onClick={() => setEditMode(true)}
        className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700"
        aria-label="Editar vehículo"
      >
        Editar
      </button>
    </div>

    {/* Contenido: info + mapa en la misma card */}
    <div className="p-6">
      <div className="grid gap-6 md:grid-cols-2 items-start">
        {/* Columna izquierda: datos */}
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

          {/* Badges/etiquetas opcionales para look pro */}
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

        {/* Columna derecha: mapa (misma card) */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-700">Ubicación</h2>
            <span className="text-xs text-gray-500">
              {Number(coords.lat).toFixed(4)}, {Number(coords.lng).toFixed(4)}
            </span>
          </div>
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
  <div className="bg-white rounded-xl p-6 shadow-sm border border-black/10">
    <h1 className="text-xl font-bold mb-4">Editar vehículo</h1>
    <VehicleForm
      initialData={vehicle}
      onSubmit={handleSave}
      onCancel={handleCancel}
    />
  </div>
)}
    </div>
  )
}

/** Campo de sólo lectura (modo ver) */
function Field({ label, value }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-gray-500">{label}</dt>
      <dd className="mt-1 font-medium">{String(value ?? '—')}</dd>
    </div>
  )
}

