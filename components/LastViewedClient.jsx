// components/LastViewedClient.jsx
'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { PROPERTIES } from '../data/properties'

export default function LastViewedClient() {
  const [last, setLast] = useState([])

  useEffect(() => {
    try {
      const arr = JSON.parse(sessionStorage.getItem('lastViewed') || '[]')
      setLast(arr)
    } catch {
      setLast([])
    }
  }, [])

  if (!last || last.length === 0) return <div style={{ marginTop: 8 }}>No recently viewed.</div>

  const items = last.map(id => PROPERTIES.find(p => p.id === id)).filter(Boolean)

  return (
    <div style={{ marginTop: 8 }}>
      <h4 style={{ margin: '8px 0' }}>Recently viewed</h4>
      {items.map(p => (
        <div key={p.id} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
          <img src={p.photo} width={64} height={44} alt="" referrerPolicy="no-referrer" style={{ objectFit: 'cover', borderRadius: 6 }} />
          <div>
            <Link href={`/property/${p.id}`}>{p.title}</Link>
            <div style={{ fontSize: 12 }}>${p.price}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
