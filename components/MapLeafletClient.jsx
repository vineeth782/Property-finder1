// components/MapLeafletClient.jsx
'use client'
import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import Link from 'next/link'

function ViewportWatcher({ properties, onViewportChange }) {
  // react-leaflet hook to get map and watch moveend
  useMapEvents({
    moveend: (e) => {
      const map = e.target
      const bounds = map.getBounds()
      const visible = properties.filter(p => bounds.contains([p.lat, p.lng])).map(p => p.id)
      onViewportChange && onViewportChange(visible)
    },
    zoomend: (e) => {
      const map = e.target
      const bounds = map.getBounds()
      const visible = properties.filter(p => bounds.contains([p.lat, p.lng])).map(p => p.id)
      onViewportChange && onViewportChange(visible)
    }
  })
  return null
}

export default function MapLeafletClient({ properties = [], selectedId = null, onViewportChange }) {
  const mapRef = useRef(null)
  const [popupProperty, setPopupProperty] = useState(null)

  // set initial visible and fit bounds after mount or when properties change
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    if (properties.length > 0) {
      try {
        const pts = properties.map(p => [p.lat, p.lng])
        map.fitBounds(pts, { padding: [40, 40] })
      } catch {}
    }
    try {
      const bounds = map.getBounds()
      const visible = properties.filter(p => bounds.contains([p.lat, p.lng])).map(p => p.id)
      onViewportChange && onViewportChange(visible)
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [properties])

  // Focus a selected property and open its popup
  useEffect(() => {
    if (!selectedId || !mapRef.current) return
    const p = properties.find(x => x.id === selectedId)
    if (!p) return
    const map = mapRef.current
    try {
      map.flyTo([p.lat, p.lng], Math.max(map.getZoom(), 14), { duration: 0.6 })
      setPopupProperty(p)
      try {
        const arr = JSON.parse(sessionStorage.getItem('lastViewed') || '[]')
        const newArr = [p.id, ...arr.filter(a => a !== p.id)].slice(0, 10)
        sessionStorage.setItem('lastViewed', JSON.stringify(newArr))
      } catch {}
    } catch {}
  }, [selectedId, properties])

  function handleMarkerClick(p) {
    setPopupProperty(p)
    // update sessionStorage lastViewed
    try {
      const arr = JSON.parse(sessionStorage.getItem('lastViewed') || '[]')
      const newArr = [p.id, ...arr.filter(a => a !== p.id)].slice(0, 10)
      sessionStorage.setItem('lastViewed', JSON.stringify(newArr))
    } catch {}
  }

  // basic center
  const center = properties.length > 0 ? [properties[0].lat, properties[0].lng] : [12.9716, 77.5946]

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <MapContainer
        center={center}
        zoom={12}
        style={{ width: '100%', height: '100%' }}
        whenCreated={(mapInstance) => {
          mapRef.current = mapInstance
          // compute visible as soon as map is ready
          mapInstance.once('load', () => {
            try {
              const bounds = mapInstance.getBounds()
              const visible = properties.filter(p => bounds.contains([p.lat, p.lng])).map(p => p.id)
              onViewportChange && onViewportChange(visible)
            } catch {}
          })
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        />

        <ViewportWatcher properties={properties} onViewportChange={onViewportChange} />

        {properties.map(p => (
          <CircleMarker
            key={p.id}
            center={[p.lat, p.lng]}
            radius={8}
            pathOptions={{ color: '#d33', fillColor: '#d33', fillOpacity: 0.9 }}
            eventHandlers={{
              click: () => handleMarkerClick(p)
            }}
          >
            {/* inline popup attached to marker (also we render floating popup below) */}
            {/* (You may choose to only use the floating popup) */}
          </CircleMarker>
        ))}

        {/* Floating popup anchored to selected property */}
        {popupProperty && (
          <Popup position={[popupProperty.lat, popupProperty.lng]} onClose={() => setPopupProperty(null)}>
            <div style={{ width: 260 }}>
              <img src={popupProperty.photo} alt={popupProperty.title} referrerPolicy="no-referrer" style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 6 }} />
              <div style={{ paddingTop: 8 }}>
                <strong>{popupProperty.title}</strong>
                <div style={{ fontSize: 13, color: '#555' }}>${popupProperty.price}/night • {popupProperty.type}</div>
                <p style={{ marginTop: 8, marginBottom: 8, fontSize: 13 }}>{popupProperty.description}</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Link href={`/property/${popupProperty.id}`} style={{ flex: 1, padding: '8px 10px', background: '#0070f3', color: '#fff', textAlign: 'center', borderRadius: 6, textDecoration: 'none' }}>View</Link>
                  <button onClick={() => setPopupProperty(null)} style={{ flex: 1 }}>Close</button>
                </div>
              </div>
            </div>
          </Popup>
        )}
      </MapContainer>
    </div>
  )
}

// focus and open popup when selectedId changes
// keep outside component body? Needs mapRef and properties; easiest is inside via an extra effect above return
