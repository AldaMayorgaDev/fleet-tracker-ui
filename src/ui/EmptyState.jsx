// Exporta por defecto un componente funcional llamado "EmptyState".
// Desestructura la prop "message" y asigna un valor por defecto: 'No hay datos disponibles'.
export default function EmptyState({ message = 'No hay datos disponibles' }) {
  return (
    <div className="text-center py-8 text-gray-500">
      <p>{message}</p>
    </div>
  )
}