import { useEffect, useState } from 'react'

export default function VehicleForm({ initialData = {}, onSubmit }) {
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

  useEffect(() => { setForm(f => ({ ...f, ...initialData })) }, [initialData])

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    if (name.startsWith('location.')) {
      const key = name.split('.')[1]
      setForm(prev => ({ ...prev, location: { ...prev.location, [key]: value } }))
    } else {
      setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    }
  }

  const handleSubmit = e => {
    e.preventDefault()
    const payload = {
      ...form,
      year: Number(form.year),
      odometer: Number(form.odometer),
      location: {
        lat: Number(form.location.lat),
        lng: Number(form.location.lng)
      }
    }
    onSubmit(payload)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl bg-white p-6 rounded-xl shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        <input name="licensePlate" value={form.licensePlate} onChange={handleChange} placeholder="Placa" className="border rounded-lg p-2 w-full" required />
        <input name="make" value={form.make} onChange={handleChange}placeholder="Placa" className="border p-2 w-full" />
        <input name="make" value={form.make} onChange={handleChange} placeholder="Marca" className="border p-2 w-full" />
        <input name="model" value={form.model} onChange={handleChange} placeholder="Modelo" className="border p-2 w-full" />
        <input type="number" name="year" value={form.year} onChange={handleChange} placeholder="Año" className="border p-2 w-full" />
        <select name="status" value={form.status} onChange={handleChange} className="border p-2 w-full">
          <option>En servicio</option>
          <option>Taller</option>
          <option>Disponible</option>
        </select>
        <input type="date" name="lastService" value={form.lastService} onChange={handleChange} className="border p-2 w-full" />
        <input type="number" name="odometer" value={form.odometer} onChange={handleChange} placeholder="Kilometraje" className="border p-2 w-full" />
        <label className="flex items-center gap-2">
          <input type="checkbox" name="gpsActive" checked={form.gpsActive} onChange={handleChange} />
          GPS Activo
        </label>
        <input name="location.lat" value={form.location.lat} onChange={handleChange} placeholder="Latitud" className="border p-2 w-full" />
        <input name="location.lng" value={form.location.lng} onChange={handleChange} placeholder="Longitud" className="border p-2 w-full" />
      </div>
      <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Guardar</button>
    </form>
  )
}