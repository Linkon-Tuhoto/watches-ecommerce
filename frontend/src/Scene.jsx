import { useEffect, useRef, useState } from 'react'
import { COPY, PARTS } from './content'

const clamp = (v) => Math.min(1, Math.max(0, v))
const src = (id, i) => `${import.meta.env.BASE_URL}frames/${id}_${String(i).padStart(3, '0')}.webp`
const mix = (a, b, t) => {
  const n = (h, s) => parseInt(h.slice(s, s + 2), 16)
  return `rgb(${[1, 3, 5].map((s) => Math.round(n(a, s) + (n(b, s) - n(a, s)) * t)).join(',')})`
}


export default function Scene({ id, frames, length, bg, fit }) {
  const section = useRef(null)
  const stage = useRef(null)
  const canvas = useRef(null)
  const parts = useRef(null)
  const copy = useRef([])
  const [near, setNear] = useState(id === 'hero')

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '200% 0px' })
    io.observe(section.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!near) return
    const imgs = Array.from({ length: frames }, (_, i) => {
      const im = new Image()
      im.src = src(id, i)
      return im
    })
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.current.getContext('2d')
    let shown = null
    let raf

    const draw = () => {
      raf = requestAnimationFrame(draw)
      const r = section.current.getBoundingClientRect()
      if (r.bottom < 0 || r.top > window.innerHeight) return
      const target = clamp(-r.top / (r.height - stage.current.clientHeight))
      shown = shown === null || still ? target : shown + (target - shown) * 0.16
      const p = shown
      stage.current.style.setProperty('--p', p)

      const W = stage.current.clientWidth
      const H = stage.current.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.current.width !== Math.round(W * dpr)) canvas.current.width = Math.round(W * dpr)
      if (canvas.current.height !== Math.round(H * dpr)) canvas.current.height = Math.round(H * dpr)

      // nearest frame that has loaded
      let i = Math.round(p * (frames - 1))
      while (i > 0 && !(imgs[i].complete && imgs[i].naturalWidth)) i--
      const im = imgs[i]

      const bgT = clamp((p - 0.12) / 0.3)
      stage.current.style.background = mix(bg[0], bg[1], bgT)

      copy.current.forEach((el, k) => {
        if (!el) return
        const c = COPY[id][k]
        const inn = c.from === 0 ? 1 : clamp((p - c.from) / 0.07)
        const out = c.to === 1 ? 1 : clamp((c.to - p) / 0.07)
        const o = Math.min(inn, out)
        el.style.opacity = o
        el.classList.toggle('on', o > 0.35) // runs the word-by-word entrance
      })

      ctx.clearRect(0, 0, canvas.current.width, canvas.current.height)
      if (!im.naturalWidth) return
      const contain = Math.min(W / im.naturalWidth, H / im.naturalHeight)
      const cover = Math.max(W / im.naturalWidth, H / im.naturalHeight)

      let s = fit === 'cover' ? Math.min(cover, contain * 2) : W < H ? Math.min(cover, contain * 1.75) : contain
      if (id === 'explode') s = contain * (W < H ? 1.25 : 0.9)
      if (id === 'trio') s = contain * (W < H ? 1.2 : 1)
      const w = im.naturalWidth * s
      const h = im.naturalHeight * s

      const x = id === 'explode' && W < H ? -w * 0.055 * clamp(p * 4) + ((W - w) / 2) * (1 - clamp(p * 4)) : (W - w) / 2
      let y = (H - h) / 2
      if (id === 'explode' || id === 'box') y += H * 0.03 
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.drawImage(im, x, y, w, h)
      if (h < H - 2 && id !== 'box' && id !== 'trio') {
        ctx.globalCompositeOperation = 'destination-out'
        for (const [from, to] of [[y, y + h * 0.1], [y + h, y + h * 0.9]]) {
          if (id === 'explode' && p > 0.1) break
          const g = ctx.createLinearGradient(0, from, 0, to)
          g.addColorStop(0, '#000')
          g.addColorStop(1, 'transparent')
          ctx.fillStyle = g
          ctx.fillRect(0, Math.min(from, to), W, Math.abs(to - from))
        }
        ctx.globalCompositeOperation = 'source-over'
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0)

      if (parts.current) {
        Object.assign(parts.current.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` })
        ;[...parts.current.children].forEach((el, k) => {
          el.style.opacity = clamp((p - 0.84 - k * 0.01) / 0.06)
        })
      }
    }
    draw()
    return () => cancelAnimationFrame(raf)
  }, [near, id, frames, bg, fit])

  return (
    <section ref={section} className={`scene scene-${id}`} style={{ height: `${length}vh`, background: bg[1] }}>
      <div ref={stage} className="stage" style={{ background: bg[0] }}>
        <canvas ref={canvas} aria-label={`Animated ${id} view of the watch`} role="img" />
        {id === 'explode' && (
          <ul ref={parts} className="parts">
            {PARTS.map((part) => (
              <li key={part.name} style={{ top: `${part.y * 100}%`, left: `${part.x * 100}%` }}>
                <i />
                <span>
                  <b>{part.name}</b>
                  <small>{part.note}</small>
                </span>
              </li>
            ))}
          </ul>
        )}
        {COPY[id].map((c, k) => (
          <div key={c.title} ref={(el) => (copy.current[k] = el)} className={c.low ? 'copy low' : 'copy'}>
            <p className="kicker">{c.kicker}</p>
            <h2 aria-label={c.title}>
              {c.title.split(' ').map((word, w) => (
                <span key={w} aria-hidden="true" className="word">
                  <span style={{ transitionDelay: `${w * 70}ms` }}>{word}</span>{' '}
                </span>
              ))}
            </h2>
            <p className="body">{c.text}</p>
          </div>
        ))}
        <b className="progress" />
      </div>
    </section>
  )
}
