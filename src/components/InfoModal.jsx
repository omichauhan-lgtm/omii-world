import React from 'react'

export function InfoModal({ data, onClose }) {
    if (!data) return null

    const accent = data.color || '#10b981'

    return (
        <div id="info-modal" onClick={onClose} role="dialog" aria-modal="true">
            <div
                className="modal-content"
                style={{ '--modal-accent': accent }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    <span className="modal-category">{data.category || 'SYSTEM NODE'}</span>
                    <button
                        type="button"
                        className="modal-x"
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        ✕
                    </button>
                </div>

                <h2 id="modal-title">{data.title}</h2>
                {data.subtitle && <p className="modal-subtitle">{data.subtitle}</p>}

                <div className="modal-line" />

                <p id="modal-desc">{data.desc}</p>

                <ul id="modal-stats">
                    {data.stats.map((stat, index) => (
                        <li key={index}>{stat}</li>
                    ))}
                </ul>

                <div className="modal-footer">
                    {data.links && data.links.map((link, idx) => (
                        <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="modal-link-btn"
                        >
                            {link.label} ↗
                        </a>
                    ))}
                    <button id="close-modal-btn" type="button" onClick={onClose}>
                        Close (ESC)
                    </button>
                </div>
            </div>
        </div>
    )
}
