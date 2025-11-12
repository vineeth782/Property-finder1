// app/page.js
'use client'
import { useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import { PROPERTIES } from '../data/properties'
import FiltersClient from '../components/FiltersClient'
// Dynamically import the map with SSR disabled to prevent window access on the server
const MapLeafletClient = dynamic(() => import('../components/MapLeafletClient'), { ssr: false })
import PropertyListClient from '../components/PropertyListClient'
import LastViewedClient from '../components/LastViewedClient'

export default function Page() {
  const [filters, setFilters] = useState({ min: 0, max: 1000, types: [], city: '' })
  const [visibleIds, setVisibleIds] = useState([])
  const [showMap, setShowMap] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  const filtered = useMemo(() => {
    return PROPERTIES.filter(p =>
      p.price >= (filters.min ?? 0) &&
      p.price <= (filters.max ?? Number.MAX_SAFE_INTEGER) &&
      (filters.types.length === 0 || filters.types.includes(p.type)) &&
      (!filters.city || p.city === filters.city)
    )
  }, [filters])

  if (showMap) {
    return (
      <div style={{ display: 'flex', height: '100vh' }}>
        <aside style={{ width: 360, overflow: 'auto', padding: 16, borderRight: '1px solid #eee', boxSizing: 'border-box' }}>
          <h2 style={{ margin: 0 }}>Property Finder</h2>
          <p style={{ marginTop: 8, marginBottom: 12, color: '#555' }}>Filters & visible list</p>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <button onClick={() => setShowMap(false)} style={{ padding: '6px 10px' }}>Back</button>
          </div>
          <FiltersClient value={filters} onChange={setFilters} />
          <h3 style={{ marginTop: 18 }}>Visible on map</h3>
          <PropertyListClient properties={PROPERTIES.filter(p => visibleIds.includes(p.id))} onSelect={(id) => setSelectedId(id)} />
          <hr style={{ margin: '12px 0' }} />
          <LastViewedClient />
        </aside>
        <main style={{ flex: 1 }}>
          <MapLeafletClient properties={filtered} selectedId={selectedId} onViewportChange={setVisibleIds} />
        </main>
      </div>
    )
  }

  return (
    <div>
      <section style={{ padding: '32px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 24, alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: 36, margin: 0, lineHeight: 1.2 }}>Property Finder</h1>
            <p style={{ color: '#555', marginTop: 8 }}>Discover entire homes and rooms perfect for any trip.</p>
            <div style={{ background: '#fff', border: '1px solid #eee', borderRadius: 16, padding: 16, marginTop: 16, boxShadow: '0 6px 24px rgba(0,0,0,0.08)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, color: '#374151', marginBottom: 6 }}>Location</label>
                  <select value={filters.city} onChange={e => setFilters(f => ({ ...f, city: e.target.value }))} style={{ width: '100%', padding: 12, border: '1px solid #e5e7eb', borderRadius: 8 }}>
                    <option value="">Any location</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Mangaluru">Mangaluru</option>
                    <option value="Udupi">Udupi</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, color: '#374151', marginBottom: 6 }}>Type</label>
                  <select value={filters.types[0] || ''} onChange={e => setFilters(f => ({ ...f, types: e.target.value ? [e.target.value] : [] }))} style={{ width: '100%', padding: 12, border: '1px solid #e5e7eb', borderRadius: 8 }}>
                    <option value="">Any type</option>
                    <option value="studio">Studio</option>
                    <option value="apartment">Apartment</option>
                    <option value="villa">Villa</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, color: '#374151', marginBottom: 6 }}>Min price</label>
                  <input type="number" placeholder="Min price" value={filters.min} onChange={e => setFilters(f => ({ ...f, min: Number(e.target.value || 0) }))} style={{ width: '100%', padding: 12, border: '1px solid #e5e7eb', borderRadius: 8 }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, color: '#374151', marginBottom: 6 }}>Max price</label>
                  <input type="number" placeholder="Max price" value={filters.max} onChange={e => setFilters(f => ({ ...f, max: Number(e.target.value || 1000) }))} style={{ width: '100%', padding: 12, border: '1px solid #e5e7eb', borderRadius: 8 }} />
                </div>
              </div>
              <button onClick={() => setShowMap(true)} style={{ marginTop: 12, width: '100%', background: '#E31C5F', color: '#fff', padding: '12px 16px', borderRadius: 10, border: 0 }}>Search</button>
            </div>
          </div>
          <div>
            <div onClick={() => { setSelectedId(PROPERTIES[0]?.id || null); setShowMap(true) }} style={{ cursor: 'pointer', overflow: 'hidden', borderRadius: 18, boxShadow: '0 12px 30px rgba(0,0,0,0.15)' }}>
              <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1600&auto=format&fit=crop" referrerPolicy="no-referrer" alt="Hero" style={{ width: '100%', height: 380, objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '0 24px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ fontSize: 24, marginBottom: 12 }}>Popular stays</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            {PROPERTIES.map(p => (
              <div key={p.id} style={{ border: '1px solid #eee', borderRadius: 12, overflow: 'hidden', background: '#fff' }}>
                <div onClick={() => { setSelectedId(p.id); setShowMap(true) }} style={{ cursor: 'pointer' }}>
                  <img src={p.photo} referrerPolicy="no-referrer" alt={p.title} style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block' }} />
                </div>
                <div style={{ padding: 10 }}>
                  <div style={{ fontWeight: 600 }}>{p.title}</div>
                  <div style={{ fontSize: 13, color: '#555' }}>${p.price}/night • {p.type}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
