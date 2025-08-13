import { useState, useEffect } from 'react'

export default function VehicleForm({ initialData = {}, onSubmit }) {
  const [form, setForm] = useState({
    licensePlate: '',
    make: '',
    model: '',
    year: '',
    status: 'Disponible',
    ...initialData
  })

  useEffect(() => {
    setForm(f => ({ ...f, ...initialData }))
  }, [initialData])

  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <input name="licensePlate" value={form.licensePlate} onChange={handleChange} placeholder="Placa" className="border p-2 w-full" />
      <input name="make" value={form.make} onChange={handleChange} placeholder="Marca" className="border p-2 w-full" />
      <input name="model" value={form.model} onChange={handleChange} placeholder="Modelo" className="border p-2 w-full" />
      <input type="number" name="year" value={form.year} onChange={handleChange} placeholder="Año" className="border p-2 w-full" />
      <select name="status" value={form.status} onChange={handleChange} className="border p-2 w-full">
        <option value="En servicio">En servicio</option>
        <option value="Taller">Taller</option>
        <option value="Disponible">Disponible</option>
      </select>
      <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Guardar</button>
    </form>
  )
}