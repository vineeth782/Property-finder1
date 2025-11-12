// app/property/[id]/page.js
import { PROPERTIES } from '../../../data/properties'

export async function generateMetadata({ params }) {
  const { id } = await params
  const property = PROPERTIES.find(p => p.id === id) || null
  if (!property) return { title: 'Property not found' }

  return {
    title: `${property.title} — Property Finder`,
    description: property.description,
    openGraph: {
      title: property.title,
      description: property.description,
      images: [property.photo]
    }
  }
}

export default function PropertyPage({ params }) {
  const id = params.id
  const property = PROPERTIES.find(p => p.id === id)

  if (!property) {
    return <div style={{ padding: 20 }}>Property not found</div>
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>{property.title}</h1>
      <img src={property.photo} alt={property.title} style={{ maxWidth: 800, width: '100%', height: 'auto', borderRadius: 8 }} />
      <p style={{ marginTop: 12 }}><strong>${property.price}</strong>/night • {property.type}</p>
      <p>{property.description}</p>
    </main>
  )
}
