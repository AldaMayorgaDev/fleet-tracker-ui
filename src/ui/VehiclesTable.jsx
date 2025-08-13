import { Link } from 'react-router-dom'
export default function VehiclesTable({ vehicles }) {
  return (
    <table className="w-full border-collapse border border-gray-300">
      <thead className="bg-gray-100">
        <tr>
          <th className="border p-2">Placa</th>
          <th className="border p-2">Marca</th>
          <th className="border p-2">Modelo</th>
          <th className="border p-2">Año</th>
          <th className="border p-2">Estado</th>
        </tr>
      </thead>
      <tbody>
        {vehicles.map(v => (
          <tr key={v.id}>
            <td className="border p-2">{v.licensePlate}</td>
            <td className="border p-2">{v.make}</td>
            <td className="border p-2">{v.model}</td>
            <td className="border p-2">{v.year}</td>
            <td className="border p-2">{v.status}</td>
            <td className="border p-2">
  <Link to={`/vehicles/${v.id}`} className="text-indigo-600 hover:underline">Editar</Link>
</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}