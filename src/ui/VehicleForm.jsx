import { useEffect, useState } from 'react'
import { XMarkIcon, CheckIcon } from '@heroicons/react/24/outline'

export default function VehicleForm({ initialData = {}, onSubmit, onCancel }) {
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    licensePlate: '',
    make: '',
    model: '',
    year: '',
    status: 'Disponible',
    location: { lat: '', lng: '' },
    lastService: '',
    odometer: '',
    gpsActive: false,
    ...initialData
  })

  useEffect(() => {
    // sincroniza cuando llega el vehículo desde la API
    setForm(prev => ({
      ...prev,
      ...initialData,
      // asegura que location exista
      location: {
        lat: initialData?.location?.lat ?? prev.location.lat ?? '',
        lng: initialData?.location?.lng ?? prev.location.lng ?? ''
      }
    }))
  }, [initialData])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    if (name.startsWith('location.')) {
      const key = name.split('.')[1]
      setForm(prev => ({
        ...prev,
        location: { ...prev.location, [key]: value }
      }))
    } else {
      setForm(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setSaving(true)
      await onSubmit?.(form)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl">
      <div className="grid gap-4 md:grid-cols-2 bg-white p-0">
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
        <input
          type="date"
          name="lastService"
          value={form.lastService ?? ''}
          onChange={handleChange}
          className="border p-2 w-full rounded input"
        />
        <input
          type="number"
          name="odometer"
          value={form.odometer ?? ''}
          onChange={handleChange}
          placeholder="Kilometraje"
          className="border p-2 w-full rounded input"
          min="0"
        />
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

<div className="flex flex-col-reverse gap-2 sm:flex-row justify-end sm:items-center pt-4 border-t">
  <button type="button" onClick={onCancel} className="btn btn-soft justify-center" disabled={saving}>
    <XMarkIcon className="w-5 h-5" />
    <span>Cancelar</span>
  </button>
  <button type="submit" className="btn btn-primary justify-center" disabled={saving}>
    <CheckIcon className="w-5 h-5" />
    <span>{saving ? 'Guardando…' : 'Guardar'}</span>
  </button>
</div>
    </form>
  )
}
