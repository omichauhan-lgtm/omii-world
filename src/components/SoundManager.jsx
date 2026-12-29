import { useEffect, useState } from 'react'

export function SoundManager() {
    const [isPlaying, setIsPlaying] = useState(false)
    const [audioElement, setAudioElement] = useState(null)

    useEffect(() => {
        const el = document.getElementById('bg-audio')
        if (el) {
            setAudioElement(el)
            if (!el.paused) setIsPlaying(true)

            const onPlay = () => setIsPlaying(true)
            const onPause = () => setIsPlaying(false)
            el.addEventListener('play', onPlay)
            el.addEventListener('pause', onPause)

            return () => {
                el.removeEventListener('play', onPlay)
                el.removeEventListener('pause', onPause)
            }
        }
    }, [])

    const toggleSound = () => {
        if (!audioElement) return
        if (isPlaying) {
            audioElement.pause()
        } else {
            audioElement.play().catch((e) => console.error('Play failed', e))
        }
    }

    return (
        <div className="sound-toggle-wrap">
            <button
                type="button"
                onClick={toggleSound}
                className={`sound-toggle-btn ${isPlaying ? 'playing' : ''}`}
                title={isPlaying ? 'Mute ambient audio' : 'Play ambient audio'}
            >
                <span>{isPlaying ? '🔊' : '🔇'}</span>
                <span className="sound-label">{isPlaying ? 'Audio On' : 'Audio Off'}</span>
            </button>
        </div>
    )
}
