import { useEffect, useRef } from 'react'

const COLORS = [
  '#F5DFB0', // soft champagne
  '#E8C57B', // warm gold
  '#F7EFE0', // ivory spark
  '#E59B78', // rose amber
  '#FFD48A', // bright gold
  '#D8A2B8', // soft blush champagne
]

function randomBetween(min, max) {
  return Math.random() * (max - min) + min
}

export default function FireworksCanvas({ burstSignal }) {
  const canvasRef = useRef(null)
  const spawnBurstRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    let rafId = null

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    // Subtle floating champagne stardust
    const dustCount = Math.min(48, Math.floor((width * height) / 28000))
    const dust = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: randomBetween(0.6, 2.0),
      vx: randomBetween(-0.12, 0.12),
      vy: randomBetween(-0.28, -0.06),
      alpha: randomBetween(0.14, 0.55),
      pulse: randomBetween(0, Math.PI * 2),
      color: COLORS[Math.floor(Math.random() * 3)],
    }))

    const rockets = []
    const particles = []

    const explodeAt = (x, y, intensity = 1) => {
      const count = Math.floor(randomBetween(38, 62) * intensity)
      const mainColor = COLORS[Math.floor(Math.random() * COLORS.length)]
      const accentColor = COLORS[Math.floor(Math.random() * COLORS.length)]

      // Soft flash glow
      particles.push({
        type: 'flash',
        x,
        y,
        r: 6,
        alpha: 0.55,
        decay: 0.045,
        color: mainColor,
      })

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + randomBetween(-0.08, 0.08)
        const speed = randomBetween(1.4, 5.2) * intensity
        const isSpark = Math.random() > 0.35
        particles.push({
          type: 'spark',
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: randomBetween(0.035, 0.065),
          friction: randomBetween(0.965, 0.985),
          alpha: 1,
          decay: randomBetween(0.011, 0.022),
          size: isSpark ? randomBetween(1.4, 2.6) : randomBetween(2.2, 3.2),
          color: Math.random() > 0.3 ? mainColor : accentColor,
          trail: [],
        })
      }
    }

    const launchRocket = (targetX, targetY, intensity = 1) => {
      if (reducedMotion) return
      const startX = targetX ?? randomBetween(width * 0.14, width * 0.86)
      const destY = targetY ?? randomBetween(height * 0.12, height * 0.42)
      rockets.push({
        x: startX,
        y: height + 10,
        vx: randomBetween(-0.9, 0.9),
        vy: -randomBetween(8.5, 11.5),
        targetY: destY,
        intensity,
        color: COLORS[Math.floor(Math.random() * 3)],
      })
    }

    spawnBurstRef.current = (count = 3, intensity = 1.05, origin) => {
      if (reducedMotion) return
      if (origin && typeof origin.x === 'number' && typeof origin.y === 'number') {
        explodeAt(origin.x, origin.y, intensity)
        return
      }
      for (let i = 0; i < count; i++) {
        window.setTimeout(() => {
          launchRocket(
            randomBetween(width * 0.15, width * 0.85),
            randomBetween(height * 0.14, height * 0.46),
            intensity
          )
        }, i * 240)
      }
    }

    // Gentle opening ambient burst
    if (!reducedMotion) {
      window.setTimeout(() => launchRocket(width * 0.25, height * 0.22, 0.85), 650)
      window.setTimeout(() => launchRocket(width * 0.78, height * 0.2, 0.85), 1150)
    }

    // Occasional soft distant firework while viewing the page
    const ambientTimer = reducedMotion
      ? null
      : window.setInterval(() => {
          if (document.visibilityState === 'visible' && Math.random() > 0.35) {
            launchRocket(undefined, undefined, 0.72)
          }
        }, 5800)

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      // Draw stardust
      for (const d of dust) {
        d.pulse += 0.022
        if (!reducedMotion) {
          d.x += d.vx
          d.y += d.vy
          if (d.y < -6) {
            d.y = height + 6
            d.x = Math.random() * width
          }
          if (d.x < -6) d.x = width + 6
          if (d.x > width + 6) d.x = -6
        }
        const twinkle = 0.65 + Math.sin(d.pulse) * 0.35
        ctx.save()
        ctx.globalAlpha = d.alpha * twinkle
        ctx.fillStyle = d.color
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // Update rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]
        r.x += r.vx
        r.y += r.vy
        r.vy += 0.11

        ctx.save()
        ctx.globalAlpha = 0.85
        ctx.fillStyle = r.color
        ctx.shadowBlur = 10
        ctx.shadowColor = r.color
        ctx.beginPath()
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()

        if (r.y <= r.targetY || r.vy >= -0.8) {
          explodeAt(r.x, r.y, r.intensity)
          rockets.splice(i, 1)
        }
      }

      // Update explosion particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        if (p.type === 'flash') {
          p.r += 4.5
          p.alpha -= p.decay
          if (p.alpha <= 0) {
            particles.splice(i, 1)
            continue
          }
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3)
          grad.addColorStop(0, p.color)
          grad.addColorStop(1, 'transparent')
          ctx.save()
          ctx.globalAlpha = p.alpha * 0.45
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
          continue
        }

        p.trail.push({ x: p.x, y: p.y })
        if (p.trail.length > 5) p.trail.shift()

        p.vx *= p.friction
        p.vy *= p.friction
        p.vy += p.gravity
        p.x += p.vx
        p.y += p.vy
        p.alpha -= p.decay

        if (p.alpha <= 0) {
          particles.splice(i, 1)
          continue
        }

        // Subtle streak trail
        if (p.trail.length > 1) {
          ctx.save()
          ctx.globalAlpha = p.alpha * 0.35
          ctx.strokeStyle = p.color
          ctx.lineWidth = p.size * 0.7
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(p.trail[0].x, p.trail[0].y)
          for (let j = 1; j < p.trail.length; j++) {
            ctx.lineTo(p.trail[j].x, p.trail[j].y)
          }
          ctx.stroke()
          ctx.restore()
        }

        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (ambientTimer) window.clearInterval(ambientTimer)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    if (!burstSignal || !burstSignal.id || !spawnBurstRef.current) return
    spawnBurstRef.current(
      burstSignal.count ?? 4,
      burstSignal.intensity ?? 1.05,
      burstSignal.origin
    )
  }, [burstSignal])

  return (
    <canvas
      ref={canvasRef}
      className="fireworks-canvas"
      aria-hidden="true"
    />
  )
}
