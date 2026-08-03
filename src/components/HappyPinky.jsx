import React, { useEffect, useState } from 'react'

const MESSAGE_LINES = [
  'Happy birthday to the girl of my dreams.',
  'You light up my world',
  'like no one else,',
  'and I am so grateful for you every single day.'
]

export default function HappyPinky() {
  const [showTitle, setShowTitle] = useState(false)
  const [showLines, setShowLines] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowTitle(true), 700)
    // start showing lines shortly after title; each line has its own 1s+ stagger
    const t2 = setTimeout(() => setShowLines(true), 900)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="happy-pinky">
      <svg viewBox="0 0 900 120" className={`pinky-svg ${showTitle ? 'enter' : ''}`} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#ff8ab8" />
            <stop offset="100%" stopColor="#ff4da6" />
          </linearGradient>
        </defs>
        <text x="50%" y="62%" textAnchor="middle" className="pinky-text">Happy Birthday Pinky</text>
      </svg>

      <div className={`message-lines ${showLines ? 'enter' : ''}`} aria-live="polite">
        {MESSAGE_LINES.map((line, idx) => (
          <div
            key={idx}
            className={`line ${showLines ? 'enter' : ''}`}
            // keep at least 1s between each line, incrementing for subsequent lines
            style={{ transitionDelay: `${(idx + 1) * 1000}ms` }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  )
}
