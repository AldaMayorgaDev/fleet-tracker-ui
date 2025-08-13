import { Link } from 'react-router-dom'

export default function VehiclesTable({ vehicles }) {
  return (
    <div className="overflow-x-auto bg-white border rounded-xl shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            {['Placa','Marca','Modelo','Año','Estado','Acciones'].map(h => (
              <th key={h} className="px-3 py-2 text-left font-medium text-gray-700">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {vehicles.map(v => (
            <tr key={v.id} className="border-t last:border-b-0 hover:bg-gray-50">
              <td className="px-3 py-2 font-medium">{v.licensePlate}</td>
              <td className="px-3 py-2">{v.make}</td>
              <td className="px-3 py-2">{v.model}</td>
              <td className="px-3 py-2">{v.year}</td>
              <td className="px-3 py-2">{v.status}</td>
              <td className="px-3 py-2">
                <Link to={`/vehicles/${v.id}`} className="text-indigo-600 hover:underline">Editar</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}