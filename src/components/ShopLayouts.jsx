import React, { useState, useRef } from 'react'
import { Text, useCursor } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

const Label = ({ title, subtitle, position }) => (
    <group position={position}>
        <Text
            color="#ffffff"
            fontSize={0.82}
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
            anchorX="center"
            anchorY="middle"
            position={[0, 1, 0]}
            outlineWidth={0.05}
            outlineColor="#05070c"
        >
            {title.toUpperCase()}
        </Text>
        <Text
            color="#a7f3d0"
            fontSize={0.34}
            maxWidth={7.5}
            textAlign="center"
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
            anchorX="center"
            anchorY="top"
            position={[0, 0.4, 0]}
            outlineWidth={0.02}
            outlineColor="#05070c"
        >
            {subtitle}
        </Text>
    </group>
)

// 1. CENTER: SPAWN HUB
export function SummaryPlaza({ position }) {
    return (
        <group position={position}>
            <mesh receiveShadow position={[0, 0.1, 0]}>
                <cylinderGeometry args={[4.2, 4.5, 0.2, 64]} />
                <meshStandardMaterial color="#111827" roughness={0.3} metalness={0.8} />
            </mesh>
            <mesh position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[3.7, 4.0, 64]} />
                <meshBasicMaterial color="#10b981" toneMapped={false} />
            </mesh>

            <Label
                title="Omii Chauhan"
                subtitle="Software & AI Systems Engineer · NIT Warangal\nWASD to Explore · Click Any Node or Top HUD to Inspect"
                position={[0, 4.2, 0]}
            />
        </group>
    )
}

// 2. EDUCATION
export function EducationZone({ position }) {
    const [hovered, set] = useState(false)
    useCursor(hovered)

    return (
        <group position={position} onPointerOver={() => set(true)} onPointerOut={() => set(false)}>
            <mesh position={[0, 0.5, 0]}>
                <boxGeometry args={[6, 1, 4]} />
                <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
            </mesh>
            {[-2, -0.7, 0.7, 2].map((x, i) => (
                <mesh key={i} position={[x, 2, 1.5]}>
                    <cylinderGeometry args={[0.28, 0.28, 3]} />
                    <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.3} />
                </mesh>
            ))}
            <mesh position={[0, 4, 1.5]} rotation={[0, Math.PI / 4, 0]}>
                <coneGeometry args={[4, 1.5, 4]} />
                <meshStandardMaterial color="#0f766e" metalness={0.7} roughness={0.2} />
            </mesh>
            <mesh position={[0, 2.5, -0.5]} rotation={[0.5, 0, 0]}>
                <boxGeometry args={[2, 2.5, 0.3]} />
                <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.6} />
            </mesh>

            <Label
                title="Education"
                subtitle="NIT Warangal (B.Tech 2023–2027)\nTSBIE Hyderabad — Class XII (96%)"
                position={[0, 6.2, 0]}
            />
        </group>
    )
}

// 3. EXPERIENCE
export function ExperienceZone({ position }) {
    const [hovered, set] = useState(false)
    useCursor(hovered)

    return (
        <group position={position} onPointerOver={() => set(true)} onPointerOut={() => set(false)}>
            <mesh position={[0, 4, 0]}>
                <boxGeometry args={[3, 8, 3]} />
                <meshStandardMaterial color="#111827" roughness={0.2} metalness={0.85} />
            </mesh>
            {[1, 3, 5, 6.5].map((y, i) => (
                <mesh key={i} position={[0, y, 1.52]}>
                    <planeGeometry args={[2.4, 0.22]} />
                    <meshBasicMaterial color="#10b981" toneMapped={false} />
                </mesh>
            ))}
            <mesh position={[0, 8.1, 0]}>
                <cylinderGeometry args={[2, 2, 0.2, 32]} />
                <meshStandardMaterial color="#334155" />
            </mesh>
            <mesh position={[0, 8.22, 0]}>
                <boxGeometry args={[0.9, 0.12, 0.9]} />
                <meshBasicMaterial color="#06b6d4" toneMapped={false} />
            </mesh>

            <Label
                title="Experience"
                subtitle="Handshake AI · LangGraph (PRs #8357/#8361)\nADEN (Y Combinator) · Rajputana Vehicles"
                position={[0, 9.6, 0]}
            />
        </group>
    )
}

// 4. SKILLS
export function SkillsZone({ position }) {
    const [hovered, set] = useState(false)
    useCursor(hovered)
    const group = useRef()

    useFrame(() => {
        if (group.current) group.current.rotation.y += 0.01
    })

    return (
        <group position={position} onPointerOver={() => set(true)} onPointerOut={() => set(false)}>
            <mesh position={[0, 2, 0]}>
                <boxGeometry args={[3, 4, 3]} />
                <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, 2, 1.52]}>
                <planeGeometry args={[2, 3]} />
                <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.6} wireframe />
            </mesh>
            <group ref={group} position={[0, 2, 0]}>
                {[1, 2, 3].map((i) => (
                    <mesh key={i} rotation={[Math.PI / 2, 0, i]}>
                        <torusGeometry args={[2 + i * 0.5, 0.08, 16, 100]} />
                        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={1.6} />
                    </mesh>
                ))}
            </group>

            <Label
                title="Tech Stack"
                subtitle="Python (asyncio) · Rust · FastAPI · Docker\nLangGraph · Redis · SQL · React · TypeScript"
                position={[0, 6.2, 0]}
            />
        </group>
    )
}

// 5. CERTIFICATIONS & RECOGNITION
export function CertificationZone({ position }) {
    const [hovered, set] = useState(false)
    useCursor(hovered)
    return (
        <group position={position} onPointerOver={() => set(true)} onPointerOut={() => set(false)}>
            <mesh position={[0, 3, 0]}>
                <torusGeometry args={[3, 0.45, 16, 100, Math.PI]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.95} roughness={0.15} />
            </mesh>
            <mesh position={[-3, 1.5, 0]}>
                <cylinderGeometry args={[0.45, 0.45, 3]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[3, 1.5, 0]}>
                <cylinderGeometry args={[0.45, 0.45, 3]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[0, 1.6, 0]}>
                <octahedronGeometry args={[1]} />
                <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.8} wireframe />
            </mesh>

            <Label
                title="Recognition"
                subtitle="Awesome Quant Listed · HackerRank SQL Adv.\nJ.P. Morgan Quant · EA Software Eng."
                position={[0, 5.4, 0]}
            />
        </group>
    )
}

// 6. CONTACT
export function ContactZone({ position }) {
    const [hovered, set] = useState(false)
    useCursor(hovered)
    return (
        <group position={position} onPointerOver={() => set(true)} onPointerOut={() => set(false)}>
            <mesh position={[0, 2.5, 0]}>
                <cylinderGeometry args={[0.2, 1, 5, 4]} />
                <meshStandardMaterial color="#334155" wireframe />
            </mesh>
            <mesh position={[0, 5, 0.5]} rotation={[0.5, 0, 0]}>
                <coneGeometry args={[2, 1, 32]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={[0, 5, 0.5]}>
                <sphereGeometry args={[0.28]} />
                <meshBasicMaterial color="#10b981" toneMapped={false} />
            </mesh>

            <Label
                title="Contact Uplink"
                subtitle="omiichauhan.work@gmail.com\ngithub.com/omichauhan-lgtm · linkedin.com/in/omii-chauhan"
                position={[0, 7, 0]}
            />
        </group>
    )
}
