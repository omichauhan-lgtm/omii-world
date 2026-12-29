import {
    SummaryPlaza,
    EducationZone,
    ExperienceZone,
    SkillsZone,
    CertificationZone,
    ContactZone
} from './ShopLayouts'
import { Player } from './Player'
import { Stars } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

export function World() {
    const RADIUS = 24

    return (
        <group>
            {/* Atmospheric Space Backdrop */}
            <color attach="background" args={['#05070c']} />
            <fog attach="fog" args={['#05070c', 26, 75]} />
            <Stars radius={90} depth={45} count={2800} factor={3.2} saturation={0.2} fade speed={0.8} />

            {/* 1. Player */}
            <Player />

            {/* 2. Central Spawn Hub */}
            <SummaryPlaza position={[0, 0, 0]} />

            {/* 3. Outer Ring of Architectural Landmarks */}
            <EducationZone position={[RADIUS * Math.sin(0), 0, RADIUS * Math.cos(0)]} />
            <ExperienceZone position={[RADIUS * Math.sin(1.25), 0, RADIUS * Math.cos(1.25)]} />
            <SkillsZone position={[RADIUS * Math.sin(2.5), 0, RADIUS * Math.cos(2.5)]} />
            <CertificationZone position={[RADIUS * Math.sin(3.76), 0, RADIUS * Math.cos(3.76)]} />
            <ContactZone position={[RADIUS * Math.sin(5.02), 0, RADIUS * Math.cos(5.02)]} />

            {/* Lighting */}
            <ambientLight intensity={0.45} />
            <directionalLight position={[12, 24, 12]} intensity={1.1} color="#e2f8f5" castShadow />
            <pointLight position={[0, 8, 0]} intensity={1.6} color="#10b981" distance={35} />

            {/* Sleek Obsidian Reflective Floor */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
                <circleGeometry args={[52, 64]} />
                <meshStandardMaterial color="#090c14" roughness={0.35} metalness={0.75} />
            </mesh>

            {/* Subtle Emerald / Slate Cyber Grid */}
            <gridHelper args={[96, 48, '#10b981', '#172033']} position={[0, 0.01, 0]} />

            {/* Refined Post-Processing Glow */}
            <EffectComposer>
                <Bloom
                    luminanceThreshold={0.95}
                    mipmapBlur
                    intensity={1.15}
                    radius={0.55}
                />
            </EffectComposer>
        </group>
    )
}
