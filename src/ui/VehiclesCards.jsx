import { Link } from 'react-router-dom'

export default function VehiclesCards({ vehicles }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {vehicles.map(v => (
        <div key={v.id} className="bg-white border rounded-xl shadow-sm p-4">
          <div className="flex items-baseline justify-between">
            <div className="font-bold text-lg">{v.licensePlate}</div>
            <span className="text-xs px-2 py-0.5 rounded-full border">{v.status}</span>
          </div>
          <div className="mt-1">{v.make} {v.model} · {v.year}</div>
          <Link to={`/vehicles/${v.id}`} className="mt-3 inline-block text-indigo-600 hover:underline">Editar</Link>
        </div>
      ))}
    </div>
  )
}