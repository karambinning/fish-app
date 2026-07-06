import { useState, useEffect } from 'react'
import Today from './components/Today/Today.jsx'
import FishLibrary from './components/FishLibrary/FishLibrary.jsx'
import SpotFinder from './components/SpotFinder/SpotFinder.jsx'
import Gear from './components/Gear/Gear.jsx'
import Rules from './components/Rules/Rules.jsx'
import Conditions from './components/Conditions/Conditions.jsx'
import Academy from './components/Academy/Academy.jsx'
import History from './components/History/History.jsx'
import CatchLog from './components/CatchLog/CatchLog.jsx'
import About from './components/About/About.jsx'
import Session from './components/Session/Session.jsx'
import Progress from './components/Progress/Progress.jsx'
import Setup from './components/Setup/Setup.jsx'
import Waterside from './components/Waterside/Waterside.jsx'
import FishID from './components/FishID/FishID.jsx'
import Knots from './components/Knots/Knots.jsx'
import Safety from './components/Safety/Safety.jsx'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { useWeather, scoreConditions } from './hooks/useWeather.js'
import { useRiver } from './hooks/useRiver.js'
import { useGeolocation } from './hooks/useGeolocation.js'
import { riverSeason } from './lib/season.js'

const MODULES = [
  { id: 'today', icon: '◎', label: 'FIELD ORDERS', group: 'TODAY' },
  { id: 'session', icon: '▶', label: 'LIVE SESSION', group: 'TODAY' },
  { id: 'conditions', icon: '📡', label: 'CONDITIONS', group: 'TODAY' },
  { id: 'spots', icon: '📍', label: 'VENUE RECON', group: 'INTEL' },
  { id: 'library', icon: '🐟', label: 'TARGET DOSSIERS', group: 'INTEL' },
  { id: 'identify', icon: '🔬', label: 'WHAT DID I CATCH?', group: 'INTEL' },
  { id: 'gear', icon: '🎣', label: 'TACKLE INTEL', group: 'KIT' },
  { id: 'setup', icon: '🧰', label: 'RIG & REEL', group: 'KIT' },
  { id: 'knots', icon: '🪢', label: 'KNOTS', group: 'KIT' },
  { id: 'rules', icon: '⚖', label: 'REGULATIONS', group: 'KIT' },
  { id: 'safety', icon: '⚠', label: 'SAFETY', group: 'KIT' },
  { id: 'progress', icon: '★', label: 'PROGRESSION', group: 'JOURNEY' },
  { id: 'catch', icon: '🪝', label: 'FIELD JOURNAL', group: 'JOURNEY' },
  { id: 'academy', icon: '◈', label: 'ACADEMY', group: 'JOURNEY' },
  { id: 'history', icon: '📜', label: 'HERITAGE', group: 'ARCHIVE' },
  { id: 'about', icon: '⛺', label: 'ABOUT', group: 'ARCHIVE' },
]

function useClock() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => { const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id) }, [])
  return t
}

function Sidebar({ open, tab, setTab, scienceMode, setScienceMode, condScore, river, season }) {
  let lastGroup = null
  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <nav style={{ padding: '6px 0', flex: 1 }}>
        {MODULES.map((m) => {
          const showGroup = m.group !== lastGroup; lastGroup = m.group
          return (
            <div key={m.id}>
              {showGroup && <div className="sb-group">{m.group}</div>}
              <button className={`sb-item ${tab === m.id ? 'active' : ''}`} onClick={() => setTab(m.id)}>
                <span className="ic">{m.icon}</span>{m.label}
                {(m.id === 'today' || m.id === 'session') && <span className="badge">●</span>}
              </button>
            </div>
          )
        })}
      </nav>
      <div className="sb-status">
        <div className="sb-srow"><span className="k">SYSTEM</span><span className="v">ONLINE</span></div>
        <div className="sb-srow"><span className="k">CONDITIONS</span><span className="v cyan">{condScore ? `${condScore}/10` : '—'}</span></div>
        <div className="sb-srow"><span className="k">SOAR LEVEL</span><span className={`v ${river?.state === 'HIGH & COLOURED' ? 'warn' : 'cyan'}`}>{river?.loading ? '…' : river?.state || 'N/A'}</span></div>
        <div className="sb-srow"><span className="k">RIVERS</span><span className={`v ${season?.closed ? 'warn' : ''}`}>{season?.closed ? 'CLOSED→16 JUN' : 'OPEN'}</span></div>
        <div className="sb-srow"><span className="k">LICENCE</span><span className="v warn">REQUIRED</span></div>
        <button className={`sci ${scienceMode ? 'on' : ''}`} style={{ marginTop: 8, width: '100%', justifyContent: 'center' }} onClick={() => setScienceMode((v) => !v)}>
          <span className="sw"><span className="kn" /></span>SCIENCE LAYER
        </button>
        <div style={{ marginTop: 8, fontSize: 6, color: '#1e3a5f', letterSpacing: 2, textAlign: 'center' }}>FISH · KAMPING · v0.3</div>
      </div>
    </aside>
  )
}

export default function App() {
  const [tab, setTab] = useState('today')
  const [open, setOpen] = useState(false)
  const [libSpecies, setLibSpecies] = useState(null)
  const [waterside, setWaterside] = useState(false)
  const [scienceMode, setScienceMode] = useLocalStorage('fish.scienceMode', false)
  const clock = useClock()
  const geo = useGeolocation()
  // Conditions follow your GPS position when available; fall back to Loughborough.
  const weather = useWeather(geo.lat ?? 52.7721, geo.lon ?? -1.2062)
  const river = useRiver()
  const cond = scoreConditions(weather)
  const season = riverSeason()

  const go = (id, arg) => { setTab(id); if (id === 'library') setLibSpecies(arg || null); setOpen(false); document.querySelector('.main')?.scrollTo({ top: 0 }) }
  const activeLabel = MODULES.find((m) => m.id === tab)?.label || ''

  // WATERSIDE MODE — full takeover, no shell/sidebar/3D, one-handed at the bank
  if (waterside) return <Waterside onExit={() => setWaterside(false)} weather={weather} river={river} />

  return (
    <div className="shell">
      <header className="topbar">
        <div className="tb-cell tb-burger-cell"><button className="tb-burger" onClick={() => setOpen((o) => !o)}>☰</button></div>
        <div className="tb-cell"><span className="tb-brand">FISH</span></div>
        <div className="tb-cell tb-hide-m"><span className="tb-crumb">K·A·M ▸ KAMPING ▸ <b>FISH</b></span></div>
        <div className="tb-cell tb-hide-m"><span className="tb-dot pulse-dot" /><span className="tb-live">LIVE</span></div>
        <div className="tb-grow"><span className="tb-tab">{activeLabel}</span><button className="ws-trigger" style={{ marginLeft: 'auto' }} onClick={() => setWaterside(true)}>🎣 AT THE WATER</button></div>
        <div className="tb-cell"><div><div className="tb-clock mono">{clock.toLocaleTimeString('en-GB')}</div><div className="d tb-hide-m">{clock.toLocaleDateString('en-GB')} · SOAR</div></div></div>
        <div className="tb-cell tb-hide-m"><span className="tb-beta">BETA</span></div>
      </header>

      <div className="body">
        {open && <div className="scrim" onClick={() => setOpen(false)} />}
        <Sidebar open={open} tab={tab} setTab={go} scienceMode={scienceMode} setScienceMode={setScienceMode} condScore={cond?.score} river={river} season={season} />

        <main className="main">
          <div className="main-inner">
            {tab === 'today' && <Today onNavigate={go} weather={weather} cond={cond} river={river} />}
            {tab === 'session' && <Session onNavigate={go} />}
            {tab === 'spots' && <SpotFinder geo={geo} />}
            {tab === 'library' && <FishLibrary scienceMode={scienceMode} initialId={libSpecies} />}
            {tab === 'identify' && <FishID onNavigate={go} />}
            {tab === 'gear' && <Gear />}
            {tab === 'setup' && <Setup onNavigate={go} />}
            {tab === 'knots' && <Knots />}
            {tab === 'safety' && <Safety />}
            {tab === 'conditions' && <Conditions river={river} />}
            {tab === 'rules' && <Rules />}
            {tab === 'progress' && <Progress onNavigate={go} />}
            {tab === 'academy' && <Academy />}
            {tab === 'history' && <History />}
            {tab === 'catch' && <CatchLog />}
            {tab === 'about' && <About />}
          </div>
        </main>
      </div>
    </div>
  )
}
