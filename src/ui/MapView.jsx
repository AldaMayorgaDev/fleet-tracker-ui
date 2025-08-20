import { useEffect, useRef } from 'react'
import L from 'leaflet'
export default function MapView({ lat, lng, height = 280, zoom = 13 }) {
  // useRef crea referencias mutables que persisten entre renders sin re-renderizar
  // Ref al contenedor del mapa en el DOM (div)
  const mapRef = useRef(null)
  // Ref para guardar la instancia del mapa Leaflet (para no recrearlo en cada render)
  const mapInstance = useRef(null)
  // Ref para el marcador (para actualizarlo sin crear uno nuevo cada vez)
  const markerRef = useRef(null)

  // Efecto: se ejecuta cuando cambian lat, lng o zoom
  useEffect(() => {
    // Si el div aún no existe, no hace nada
    if (!mapRef.current) return

    // --- Crear mapa una sola vez ---
    if (!mapInstance.current) {
      // Inicializa el mapa en el div referenciado
      mapInstance.current = L.map(mapRef.current, {
        center: [lat || 0, lng || 0], // coordenadas iniciales
        zoom,                         // nivel de zoom inicial
      })
      // Capa de teselas de OpenStreetMap
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
      }).addTo(mapInstance.current)
    }

    // --- Crear o actualizar el marcador ---
    if (markerRef.current) {
      // Si ya existe, mueve el marcador a las nuevas coordenadas
      markerRef.current.setLatLng([lat, lng])
    } else {
      // Si no existe, crea uno nuevo y lo añade al mapa
      markerRef.current = L.marker([lat, lng]).addTo(mapInstance.current)
    }

    // --- Centrar suavemente el mapa en las nuevas coordenadas ---
    mapInstance.current.flyTo([lat, lng], zoom, { duration: 0.5 })
  }, [lat, lng, zoom]) // Dependencias: si cambian, se actualiza

  // Renderiza el contenedor del mapa (Leaflet inyecta el canvas dentro de este div)
  return (
    <div
      ref={mapRef} // Conecta el div con mapRef para que Leaflet lo use
      className="w-full rounded-lg overflow-hidden border border-black/10"
      style={{ height }} // altura dinámica (default: 280px)
    />
  )
}
