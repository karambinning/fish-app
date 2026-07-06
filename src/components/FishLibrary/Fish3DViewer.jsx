import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

/* ============================================================
   Procedural, anatomically-shaped UK coarse fish.
   Body = a fusiform, laterally-compressed surface (pointed snout
   + tapered caudal peduncle) built parametrically, with
   countershaded vertex colours. Fins, eyes and barbels attach to
   the real body surface. Systems: EXTERNAL / SKELETON / ORGANS /
   SENSORY, with clickable anatomy hotspots.
   ============================================================ */

// hex -> THREE.Color
const col = (h) => new THREE.Color(h)

// Per-species body profile from shape flags → distinct silhouettes.
// k = peak position (lower = mass forward), power = fullness, rmin = peduncle/snout
// thickness, belly = ventral sag.
function profileParams(s) {
  if (s.slab) return { k: 0.6, power: 0.78, rmin: 0.09, belly: 0.24 }            // bream — deep slab
  if (s.rearDorsal) return { k: 0.82, power: 1.18, rmin: 0.035, belly: 0.09 }    // pike — long, slim, pointed
  if (s.underslungMouth) return { k: 0.72, power: 1.08, rmin: 0.05, belly: 0.05 } // barbel — streamlined, flat belly
  if (s.roundTail) return { k: 0.6, power: 0.82, rmin: 0.08, belly: 0.2 }        // tench — full, round
  if (s.barbels > 0 && s.depth >= 1) return { k: 0.6, power: 0.82, rmin: 0.09, belly: 0.2 } // carp — full
  if (s.bigMouth) return { k: 0.72, power: 1.0, rmin: 0.05, belly: 0.12 }        // chub
  if (s.barbels > 0) return { k: 0.74, power: 1.06, rmin: 0.05, belly: 0.06 }    // gudgeon — streamlined
  return { k: 0.62, power: 1.05, rmin: 0.05, belly: 0.16 }                       // perch / roach / rudd
}

// Body cross-section radius along the fish (u: 0 = snout, 1 = tail tip)
function Rprof(u, s) {
  const p = profileParams(s)
  return Math.max(p.rmin, Math.sin(Math.PI * Math.pow(u, p.k)) ** p.power)
}
function bodyX(u, Lh) { return (0.46 - u) * 2 * Lh }       // head at +x
function bellyDrop(u, s) { return (1 - Math.cos(Math.PI * Math.min(1, u * 1.4))) * profileParams(s).belly }

// A point on the body surface — used to anchor fins, eyes, lateral line.
function surf(u, vAng, s) {
  const R = Rprof(u, s)
  return [
    bodyX(u, s.length),
    Math.cos(vAng) * R * s.depth - bellyDrop(u, s) * s.depth,
    Math.sin(vAng) * R * s.width,
  ]
}

function buildBody(s, palette) {
  const Nu = 96, Nv = 28
  const pos = [], colr = [], idx = []
  const cBack = col(palette.back), cBody = col(palette.body), cBelly = col(palette.belly)
  for (let i = 0; i <= Nu; i++) {
    const u = i / Nu
    const R = Rprof(u, s)
    for (let j = 0; j <= Nv; j++) {
      const v = (j / Nv) * Math.PI * 2
      const x = bodyX(u, s.length)
      const y = Math.cos(v) * R * s.depth - bellyDrop(u, s) * s.depth
      const z = Math.sin(v) * R * s.width
      pos.push(x, y, z)
      // countershading: dark back (top, cos v ~ +1), pale belly (bottom)
      const t = (Math.cos(v) + 1) / 2 // 1 top, 0 bottom
      const c = t > 0.55 ? cBody.clone().lerp(cBack, (t - 0.55) / 0.45)
        : cBelly.clone().lerp(cBody, t / 0.55)
      colr.push(c.r, c.g, c.b)
    }
  }
  const row = Nv + 1
  for (let i = 0; i < Nu; i++) {
    for (let j = 0; j < Nv; j++) {
      const a = i * row + j, b = a + row
      idx.push(a, b, a + 1, a + 1, b, b + 1)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

// A soft, slightly-curved fin built from a flat Shape (thin in z).
function finGeom(len, ht, sweep = 0.35, fork = false) {
  const sh = new THREE.Shape()
  sh.moveTo(0, 0)
  sh.quadraticCurveTo(len * 0.5, ht, len, ht * sweep)
  if (fork) { sh.lineTo(len * 0.78, 0); sh.lineTo(len, -ht * sweep) }
  sh.quadraticCurveTo(len * 0.5, -ht * 0.15, 0, 0)
  return new THREE.ShapeGeometry(sh)
}

function Hotspot({ position, color, onClick }) {
  const ref = useRef()
  useFrame(({ clock }) => { if (ref.current) ref.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 3) * 0.18) })
  return (
    <mesh ref={ref} position={position}
      onClick={(e) => { e.stopPropagation(); onClick() }}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { document.body.style.cursor = 'auto' }}>
      <sphereGeometry args={[0.11, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} toneMapped={false} />
    </mesh>
  )
}

function Fish({ species, mode, onHotspot }) {
  const group = useRef()
  const s = species.shape
  const p = species.palette
  const body = useMemo(() => buildBody(s, p), [species.id])
  const fit = 1.7 / s.length

  useFrame((_, dt) => { if (group.current) group.current.rotation.y += dt * 0.22 })

  const finMat = (extra = {}) => ({ color: p.fin, side: THREE.DoubleSide, roughness: 0.6, transparent: true, opacity: mode === 'external' ? 0.92 : 0.16, ...extra })

  // anatomy hotspots mapped to biology fields
  const eye = surf(0.1, 0.7, s)
  const gill = surf(0.2, Math.PI / 2, s)
  const spots = [
    { pos: [eye[0], eye[1] + 0.05, eye[2] + 0.05], c: '#60a5fa', label: 'Eye & sensory system', text: species.biology.sensory },
    { pos: [gill[0], gill[1] * 0.2, gill[2] + 0.05], c: '#34d399', label: 'Gills (respiration)', text: species.biology.respiratory },
    { pos: [bodyX(0.32, s.length), -s.depth * 0.34, s.width * 0.34], c: '#f87171', label: 'Heart (circulation)', text: species.biology.cardiovascular },
    { pos: [bodyX(0.46, s.length), s.depth * 0.12, s.width * 0.3], c: '#c0c0c0', label: 'Swim bladder', text: species.biology.swimBladder },
    { pos: [surf(0.03, Math.PI, s)[0], surf(0.03, Math.PI, s)[1], 0], c: '#fbbf24', label: 'Mouth (feeding)', text: species.biology.feeding },
  ]

  // lateral line dots along the flank
  const lateral = []
  for (let i = 0; i <= 12; i++) {
    const u = 0.2 + (i / 12) * 0.72
    lateral.push(surf(u, Math.PI / 2, s), surf(u, -Math.PI / 2, s))
  }

  return (
    <group ref={group} scale={fit}>
      {/* BODY */}
      <mesh geometry={body}>
        <meshStandardMaterial
          vertexColors={mode === 'external'}
          color={mode === 'skeleton' ? '#9fb6d6' : mode === 'sensory' ? '#5b6b82' : mode === 'organs' ? p.body : '#ffffff'}
          transparent={mode !== 'external'}
          opacity={mode === 'external' ? 1 : mode === 'sensory' ? 0.42 : mode === 'organs' ? 0.07 : 0.15}
          depthWrite={mode === 'external'}
          wireframe={mode === 'skeleton'}
          roughness={0.5} metalness={0.12} side={THREE.DoubleSide}
        />
      </mesh>

      {/* faint body wireframe in ORGANS mode — keeps the outline while organs read clearly */}
      {mode === 'organs' && (
        <mesh geometry={body}>
          <meshBasicMaterial wireframe transparent opacity={0.1} color={p.back} depthWrite={false} />
        </mesh>
      )}

      {/* gill cover line (external) */}
      {mode === 'external' && (
        <mesh position={[bodyX(0.2, s.length), 0, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[s.depth * Rprof(0.2, s) * 0.96, 0.015, 6, 24, Math.PI * 1.3]} />
          <meshStandardMaterial color={p.back} />
        </mesh>
      )}

      {/* CAUDAL FIN */}
      <mesh position={[bodyX(0.99, s.length), 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <primitive object={finGeom(s.length * 0.6, s.depth * 0.95, 0.6, s.shape?.forkedTail ?? s.forkedTail)} attach="geometry" />
        <meshStandardMaterial {...finMat()} />
      </mesh>

      {/* DORSAL FIN(S) */}
      {s.twoDorsals ? (
        <>
          <mesh position={[bodyX(0.34, s.length), s.depth * Rprof(0.34, s) - 0.02, 0]} rotation={[0, 0, -0.05]}>
            <primitive object={finGeom(s.length * 0.34, s.depth * 0.5, 0.15)} attach="geometry" />
            <meshStandardMaterial {...finMat()} />
          </mesh>
          <mesh position={[bodyX(0.56, s.length), s.depth * Rprof(0.56, s) - 0.02, 0]}>
            <primitive object={finGeom(s.length * 0.28, s.depth * 0.34, 0.5)} attach="geometry" />
            <meshStandardMaterial {...finMat()} />
          </mesh>
        </>
      ) : (
        <mesh position={[bodyX(s.rearDorsal ? 0.62 : 0.46, s.length), s.depth * Rprof(s.rearDorsal ? 0.62 : 0.46, s) - 0.02, 0]}>
          <primitive object={finGeom(s.length * 0.42, s.depth * 0.42, 0.45)} attach="geometry" />
          <meshStandardMaterial {...finMat()} />
        </mesh>
      )}

      {/* ANAL FIN */}
      <mesh position={[bodyX(0.74, s.length), -s.depth * Rprof(0.74, s) + 0.02, 0]} rotation={[0, 0, Math.PI]}>
        <primitive object={finGeom(s.length * (s.slab ? 0.5 : 0.3), s.depth * 0.34, 0.4)} attach="geometry" />
        <meshStandardMaterial {...finMat()} />
      </mesh>

      {/* PECTORAL FINS (pair) */}
      {[1, -1].map((sd) => (
        <mesh key={sd} position={[bodyX(0.26, s.length), -s.depth * 0.2, sd * s.width * Rprof(0.26, s) * 0.9]} rotation={[sd * 0.5, 0, -0.6]}>
          <primitive object={finGeom(s.length * 0.3, s.depth * 0.3, 0.4)} attach="geometry" />
          <meshStandardMaterial {...finMat()} />
        </mesh>
      ))}

      {/* EYES */}
      {mode !== 'skeleton' && [1, -1].map((sd) => {
        const e = surf(0.1, sd > 0 ? 0.7 : -0.7, s)
        return (
          <mesh key={sd} position={[e[0], e[1] + 0.04, e[2]]}>
            <sphereGeometry args={[s.depth * 0.12, 16, 16]} />
            <meshStandardMaterial color="#0a0a0a" emissive={mode === 'sensory' ? '#60a5fa' : '#000'} emissiveIntensity={mode === 'sensory' ? 1.3 : 0} />
          </mesh>
        )
      })}

      {/* BARBELS */}
      {s.barbels > 0 && mode !== 'skeleton' && Array.from({ length: s.barbels }).map((_, i) => {
        const sd = i % 2 === 0 ? 1 : -1
        const m = surf(0.04, Math.PI + (i < 2 ? 0.3 : 0.5) * sd, s)
        return (
          <mesh key={i} position={[m[0], m[1], m[2] + sd * s.width * 0.3]} rotation={[0, 0, -0.6]}>
            <cylinderGeometry args={[0.012, 0.025, s.depth * 0.5, 6]} />
            <meshStandardMaterial color={mode === 'sensory' ? '#fbbf24' : p.body} emissive={mode === 'sensory' ? '#fbbf24' : '#000'} emissiveIntensity={mode === 'sensory' ? 1 : 0} />
          </mesh>
        )
      })}

      {/* SKELETON */}
      {mode === 'skeleton' && (
        <>
          {Array.from({ length: 26 }).map((_, i) => {
            const u = 0.08 + (i / 25) * 0.88
            const x = bodyX(u, s.length)
            const r = Rprof(u, s) * s.depth
            const yC = -bellyDrop(u, s) * s.depth
            return (
              <group key={i} position={[x, yC, 0]}>
                <mesh><sphereGeometry args={[0.05, 8, 8]} /><meshStandardMaterial color="#e8eef7" /></mesh>
                {/* neural (up) + haemal (down) spines */}
                <mesh position={[0, r * 0.55, 0]}><cylinderGeometry args={[0.008, 0.008, r * 1.1, 5]} /><meshStandardMaterial color="#aab8cc" /></mesh>
                {u < 0.62 && <mesh position={[0, -r * 0.5, 0]} rotation={[0, 0, 0.2]}><cylinderGeometry args={[0.008, 0.008, r * 0.95, 5]} /><meshStandardMaterial color="#aab8cc" /></mesh>}
              </group>
            )
          })}
          {/* skull */}
          <mesh position={[bodyX(0.1, s.length), -0.02, 0]} scale={[s.length * 0.18, s.depth * 0.42, s.width * 0.7]}>
            <sphereGeometry args={[1, 16, 16]} /><meshStandardMaterial color="#eef3fb" />
          </mesh>
        </>
      )}

      {/* ORGANS */}
      {mode === 'organs' && (
        <>
          {/* heart — just behind head, low */}
          <mesh position={[bodyX(0.22, s.length), -s.depth * 0.42, 0]}><sphereGeometry args={[s.depth * 0.15, 16, 16]} /><meshStandardMaterial color="#ff4d4d" emissive="#ff2d2d" emissiveIntensity={0.85} toneMapped={false} /></mesh>
          {/* liver */}
          <mesh position={[bodyX(0.3, s.length), -s.depth * 0.3, 0]} scale={[s.length * 0.16, s.depth * 0.3, s.width * 0.55]}><sphereGeometry args={[1, 14, 12]} /><meshStandardMaterial color="#b3603e" emissive="#7a3a22" emissiveIntensity={0.6} /></mesh>
          {/* swim bladder — two chambers for cyprinids, one otherwise */}
          <mesh position={[bodyX(0.46, s.length), s.depth * 0.14, 0]} scale={[s.length * 0.26, s.depth * 0.2, s.width * 0.45]}><sphereGeometry args={[1, 18, 14]} /><meshStandardMaterial color="#e6f0fb" metalness={0.5} roughness={0.18} emissive="#cfe0f2" emissiveIntensity={0.55} /></mesh>
          {species.family === 'Cyprinidae' && (
            <mesh position={[bodyX(0.3, s.length), s.depth * 0.16, 0]} scale={[s.length * 0.12, s.depth * 0.16, s.width * 0.38]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#e6f0fb" metalness={0.5} roughness={0.18} emissive="#cfe0f2" emissiveIntensity={0.55} /></mesh>
          )}
          {/* gut / intestine — lower mid */}
          <mesh position={[bodyX(0.5, s.length), -s.depth * 0.34, 0]} scale={[s.length * 0.3, s.depth * 0.22, s.width * 0.5]}><sphereGeometry args={[1, 14, 12]} /><meshStandardMaterial color="#f4a730" emissive="#c47e12" emissiveIntensity={0.7} toneMapped={false} /></mesh>
          {/* kidney — dark strip along the spine */}
          <mesh position={[bodyX(0.42, s.length), s.depth * 0.34, 0]} scale={[s.length * 0.34, s.depth * 0.07, s.width * 0.3]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#8a2a3a" emissive="#6a1a2a" emissiveIntensity={0.6} /></mesh>
        </>
      )}

      {/* SENSORY — lateral line */}
      {mode === 'sensory' && lateral.map((pt, i) => (
        <mesh key={i} position={pt}><sphereGeometry args={[0.045, 10, 10]} /><meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.7} toneMapped={false} /></mesh>
      ))}

      {/* HOTSPOTS */}
      {spots.map((sp, i) => <Hotspot key={i} position={sp.pos} color={sp.c} onClick={() => onHotspot({ label: sp.label, text: sp.text })} />)}
    </group>
  )
}

export default function Fish3DViewer({ species, mode, onHotspot }) {
  return (
    <Canvas camera={{ position: [0.4, 1.1, 6], fov: 42 }} dpr={[1, 2]}>
      <color attach="background" args={['#04080f']} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 8, 5]} intensity={1.25} />
      <directionalLight position={[-4, 2, -3]} intensity={0.5} color="#00d4ff" />
      <Suspense fallback={null}>
        <Fish species={species} mode={mode} onHotspot={onHotspot} />
      </Suspense>
      <OrbitControls enablePan enableZoom minDistance={3} maxDistance={12} makeDefault />
    </Canvas>
  )
}
