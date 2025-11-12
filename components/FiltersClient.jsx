// components/FiltersClient.jsx
'use client'

export default function FiltersClient({ value = { min: 0, max: 1000, types: [], city: '' }, onChange }) {
  const { min = 0, max = 1000, types = [], city = '' } = value || {}
  const type = types[0] || ''

  function apply() {
    onChange({ min: Number(min || 0), max: Number(max || 1000), types: type ? [type] : [], city })
  }

  function reset() {
    onChange({ min: 0, max: 1000, types: [], city: '' })
  }

  return (
    <div style={{ marginTop: 12 }}>
      <label style={{ display: 'block', fontSize: 13 }}>Type</label>
      <select value={type} onChange={e => { const val = e.target.value; onChange({ min: Number(min||0), max: Number(max||1000), types: val ? [val] : [], city }) }} style={{ width: '100%', marginBottom: 8 }}>
        <option value=''>Any</option>
        <option value='studio'>Studio</option>
        <option value='apartment'>Apartment</option>
        <option value='villa'>Villa</option>
      </select>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={apply} style={{ flex: 1 }}>Apply</button>
        <button onClick={reset} style={{ flex: 1 }}>Reset</button>
      </div>
    </div>
  )
}
