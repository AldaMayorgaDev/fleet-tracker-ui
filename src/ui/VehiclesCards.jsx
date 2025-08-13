export default function VehiclesCards({ vehicles }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {vehicles.map(v => (
        <div key={v.id} className="border rounded-lg p-4 shadow-sm">
          <div className="font-bold text-lg">{v.licensePlate}</div>
          <div>{v.make} {v.model}</div>
          <div className="text-sm text-gray-500">{v.year}</div>
          <div className="mt-2 text-sm">Estado: {v.status}</div>
        </div>
      ))}
    </div>
  )
}