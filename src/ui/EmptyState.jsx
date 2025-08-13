export default function EmptyState({ message = 'No hay datos disponibles' }) {
  return (
    <div className="text-center py-8 text-gray-500">
      <p>{message}</p>
    </div>
  )
}