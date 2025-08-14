import { useEffect, useRef } from 'react'
import L from 'leaflet'

export default function MapView({ lat, lng, height = 280, zoom = 13 }) {
  const mapRef = useRef(null)
  const mapInstance = useRef(null)
  const markerRef = useRef(null)

  useEffect(() => {
    if (!mapRef.current) return

    // Crear mapa una sola vez
    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current, {
        center: [lat || 0, lng || 0],
        zoom,
      })
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
      }).addTo(mapInstance.current)
    }

    // Crear/actualizar marker
    if (markerRef.current) {
      markerRef.current.setLatLng([lat, lng])
    } else {
      markerRef.current = L.marker([lat, lng]).addTo(mapInstance.current)
    }

    // Centrar suavemente
    mapInstance.current.flyTo([lat, lng], zoom, { duration: 0.5 })
  }, [lat, lng, zoom])

  return (
    <div
      ref={mapRef}
      className="w-full rounded-lg overflow-hidden border border-black/10"
      style={{ height }}
    />
  )
}
