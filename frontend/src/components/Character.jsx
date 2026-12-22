import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, OrbitControls, useAnimations, useGLTF } from '@react-three/drei'

const assets = { wendy: '/doodles/wendy.glb', bob: '/doodles/mira.glb' }
function Model({ character, state = 'idle' }) {
  const group = useRef(); const { scene, animations } = useGLTF(assets[character]); const { actions, names } = useAnimations(animations, group)
  useEffect(() => { const preferred = state === 'greeting' ? names.find(n => /wave|greet|hello/i.test(n)) : names.find(n => /idle/i.test(n)); const action = actions[preferred || names[0]]; action?.reset().fadeIn(.25).play(); return () => action?.fadeOut(.25) }, [actions, names, state])
  useFrame((_, delta) => { if (group.current && state === 'encouraging') group.current.rotation.y = Math.sin(Date.now() / 650) * .08; group.current?.position.set(0, -1.15 + Math.sin(Date.now() / 1000) * .012, 0) })
  return <primitive ref={group} object={scene} scale={character === 'bob' ? 1.35 : 1.55} />
}
export default function Character({ character = 'wendy', state, className = '' }) { return <div className={`character ${className}`} aria-label={`${character} 3D companion`}><Canvas camera={{ position: [0, .2, 4.4], fov: 35 }}><ambientLight intensity={1.7}/><directionalLight position={[3, 5, 4]} intensity={2}/><Suspense fallback={null}><Model character={character} state={state}/><Environment preset="city"/></Suspense><OrbitControls enablePan={false} enableZoom={false} minPolarAngle={1.25} maxPolarAngle={1.9}/></Canvas></div> }
useGLTF.preload(assets.wendy); useGLTF.preload(assets.bob)
