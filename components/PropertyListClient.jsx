// components/PropertyListClient.jsx
'use client'
import Link from 'next/link'

export default function PropertyListClient({ properties = [], onSelect }) {
  if (!properties || properties.length === 0) {
    return <div style={{ marginTop: 8 }}>No properties visible.</div>
  }
  return (
    <div style={{ marginTop: 8 }}>
      {properties.map(p => (
        <div key={p.id} style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center', cursor: onSelect ? 'pointer' : 'default' }} onClick={onSelect ? () => onSelect(p.id) : undefined}>
          <img src={p.photo} alt={p.title} width={100} height={68} style={{ objectFit: 'cover', borderRadius: 6 }} />
          <div style={{ flex: 1 }}>
            {onSelect ? (
              <span style={{ fontWeight: 600 }}>{p.title}</span>
            ) : (
              <Link href={`/property/${p.id}`} style={{ fontWeight: 600 }}>{p.title}</Link>
            )}
            <div style={{ fontSize: 13 }}>${p.price}/night • {p.type}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
