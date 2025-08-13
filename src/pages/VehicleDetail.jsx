import { useParams } from 'react-router-dom'
export default function VehicleDetail() {
  const { id } = useParams()
  return <h1 className="text-xl">Detalle del vehículo {id}</h1>
}