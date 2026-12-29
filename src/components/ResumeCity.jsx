import React, { useRef, useState } from 'react'
import { Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { cityData } from '../data/cityData'

function BuildingNode({ data, index, onSelect }) {
    const meshRef = useRef()
    const [hovered, setHovered] = useState(false)
    const { type, pos, color, title } = data

    let height = 2.2
    if (type === 'foundry') height = 3.2
    if (type === 'cyber') height = 3.2
    if (type === 'command') height = 2.4

    useFrame((state) => {
        if (!meshRef.current) return
        const t = state.clock.getElapsedTime()
        meshRef.current.position.y = Math.sin(t * 1.4 + index) * 0.18
        if (type === 'command') {
            meshRef.current.rotation.y = t * 0.55 + index
        } else {
            meshRef.current.rotation.y = Math.sin(t * 0.4 + index) * 0.12
        }
    })

    return (
        <group position={[pos.x, pos.y, pos.z]}>
            {/* Glowing Base Pad */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -pos.y + 0.04, 0]}>
                <ringGeometry args={[2.3, 2.65, 32]} />
                <meshBasicMaterial
                    color={color}
                    transparent
                    opacity={hovered ? 0.95 : 0.45}
                    toneMapped={false}
                />
            </mesh>

            {/* Floating Label */}
            <Text
                position={[0, height + 1.4, 0]}
                fontSize={0.78}
                color={hovered ? '#ffffff' : color}
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.05}
                outlineColor="#05070c"
            >
                {title}
            </Text>

            {/* Interactive Building Mesh */}
            <mesh
                ref={meshRef}
                scale={hovered ? 1.09 : 1}
                onClick={(e) => {
                    e.stopPropagation()
                    onSelect(data)
                }}
                onPointerOver={(e) => {
                    e.stopPropagation()
                    setHovered(true)
                    document.body.style.cursor = 'pointer'
                }}
                onPointerOut={(e) => {
                    e.stopPropagation()
                    setHovered(false)
                    document.body.style.cursor = 'auto'
                }}
            >
                {type === 'foundry' && <cylinderGeometry args={[1.8, 2.1, 5.6, 20]} />}
                {type === 'cyber' && <boxGeometry args={[2.8, 5.6, 2.8]} />}
                {type === 'command' && <octahedronGeometry args={[2.1]} />}

                <meshStandardMaterial
                    color={color}
                    roughness={0.18}
                    metalness={0.85}
                    emissive={color}
                    emissiveIntensity={hovered ? 0.9 : 0.38}
                />
            </mesh>
        </group>
    )
}

export function ResumeCity({ onSelect }) {
    return (
        <group>
            {cityData.map((data, index) => (
                <BuildingNode
                    key={data.id}
                    data={data}
                    index={index}
                    onSelect={onSelect}
                />
            ))}
        </group>
    )
}
