import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { KeyboardControls } from '@react-three/drei'
import { World } from './components/World'
import { SoundManager } from './components/SoundManager'
import { ResumeCity } from './components/ResumeCity'
import { InfoModal } from './components/InfoModal'
import { cityData } from './data/cityData'
import './index.css'

export default function App() {
  const [selectedBuilding, setSelectedBuilding] = useState(null)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedBuilding(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const map = [
    { name: 'forward', keys: ['ArrowUp', 'w', 'W'] },
    { name: 'backward', keys: ['ArrowDown', 's', 'S'] },
    { name: 'left', keys: ['ArrowLeft', 'a', 'A'] },
    { name: 'right', keys: ['ArrowRight', 'd', 'D'] },
  ]

  return (
    <KeyboardControls map={map}>
      {/* TOP GLASS HUD */}
      <header className="hud-header">
        <div className="hud-brand">
          <span className="hud-dot" />
          <div>
            <div className="hud-name">OMII CHAUHAN</div>
            <div className="hud-role">Software &amp; AI Systems Engineer</div>
          </div>
        </div>

        <nav className="hud-nodes" aria-label="Quick inspect buildings">
          {cityData.map((node) => (
            <button
              key={node.id}
              type="button"
              className={`hud-node-btn ${selectedBuilding?.id === node.id ? 'active' : ''}`}
              style={{ '--node-color': node.color }}
              onClick={() => setSelectedBuilding(node)}
            >
              <span className="hud-node-pip" style={{ background: node.color }} />
              {node.title}
            </button>
          ))}
        </nav>

        <div className="hud-actions">
          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Omii_Chauhan_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hud-btn hud-btn-primary"
          >
            Resume
          </a>
          <a
            href="https://github.com/omichauhan-lgtm"
            target="_blank"
            rel="noopener noreferrer"
            className="hud-btn"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/omii-chauhan/"
            target="_blank"
            rel="noopener noreferrer"
            className="hud-btn"
          >
            LinkedIn
          </a>
        </div>
      </header>

      {/* AUDIO TOGGLE & MODAL */}
      <SoundManager />
      <InfoModal data={selectedBuilding} onClose={() => setSelectedBuilding(null)} />

      {/* BOTTOM-LEFT CONTROLS */}
      <div className="controls-overlay">
        <div className="controls-keys">
          <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>
          <span>Explore 3D City</span>
        </div>
        <p className="controls-hint">Click any glowing node or top HUD pill to inspect</p>
      </div>

      {/* 3D WORLD */}
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 9, 14], fov: 50 }}>
        <World />
        <ResumeCity onSelect={setSelectedBuilding} />
      </Canvas>
    </KeyboardControls>
  )
}
