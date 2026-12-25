import { useEffect, useRef, useState } from 'react'
import catalog from './catalog.json'
import { asset, money } from './cart'


function Card({ product, onOpen, onAdd }) {
  const [turn, setTurn] = useState(null)
  const timer = useRef(null)
  const stop = () => {
    clearInterval(timer.current)
    setTurn(null)
  }
  useEffect(() => () => clearInterval(timer.current), [])

  return (
    <article className="reveal">
      <button type="button" className="shot" aria-label={`View ${product.name} full size`}
        onClick={() => { stop(); onOpen(product) }}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return
          let i = 0
          clearInterval(timer.current)
          timer.current = setInterval(() => setTurn((i = (i + 1) % 24)), 90)
        }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          e.currentTarget.style.setProperty('--rx', `${((r.top + r.height / 2 - e.clientY) / r.height) * 10}deg`)
          e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left - r.width / 2) / r.width) * 10}deg`)
        }}
        onPointerLeave={(e) => {
          stop()
          e.currentTarget.style.setProperty('--rx', '0deg')
          e.currentTarget.style.setProperty('--ry', '0deg')
        }}>
        <img src={asset(turn === null ? `still-${product.id}_000` : `spin-${product.id}_${String(turn).padStart(3, '0')}`)} alt="" loading="lazy" />
        <span>View full image</span>
      </button>
      <h3>{product.name}</h3>
      <p>{product.detail}</p>
      <div className="row">
        <strong>{money(product.price)}</strong>
        <button type="button" className="buy" onClick={() => onAdd(product.id)}>Add to bag</button>
      </div>
    </article>
  )
}

export default function Shop({ onOpen, onAdd }) {
  return (
    <section id="lineup">
      <h2 className="reveal">The lineup.</h2>
      <p className="lead reveal">Pick yours. Click a photo to see it full size.</p>
      <div className="cards">
        {catalog.products.map((p) => (
          <Card key={p.id} product={p} onOpen={onOpen} onAdd={onAdd} />
        ))}
      </div>
    </section>
  )
}
