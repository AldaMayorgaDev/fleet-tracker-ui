// Importa hooks de React y algunos íconos para los botones
import { useEffect, useState } from 'react'
import { XMarkIcon, CheckIcon } from '@heroicons/react/24/outline'

// Componente principal del formulario
export default function VehicleForm({ initialData = {}, onSubmit, onCancel }) {
  // Estado para saber si se está guardando (deshabilita botones, cambia texto)
  const [saving, setSaving] = useState(false)

  // Estado del formulario. Inicializa con valores vacíos y sobrescribe con initialData
  const [form, setForm] = useState({
    licensePlate: '',         // Placa
    make: '',                 // Marca
    model: '',                // Modelo
    year: '',                 // Año
    status: 'Disponible',     // Estado del vehículo
    location: { lat: '', lng: '' }, // Coordenadas
    lastService: '',          // Último servicio (fecha)
    odometer: '',             // Kilometraje
    gpsActive: false,         // GPS activo o no
    ...initialData            // Sobrescribe si initialData trae valores
  })

  // Efecto: sincroniza cuando initialData cambia (ej: después de cargar desde la API)
  useEffect(() => {
    setForm(prev => ({
      ...prev,
      ...initialData,
      // Garantiza que location siempre exista aunque no venga en initialData
      location: {
        lat: initialData?.location?.lat ?? prev.location.lat ?? '',
        lng: initialData?.location?.lng ?? prev.location.lng ?? ''
      }
    }))
  }, [initialData])

  // Handler para inputs del formulario
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    // Si es un campo de ubicación ("location.lat" o "location.lng")
    if (name.startsWith('location.')) {
      const key = name.split('.')[1] // obtiene "lat" o "lng"
      setForm(prev => ({
        ...prev,
        location: { ...prev.location, [key]: value } // actualiza solo esa coordenada
      }))
    } else {
      // Para cualquier otro campo
      setForm(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value // checkboxes usan "checked"
      }))
    }
  }

  // Handler para enviar formulario
  const handleSubmit = async (e) => {
    e.preventDefault() // Previene recarga de página
    try {
      setSaving(true)       // Muestra estado de guardado
      await onSubmit?.(form) // Llama a la función recibida por props (si existe)
    } finally {
      setSaving(false)      // Siempre desactiva "saving" al terminar
    }
  }

  // Render del formulario
  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl">
      {/* Grid de inputs, dos columnas en pantallas medianas */}
      <div className="grid gap-4 md:grid-cols-2 bg-white p-0">

        {/* Campos de texto básicos */}
        <input
          name="licensePlate"
          value={form.licensePlate ?? ''}
          onChange={handleChange}
          placeholder="Placa"
          className="border p-2 w-full rounded input"
          required
        />
        <input
          name="make"
          value={form.make ?? ''}
          onChange={handleChange}
          placeholder="Marca"
          className="border p-2 w-full rounded input"
          required
        />
        <input
          name="model"
          value={form.model ?? ''}
          onChange={handleChange}
          placeholder="Modelo"
          className="border p-2 w-full rounded input"
          required
        />

        {/* Año */}
        <input
          type="number"
          name="year"
          value={form.year ?? ''}
          onChange={handleChange}
          placeholder="Año"
          className="border p-2 w-full rounded input"
          min="1900"
          max="2100"
          required
        />

        {/* Select de estado */}
        <select
          name="status"
          value={form.status ?? 'Disponible'}
          onChange={handleChange}
          className="border p-2 w-full rounded select"
        >
          <option value="En servicio">En servicio</option>
          <option value="Taller">Taller</option>
          <option value="Disponible">Disponible</option>
        </select>

        {/* Fecha de último servicio */}
        <input
          type="date"
          name="lastService"
          value={form.lastService ?? ''}
          onChange={handleChange}
          className="border p-2 w-full rounded input"
        />

        {/* Kilometraje */}
        <input
          type="number"
          name="odometer"
          value={form.odometer ?? ''}
          onChange={handleChange}
          placeholder="Kilometraje"
          className="border p-2 w-full rounded input"
          min="0"
        />

        {/* Checkbox de GPS */}
        <label className="flex items-center gap-2 border p-2 rounded input">
          <input
            className="checkbox"
            type="checkbox"
            name="gpsActive"
            checked={!!form.gpsActive}
            onChange={handleChange}
          />
          GPS Activo
        </label>

        {/* Latitud y longitud */}
        <input
          name="location.lat"
          value={form.location?.lat ?? ''}
          onChange={handleChange}
          placeholder="Latitud"
          className="border p-2 w-full rounded input"
        />
        <input
          name="location.lng"
          value={form.location?.lng ?? ''}
          onChange={handleChange}
          placeholder="Longitud"
          className="border p-2 w-full rounded input"
        />
      </div>

      {/* Botones de acción */}
      <div className="flex flex-col-reverse gap-2 sm:flex-row justify-end sm:items-center pt-4 border-t">
        {/* Botón cancelar */}
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-soft justify-center"
          disabled={saving}
        >
          <XMarkIcon className="w-5 h-5" />
          <span>Cancelar</span>
        </button>

        {/* Botón guardar */}
        <button
          type="submit"
          className="btn btn-primary justify-center"
          disabled={saving}
        >
          <CheckIcon className="w-5 h-5" />
          {/* Texto cambia según estado */}
          <span>{saving ? 'Guardando…' : 'Guardar'}</span>
        </button>
      </div>
    </form>
  )
}
