'use client'
import React, { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Icosahedron, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface AnimatedSphereProps {
  mouseX: number
  mouseY: number
}

const AnimatedSphere = ({ mouseX, mouseY }: AnimatedSphereProps) => {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.001
      meshRef.current.rotation.y += 0.002
      meshRef.current.position.x = mouseX * 3
      meshRef.current.position.y = mouseY * 3
    }
  })

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d9ff" />
      <pointLight position={[-10, -10, 10]} intensity={0.8} color="#a855f7" />

      <Icosahedron args={[2, 4]} ref={meshRef}>
        <MeshDistortMaterial
          color="#00d9ff"
          distort={0.5}
          speed={1.5}
          roughness={0.5}
          metalness={0.8}
        />
      </Icosahedron>
    </>
  )
}

export default AnimatedSphere