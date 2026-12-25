import { useRef, useState } from 'react'
import Modal from './Modal'
import { asset, money } from './cart'

const SPIN = 24
const VIEWS = ['Front angle', 'Dial', 'Crown side']
const pad = (i) => String(i).padStart(3, '0')


export default function Viewer({ product, onClose, onAdd }) {
  const [view, setView] = useState(0) 
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const [angle, setAngle] = useState(0)
  const drag = useRef(null)
  const spinning = view === VIEWS.length

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    if (zoom) setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
    if (spinning && drag.current) {
      const steps = Math.round((e.clientX - drag.current.x) / 14)
      setAngle((((drag.current.angle + steps) % SPIN) + SPIN) % SPIN)
    }
  }

  return (
    <Modal className="viewer" label={product.name} onClose={onClose}>
      <div className={`big ${zoom ? 'zoomed' : ''} ${spinning ? 'spin' : ''}`}
        onPointerMove={move}
        onPointerDown={(e) => {
          if (!spinning) return
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = { x: e.clientX, angle }
        }}
        onPointerUp={() => (drag.current = null)}
        onClick={(e) => { if (!spinning) { move(e); setZoom(!zoom) } }}>
        {spinning ? (
          
          Array.from({ length: SPIN }, (_, i) => (
            <img key={i} src={asset(`spin-${product.id}_${pad(i)}`)} alt={i === angle ? `${product.name}, rotating view` : ''}
              style={{ opacity: i === angle ? 1 : 0 }} draggable="false" />
          ))
        ) : (
          <img src={asset(`still-${product.id}_${pad(view)}`)} alt={`${product.name}, ${VIEWS[view]}`}
            style={{ transformOrigin: origin }} draggable="false" />
        )}
        <span className="hint">{spinning ? 'Drag to turn' : zoom ? 'Click to zoom out' : 'Click to zoom in'}</span>
      </div>

      <aside>
        <h3>{product.name}</h3>
        <p className="detail">{product.detail}</p>
        <p>{product.story}</p>
        <strong>{money(product.price)}</strong>
        <div className="thumbs">
          {VIEWS.map((v, i) => (
            <button type="button" key={v} aria-pressed={view === i} onClick={() => { setView(i); setZoom(false) }}>
              <img src={asset(`still-${product.id}_${pad(i)}`)} alt={v} />
            </button>
          ))}
          <button type="button" aria-pressed={spinning} onClick={() => { setView(VIEWS.length); setZoom(false) }}>360°</button>
        </div>
        {spinning && (
          <input type="range" min="0" max={SPIN - 1} value={angle} onChange={(e) => setAngle(Number(e.target.value))} aria-label="Rotate watch" />
        )}
        <button type="button" className="buy" onClick={() => onAdd(product.id)}>Add to bag</button>
      </aside>
    </Modal>
  )
}
