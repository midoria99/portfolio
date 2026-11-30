import { useEffect, useRef } from 'react'

/**
 * Layered night sky: three depths of twinkling stars plus a few soft drifting
 * particles. Rendered on one canvas, paused when the tab is hidden, and drawn
 * once (static) when the visitor prefers reduced motion.
 */
export default function Starfield() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const rand = (a, b) => a + Math.random() * (b - a)
    let w = 0, h = 0, dpr = 1, stars = [], dust = [], raf = 0, lastW = 0

    // [radius range, alpha range, twinkle speed, density per 10k px², colour]
    const layers = [
      { r: [0.3, 0.7], a: [0.25, 0.6], speed: 0.6, density: 0.9, color: '255,255,255' },
      { r: [0.6, 1.1], a: [0.35, 0.8], speed: 1.0, density: 0.35, color: '221,214,254' },
      { r: [1.0, 1.6], a: [0.5, 0.95], speed: 1.5, density: 0.07, color: '165,180,252', glow: true },
    ]

    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const area = (w * h) / 10000
      const scale = w < 700 ? 0.6 : 1
      stars = layers.flatMap((l) =>
        Array.from({ length: Math.round(area * l.density * scale) }, () => ({
          x: rand(0, w), y: rand(0, h), r: rand(...l.r), a: rand(...l.a),
          p: rand(0, Math.PI * 2), s: l.speed * rand(0.7, 1.3), c: l.color, glow: !!l.glow,
        })),
      )
      dust = Array.from({ length: w < 700 ? 10 : 22 }, () => ({
        x: rand(0, w), y: rand(0, h), r: rand(1.2, 2.6), a: rand(0.12, 0.3),
        vx: rand(-0.01, 0.01), vy: rand(-0.025, -0.008), hue: Math.random() < 0.5 ? '167,139,250' : '96,165,250',
      }))
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const tw = reduced ? 1 : 0.55 + 0.45 * Math.sin(s.p + (t / 1000) * s.s)
        ctx.globalAlpha = s.a * tw
        ctx.fillStyle = `rgb(${s.c})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
        if (s.glow) {
          ctx.globalAlpha = s.a * tw * 0.18
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      for (const d of dust) {
        if (!reduced) {
          d.x += d.vx * 16; d.y += d.vy * 16
          if (d.y < -10) { d.y = h + 10; d.x = rand(0, w) }
          if (d.x < -10) d.x = w + 10
          if (d.x > w + 10) d.x = -10
        }
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 5)
        g.addColorStop(0, `rgba(${d.hue},${d.a})`)
        g.addColorStop(1, `rgba(${d.hue},0)`)
        ctx.globalAlpha = 1
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r * 5, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    function loop(t) {
      draw(t)
      raf = requestAnimationFrame(loop)
    }

    const start = () => { if (!reduced && !raf) raf = requestAnimationFrame(loop) }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }

    build()
    lastW = window.innerWidth
    draw(0)
    start()

    let resizeTimer = 0
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        // Mobile browsers fire resize while the URL bar collapses; only rebuild on real changes.
        if (Math.abs(window.innerWidth - lastW) > 40 || Math.abs(window.innerHeight - h) > 160) {
          lastW = window.innerWidth
          build()
          draw(performance.now())
        }
      }, 150)
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stop()
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__nebula" />
      <canvas ref={canvasRef} className="sky__stars" />
    </div>
  )
}
