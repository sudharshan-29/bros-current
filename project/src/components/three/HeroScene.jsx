import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { reducedMotion } from '../../lib/motion'
import { useLightTheme } from '../../lib/theme'

// A procedural 3D take on the film camera in the Bros Productions logo.
// One shared body material, so the camera can turn navy on the light theme
const BODY = new THREE.MeshStandardMaterial({ color: '#efe9da', roughness: 0.38, metalness: 0.12 })
const NAVY = { color: '#111a2e', roughness: 0.35, metalness: 0.6 }
const BLUE = { color: '#3f82de', roughness: 0.25, metalness: 0.7 }

BODY.side = THREE.DoubleSide

function reelGeometry(r) {
  const shape = new THREE.Shape().absarc(0, 0, r, 0, Math.PI * 2)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    shape.holes.push(new THREE.Path().absarc(Math.cos(a) * r * 0.54, Math.sin(a) * r * 0.54, r * 0.2, 0, Math.PI * 2, true))
  }
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.22, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 3, curveSegments: 40 })
  g.translate(0, 0, -0.11)
  return g
}

function Reel({ r, position, speed, scroll }) {
  const ref = useRef()
  const geo = useMemo(() => reelGeometry(r), [r])
  useFrame((_, d) => { ref.current.rotation.z -= d * speed * (1 + scroll.current * 6) })
  return (
    <group position={position}>
      <mesh position-z={-0.12}><circleGeometry args={[r * 0.9, 48]} /><meshStandardMaterial {...NAVY} /></mesh>
      <group ref={ref}>
        <mesh geometry={geo}><primitive object={BODY} attach="material" /></mesh>
        <mesh rotation-x={Math.PI / 2} position-z={0.13}><cylinderGeometry args={[r * 0.14, r * 0.14, 0.1, 24]} /><meshStandardMaterial {...BLUE} /></mesh>
      </group>
    </group>
  )
}

function FilmCamera({ scroll }) {
  const body = useMemo(() => new RoundedBoxGeometry(2.3, 1.35, 0.95, 4, 0.12), [])
  return (
    <group position={[-0.1, -0.15, 0]}>
      <mesh geometry={body}><primitive object={BODY} attach="material" /></mesh>
      <Reel r={0.56} position={[-0.72, 1.18, 0]} speed={0.9} scroll={scroll} />
      <Reel r={0.74} position={[0.55, 1.36, 0]} speed={0.7} scroll={scroll} />
      {/* lens + hood */}
      <group position={[1.15, 0, 0]} rotation-z={-Math.PI / 2}>
        <mesh position-y={0.18}><cylinderGeometry args={[0.34, 0.34, 0.36, 40]} /><meshStandardMaterial {...NAVY} /></mesh>
        <mesh position-y={0.58}><cylinderGeometry args={[0.62, 0.3, 0.46, 40, 1, true]} /><primitive object={BODY} attach="material" /></mesh>
        <mesh position-y={0.4}><sphereGeometry args={[0.28, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshPhysicalMaterial color="#1c4f9c" roughness={0.05} metalness={0.9} clearcoat={1} emissive="#0d2a5c" emissiveIntensity={0.6} /></mesh>
        <mesh position-y={0.36} rotation-x={Math.PI / 2}><torusGeometry args={[0.36, 0.045, 12, 48]} /><meshStandardMaterial {...BLUE} /></mesh>
      </group>
      {/* side details */}
      <mesh position={[0.82, -0.36, 0.49]}><sphereGeometry args={[0.075, 20, 20]} /><meshStandardMaterial {...NAVY} /></mesh>
      <mesh position={[-0.35, 0.05, 0.48]} rotation-x={Math.PI / 2}><torusGeometry args={[0.3, 0.035, 12, 48]} /><meshStandardMaterial {...BLUE} /></mesh>
      <mesh position={[-1.35, -0.3, 0.2]} rotation-z={1.25}><cylinderGeometry args={[0.04, 0.04, 0.65, 12]} /><primitive object={BODY} attach="material" /></mesh>
      <mesh position={[-1.7, -0.42, 0.2]} rotation-z={1.35}><capsuleGeometry args={[0.085, 0.22, 4, 12]} /><primitive object={BODY} attach="material" /></mesh>
      {/* tripod head + legs */}
      <mesh position-y={-0.8}><boxGeometry args={[1.25, 0.2, 0.7]} /><primitive object={BODY} attach="material" /></mesh>
      {[[-0.5, -0.22, 0.2], [0, 0, -0.3], [0.5, 0.22, 0.2]].map(([x, tilt, z]) => (
        <mesh key={x} position={[x, -1.42, z]} rotation-z={tilt} rotation-x={-z * 0.5}>
          <cylinderGeometry args={[0.085, 0.045, 1.1, 14]} /><primitive object={BODY} attach="material" />
        </mesh>
      ))}
    </group>
  )
}

// Curved strip of film circling the camera.
function FilmStrip({ radius, tilt, speed }) {
  const ref = useRef()
  const texture = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 256; c.height = 128
    const x = c.getContext('2d')
    x.fillStyle = '#0c1426'; x.fillRect(0, 0, 256, 128)
    x.fillStyle = '#2b62b4'; x.fillRect(12, 30, 232, 68)
    x.fillStyle = '#e9e3d3'
    for (let i = 8; i < 256; i += 32) { x.fillRect(i, 8, 14, 12); x.fillRect(i, 108, 14, 12) }
    const t = new THREE.CanvasTexture(c)
    t.wrapS = THREE.RepeatWrapping; t.repeat.x = 18; t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
  useEffect(() => () => texture.dispose(), [texture])
  useFrame((_, d) => { ref.current.rotation.y += d * speed })
  return (
    <group rotation={tilt}>
      <mesh ref={ref}>
        <cylinderGeometry args={[radius, radius, 0.34, 120, 1, true, 0, Math.PI * 1.55]} />
        <meshBasicMaterial map={texture} side={THREE.DoubleSide} transparent opacity={0.85} />
      </mesh>
    </group>
  )
}

function Dust({ count, color }) {
  const ref = useRef()
  const pos = useMemo(() => Float32Array.from({ length: count * 3 }, () => (Math.random() - 0.5) * 11), [count])
  useFrame((_, d) => { ref.current.rotation.y += d * 0.025 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={count} array={pos} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.025} color={color} transparent opacity={0.7} />
    </points>
  )
}

function Rig({ pointer, scroll, compact }) {
  const rig = useRef()
  useFrame((state, d) => {
    const g = rig.current
    const t = state.clock.elapsedTime
    const s = scroll.current
    const k = 1 - Math.exp(-d * 3.5)
    // Without recent input (touch screens) the camera keeps looking around on its own
    const idle = performance.now() - pointer.current.at > 2500
    const px = idle && compact ? Math.sin(t * 0.7) * 0.6 : pointer.current.x
    const py = idle && compact ? Math.sin(t * 0.45) * 0.35 : pointer.current.y
    g.rotation.y += (-0.9 + px * 0.9 + s * 2.4 - g.rotation.y) * k // lens follows left/right
    g.rotation.x += (0.08 + py * 0.3 + s * 0.35 - g.rotation.x) * k
    g.rotation.z += (-py * 0.22 - g.rotation.z) * k // lens nods up/down
    g.position.x += (px * 0.3 - g.position.x) * k
    g.position.y = Math.sin(t * 0.9) * 0.1 + s * 1.1 - py * 0.15
    // entrance: swing up from depth, then dolly with scroll
    const fit = Math.min(1, state.viewport.width / 6.2)
    const target = fit * (compact ? 1 : 1.06) * (1 - s * 0.25)
    g.scale.setScalar(g.scale.x + (target - g.scale.x) * k)
  })
  return (
    <group ref={rig} scale={0.25} rotation-y={-2.4}>
      <FilmCamera scroll={scroll} />
      <FilmStrip radius={2.75} tilt={[0.32, 0, -0.22]} speed={0.16} />
    </group>
  )
}

export default function HeroScene({ host }) {
  const pointer = useRef({ x: 0, y: 0, at: -1e9 })
  const scroll = useRef(0)
  const [visible, setVisible] = useState(true)
  const compact = window.matchMedia('(max-width: 1023px)').matches
  const still = reducedMotion()
  const light = useLightTheme()
  BODY.color.set(light ? '#2b4f8f' : '#efe9da')

  useEffect(() => {
    const el = host.current
    const clamp = (v) => Math.max(-1, Math.min(1, v))
    const aim = (x, y) => { pointer.current = { x: clamp(x), y: clamp(y), at: performance.now() } }
    // Measured from the camera's own centre, so it looks toward the cursor
    const toward = (cx, cy) => {
      const r = el.querySelector('[data-h-scene]').getBoundingClientRect()
      aim((cx - r.left - r.width / 2) / (window.innerWidth * 0.4), (cy - r.top - r.height / 2) / (window.innerHeight * 0.45))
    }
    const move = (e) => toward(e.clientX, e.clientY)
    const touch = (e) => toward(e.touches[0].clientX, e.touches[0].clientY)
    const tilt = (e) => { if (e.gamma != null) aim(e.gamma / 25, (e.beta - 45) / 30) }
    window.addEventListener('touchstart', touch, { passive: true })
    window.addEventListener('touchmove', touch, { passive: true })
    window.addEventListener('deviceorientation', tilt, { passive: true })
    const onScroll = () => { scroll.current = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight)) }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('touchstart', touch); window.removeEventListener('touchmove', touch); window.removeEventListener('deviceorientation', tilt); window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [host])

  return (
    <Canvas
      aria-hidden="true"
      camera={{ position: [0, 0.3, 8], fov: 38 }}
      dpr={[1, compact ? 1.4 : 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={still ? 'demand' : visible ? 'always' : 'never'}
      style={{ pointerEvents: 'none' }}
    >
      <hemisphereLight args={['#dbe8ff', '#0a1020', 0.9]} />
      <directionalLight position={[3, 4, 5]} intensity={2.1} color="#fff6e6" />
      <directionalLight position={[-5, 1, -2]} intensity={3} color="#3f82de" />
      <pointLight position={[2, -2, 3]} intensity={14} color="#6aa8ff" />
      <Rig pointer={pointer} scroll={scroll} compact={compact} />
      <Dust count={compact ? 90 : 260} color={light ? '#185fa5' : '#94c2f4'} />
    </Canvas>
  )
}
