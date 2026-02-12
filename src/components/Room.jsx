import React, { useRef } from 'react'
import { useGLTF, Float, MeshDistortMaterial } from '@react-three/drei'

export default function Room(props) {
  const group = useRef()
  
  return (
    <group ref={group} {...props} dispose={null}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh scale={[1, 1, 1]}>
          <sphereGeometry args={[1.2, 128, 128]} />
          <MeshDistortMaterial
            color="#00d2ff"
            attach="material"
            distort={0.5}
            speed={3}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </Float>
    </group>
  )
}
