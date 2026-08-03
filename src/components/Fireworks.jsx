import React, { useRef, useEffect } from 'react'

function rand(min, max) {
  return Math.random() * (max - min) + min
}

export default function Fireworks() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const fireworks = []
    const particles = []

    function resize() {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }

    window.addEventListener('resize', resize)

    function createFirework(x, y) {
      const hue = Math.floor(rand(0, 360))
      const count = Math.floor(rand(30, 60))
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = rand(2, 7)
        particles.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: rand(40, 100),
          age: 0,
          hue,
          alpha: 1
        })
      }
    }

    let last = Date.now()
    let spawnTimer = 0

    function loop() {
      const now = Date.now()
      const dt = now - last
      last = now

      ctx.fillStyle = 'rgba(0,0,0,0.2)'
      ctx.fillRect(0, 0, w, h)

      // spawn fireworks periodically at random positions near top
      spawnTimer += dt
      if (spawnTimer > 300) {
        spawnTimer = 0
        const x = rand(50, w - 50)
        const y = rand(50, h * 0.6)
        createFirework(x, y)
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.vy += 0.02 // gravity
        p.x += p.vx
        p.y += p.vy
        p.age++
        p.alpha = 1 - p.age / p.life
        ctx.beginPath()
        ctx.fillStyle = `hsla(${p.hue},90%,60%,${p.alpha})`
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2)
        ctx.fill()
        if (p.age >= p.life) particles.splice(i, 1)
      }

      requestAnimationFrame(loop)
    }

    // clear once and start
    ctx.fillStyle = 'black'
    ctx.fillRect(0, 0, w, h)
    loop()

    return () => {
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="fireworks-canvas" />
}
