
import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function Terrain() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 14, 50, 50]} />
        <meshStandardMaterial color="#263d3b" roughness={0.9} />
      </mesh>

      {Array.from({ length: 18 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.sin(i * 2.1) * 5,
            0.35 + (i % 4) * 0.18,
            Math.cos(i * 1.7) * 4
          ]}
          scale={[1.4 + (i % 3) * 0.4, 0.7 + (i % 4) * 0.25, 1.2]}
        >
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#526d50" flatShading />
        </mesh>
      ))}
    </group>
  )
}

function Buildings() {
  return (
    <group>
      {Array.from({ length: 45 }).map((_, i) => {
        const x = ((i * 17) % 13) - 6
        const z = ((i * 11) % 9) - 4
        const height = 0.4 + (i % 5) * 0.22

        return (
          <mesh
            key={i}
            position={[x, height / 2 + 0.12, z]}
            castShadow
          >
            <boxGeometry args={[0.35, height, 0.35]} />
            <meshStandardMaterial
              color={i % 4 === 0 ? '#4a91a0' : '#879ba7'}
              metalness={0.35}
              roughness={0.55}
            />
          </mesh>
        )
      })}
    </group>
  )
}

function Roads() {
  const roadMaterial = new THREE.MeshStandardMaterial({
    color: '#d4b77a',
    roughness: 1
  })

  return (
    <group>
      <mesh
        position={[0, 0.04, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={roadMaterial}
      >
        <planeGeometry args={[15, 0.12]} />
      </mesh>
      <mesh
        position={[1, 0.045, 0]}
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
        material={roadMaterial}
      >
        <planeGeometry args={[10, 0.1]} />
      </mesh>
    </group>
  )
}

function FloodWater({ intensity }) {
  return (
    <mesh
      position={[0, 0.13 + intensity * 0.002, 1.8]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <planeGeometry args={[13, 3 + intensity * 0.035]} />
      <meshPhysicalMaterial
        color="#087fbd"
        transparent
        opacity={0.48}
        roughness={0.15}
        metalness={0.2}
        transmission={0.15}
      />
    </mesh>
  )
}

function IncidentMarkers() {
  const markers = [
    [-3, 0.65, 1],
    [2.5, 0.65, 2],
    [4, 0.65, -2]
  ]

  return (
    <group>
      {markers.map((position, i) => (
        <Float key={i} speed={2} floatIntensity={0.25}>
          <mesh position={position}>
            <sphereGeometry args={[0.16, 20, 20]} />
            <meshBasicMaterial color="#ff405c" />
          </mesh>
          <mesh position={[position[0], position[1] - 0.22, position[2]]}>
            <cylinderGeometry args={[0.025, 0.025, 0.35, 8]} />
            <meshBasicMaterial color="#ff405c" />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function RescueVehicles() {
  return (
    <group>
      {[-2, 2, 4].map((x, i) => (
        <group key={i} position={[x, 0.2, -1.5]}>
          <mesh>
            <boxGeometry args={[0.55, 0.25, 0.32]} />
            <meshStandardMaterial color="#e7e9ed" />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <boxGeometry args={[0.2, 0.08, 0.12]} />
            <meshBasicMaterial color="#ff405c" />
          </mesh>
          {[ -0.17, 0.17 ].map((wheel, j) => (
            <mesh
              key={j}
              position={[wheel, -0.14, 0.17]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.07, 0.07, 0.06, 12]} />
              <meshStandardMaterial color="#141a22" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function Scene({ intensity }) {
  return (
    <>
      <color attach="background" args={['#071522']} />
      <fog attach="fog" args={['#071522', 12, 28]} />
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 10, 5]} intensity={2} castShadow />
      <pointLight position={[-5, 5, -5]} intensity={1.5} color="#1aa6ff" />
      <Stars radius={60} depth={40} count={900} factor={3} fade />

      <Terrain />
      <Buildings />
      <Roads />
      <FloodWater intensity={intensity} />
      <IncidentMarkers />
      <RescueVehicles />

      <OrbitControls
        makeDefault
        minDistance={7}
        maxDistance={23}
        maxPolarAngle={Math.PI / 2.05}
      />
    </>
  )
}

export default function DigitalTwin() {
  const [intensity, setIntensity] = useState(55)

  return (
    <div style={{
      background: '#0a1725',
      border: '1px solid #1b354b',
      borderRadius: '14px',
      padding: '18px',
      color: '#e5f2ff'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '14px'
      }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '21px' }}>
            3D Disaster Digital Twin
          </h2>
          <p style={{ color: '#8da9bd', fontSize: '12px', margin: '6px 0' }}>
            Interactive terrain · Flood simulation · Rescue visualization
          </p>
        </div>
        <span style={{
          color: '#47d7b0',
          border: '1px solid #236b61',
          borderRadius: '20px',
          padding: '6px 12px',
          fontSize: '11px'
        }}>
          DEMO SIMULATION
        </span>
      </div>

      <div style={{
        height: '480px',
        borderRadius: '10px',
        overflow: 'hidden',
        border: '1px solid #24445c'
      }}>
        <Canvas
          shadows
          camera={{ position: [11, 10, 13], fov: 45 }}
        >
          <Scene intensity={intensity} />
        </Canvas>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        marginTop: '16px'
      }}>
        <div>
          <strong>Flood Intensity: {intensity}%</strong>
          <p style={{ color: '#8da9bd', fontSize: '11px', margin: '5px 0' }}>
            Adjust the illustrative flood coverage.
          </p>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={intensity}
          onChange={(e) => setIntensity(Number(e.target.value))}
          style={{ width: '220px', accentColor: '#13b8e8' }}
        />
      </div>

      <p style={{
        color: '#8298aa',
        fontSize: '11px',
        marginTop: '14px'
      }}>
        Illustrative 3D simulation · Not live geospatial data or real-time rescue tracking.
        Drag to rotate and scroll to zoom.
      </p>
    </div>
  )
}
