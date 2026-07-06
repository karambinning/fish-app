import { useState, useMemo, useRef } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import species from '../../data/species.json'
import spots from '../../data/spots.json'

const todayStr = () => new Date().toISOString().slice(0, 10)
const nowTime = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
const blank = () => ({ date: todayStr(), species: 'roach', weight: '', length: '', location: spots[0].id, bait: 'Maggot', method: 'Float', notes: '', photo: '' })
const nameOf = (id) => species.find((s) => s.id === id)?.commonName || id
const spotOf = (id) => spots.find((s) => s.id === id)?.name || id

// Downscale a chosen photo to ~720px JPEG so localStorage isn't blown on a big day.
function readPhoto(file) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const max = 720
      const scale = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      resolve(c.toDataURL('image/jpeg', 0.7))
    }
    img.onerror = () => resolve('')
    img.src = URL.createObjectURL(file)
  })
}

export default function CatchLog() {
  const [log, setLog] = useLocalStorage('fish.catches', [])
  const [form, setForm] = useState(blank())
  const [adding, setAdding] = useState(false)
  const fileRef = useRef()

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const onPhoto = async (e) => { const f = e.target.files?.[0]; if (f) { const photo = await readPhoto(f); setForm((p) => ({ ...p, photo })) } }
  const save = () => { setLog((l) => [{ ...form, id: Date.now(), t: Date.now() }, ...l]); setForm(blank()); setAdding(false) }
  const quickAdd = (sid) => setLog((l) => [{ ...blank(), species: sid, id: Date.now(), t: Date.now() }, ...l])
  const remove = (id) => setLog((l) => l.filter((c) => c.id !== id))

  const today = todayStr()
  const todays = log.filter((c) => c.date === today)
  const weightG = (c) => { // rough grams for "biggest" — accepts "8 oz", "1 lb 4 oz", "120 g", "0.5 lb"
    if (!c.weight) return 0
    const s = String(c.weight).toLowerCase()
    const lb = parseFloat((s.match(/([\d.]+)\s*lb/) || [])[1] || 0)
    const oz = parseFloat((s.match(/([\d.]+)\s*oz/) || [])[1] || 0)
    const g = parseFloat((s.match(/([\d.]+)\s*g/) || [])[1] || 0)
    return lb * 453.6 + oz * 28.35 + g || (parseFloat(s) || 0)
  }
  const biggestToday = todays.reduce((a, c) => (weightG(c) > weightG(a || {}) ? c : a), null)

  const shareText = () => {
    const counts = todays.reduce((m, c) => ({ ...m, [c.species]: (m[c.species] || 0) + 1 }), {})
    const breakdown = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([id, n]) => `${nameOf(id)} ×${n}`).join(', ')
    const big = biggestToday?.weight ? ` · biggest ${biggestToday.weight}` : ''
    return `🎣 ${todays.length} fish today on the River Soar — ${breakdown}${big}. (via FISH · KAMPING)`
  }
  const shareToday = async () => {
    const text = shareText()
    try {
      if (navigator.share) { await navigator.share({ text }) }
      else { await navigator.clipboard.writeText(text); window.alert('Copied — paste it to your group chat:\n\n' + text) }
    } catch { /* user cancelled share */ }
  }

  const bests = useMemo(() => {
    const m = {}
    for (const c of log) { const w = weightG(c); if (w > 0 && (!m[c.species] || w > weightG(m[c.species]))) m[c.species] = c }
    return Object.entries(m).sort((a, b) => weightG(b[1]) - weightG(a[1]))
  }, [log])

  const byDate = useMemo(() => {
    const g = {}
    for (const c of log) (g[c.date] ||= []).push(c)
    return Object.entries(g).sort((a, b) => (a[0] < b[0] ? 1 : -1))
  }, [log])

  return (
    <div className="page">
      <div className="kicker">KAMPING ▸ FISH ▸ JOURNAL</div>
      <h1 className="h1">FIELD JOURNAL</h1>
      <p className="lead">Log every fish — species, size, spot, bait, photo. It builds your personal bests, your progression, and a real record of the day. Saved on this device only.</p>

      {/* TODAY */}
      <div className="panel green">
        <div className="panel-h"><span className="ico">📅</span><span className="ttl green">Today</span><span className="meta">{nowTime()}</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
          {[['Fish', todays.length], ['Species', new Set(todays.map((c) => c.species)).size], ['Biggest', biggestToday?.weight || '—']].map(([k, v]) => (
            <div key={k} style={{ textAlign: 'center', border: '1px solid var(--border)', padding: '10px 4px' }}>
              <div className="display" style={{ fontSize: 26, color: 'var(--green)' }}>{v}</div>
              <div style={{ fontSize: 8, letterSpacing: 2, color: 'var(--text-3)', textTransform: 'uppercase' }}>{k}</div>
            </div>
          ))}
        </div>
        {todays.length > 0 && (
          <div style={{ display: 'flex', gap: 9, marginTop: 11, flexWrap: 'wrap' }}>
            <button className="cta" style={{ flex: 1, justifyContent: 'center' }} onClick={shareToday}>📤 Share today&rsquo;s catches</button>
            <a className="cta" style={{ background: '#25d366', borderColor: '#25d366', color: '#04210f', flex: 1, justifyContent: 'center' }} href={`https://wa.me/?text=${encodeURIComponent(shareText())}`} target="_blank" rel="noreferrer">WhatsApp →</a>
          </div>
        )}
      </div>

      {/* QUICK ADD */}
      <div className="panel">
        <div className="panel-h"><span className="ico">⚡</span><span className="ttl cyan">Quick log</span><span className="meta">TAP TO ADD NOW</span></div>
        <div className="chiprow">
          {species.map((s) => <button key={s.id} className="pill cyan" style={{ padding: '7px 11px' }} onClick={() => quickAdd(s.id)}>＋ {s.commonName}</button>)}
        </div>
        {!adding && <button className="cta block" style={{ marginTop: 11 }} onClick={() => setAdding(true)}>＋ Add with details &amp; photo</button>}
      </div>

      {adding && (
        <div className="panel">
          <div className="panel-h"><span className="ico">🪝</span><span className="ttl cyan">New catch</span></div>
          <div className="field"><label className="lbl">Species</label><select className="fld" value={form.species} onChange={set('species')}>{species.map((s) => <option key={s.id} value={s.id}>{s.commonName}</option>)}</select></div>
          <div style={{ display: 'flex', gap: 11 }}>
            <div className="field" style={{ flex: 1 }}><label className="lbl">Weight</label><input className="fld" value={form.weight} onChange={set('weight')} placeholder="e.g. 8 oz" /></div>
            <div className="field" style={{ flex: 1 }}><label className="lbl">Length (cm)</label><input className="fld" value={form.length} onChange={set('length')} placeholder="18" /></div>
          </div>
          <div className="field"><label className="lbl">Location</label><select className="fld" value={form.location} onChange={set('location')}>{spots.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
          <div style={{ display: 'flex', gap: 11 }}>
            <div className="field" style={{ flex: 1 }}><label className="lbl">Bait</label><input className="fld" value={form.bait} onChange={set('bait')} /></div>
            <div className="field" style={{ flex: 1 }}><label className="lbl">Method</label><input className="fld" value={form.method} onChange={set('method')} /></div>
          </div>
          <div className="field"><label className="lbl">Notes</label><input className="fld" value={form.notes} onChange={set('notes')} placeholder="Swim, weather, story…" /></div>
          <div className="field">
            <label className="lbl">Photo</label>
            <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={onPhoto} style={{ display: 'none' }} />
            <button className="cta ghost" onClick={() => fileRef.current?.click()}>📷 {form.photo ? 'Change photo' : 'Add a photo'}</button>
            {form.photo && <img src={form.photo} alt="" style={{ display: 'block', maxHeight: 130, marginTop: 8, border: '1px solid var(--border)' }} />}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="cta" onClick={save}>Save catch</button>
            <button className="cta ghost" onClick={() => { setAdding(false); setForm(blank()) }}>Cancel</button>
          </div>
        </div>
      )}

      {log.length === 0 && <div className="notice green">No catches logged yet. Land your first fish today, then record it — it&rsquo;ll start your collection and rank. 🎣</div>}

      {bests.length > 0 && (
        <>
          <div className="sec-label">Personal bests</div>
          <div className="panel">
            {bests.map(([sid, c]) => <div className="kv" key={sid}><span className="k">{nameOf(sid)}</span><span className="v cyan">{c.weight} · {spotOf(c.location)}</span></div>)}
          </div>
        </>
      )}

      {byDate.map(([date, items]) => (
        <div key={date}>
          <div className="sec-label">{date === today ? 'Today' : date} · {items.length} fish</div>
          {items.map((c) => (
            <div className="spot" key={c.id} style={{ alignItems: 'flex-start' }}>
              {c.photo ? <img src={c.photo} alt="" className="spot-pin" style={{ objectFit: 'cover', padding: 0 }} /> : <div className="spot-pin">🐟</div>}
              <div className="spot-i">
                <div className="spot-n">{nameOf(c.species)} {c.weight && <span className="mono" style={{ color: 'var(--cyan)', fontSize: 12 }}>· {c.weight}</span>}</div>
                <div className="spot-w">{c.t ? new Date(c.t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : c.date} · {spotOf(c.location)} · {c.bait}/{c.method}{c.notes ? ` · ${c.notes}` : ''}</div>
              </div>
              <button className="back" style={{ margin: 0, padding: '5px 9px' }} onClick={() => remove(c.id)}>✕</button>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
