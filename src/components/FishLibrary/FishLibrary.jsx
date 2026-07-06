import { useState } from 'react'
import species from '../../data/species.json'
import FishCard from './FishCard.jsx'
import FishDetail from './FishDetail.jsx'

// Beginner-likely species shown first.
const BEGINNER = ['roach', 'perch', 'gudgeon', 'rudd']

export default function FishLibrary({ scienceMode, initialId }) {
  const [selectedId, setSelectedId] = useState(initialId || null)
  const selected = species.find((s) => s.id === selectedId)
  if (selected) return <FishDetail species={selected} scienceMode={scienceMode} onBack={() => setSelectedId(null)} />

  const ordered = [...species].sort((a, b) => (BEGINNER.includes(b.id) ? 1 : 0) - (BEGINNER.includes(a.id) ? 1 : 0))

  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ FIELD GUIDE</div>
      <h1 className="h1">FISH LIBRARY</h1>
      <p className="lead">Ten UK freshwater species in interactive 3D. Rotate the fish, peel back its anatomy, learn to identify it — and how to catch it.{scienceMode ? ' · Science layer on.' : ''}</p>
      <div className="notice green">🟢 marks the <b>beginner-friendly</b> fish you're most likely to catch today.</div>
      <div className="grid">
        {ordered.map((s) => <FishCard key={s.id} species={s} beginner={BEGINNER.includes(s.id)} onSelect={setSelectedId} />)}
      </div>
    </div>
  )
}
