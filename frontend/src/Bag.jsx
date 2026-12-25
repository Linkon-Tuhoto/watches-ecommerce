import { useState } from 'react'
import Modal from './Modal'
import { asset, money } from './cart'

const FIELDS = [
  { name: 'name', label: 'Full name', autoComplete: 'name', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'email', label: 'Email (optional)', type: 'email', autoComplete: 'email' },
  { name: 'city', label: 'Town or city', autoComplete: 'address-level2', required: true },
  { name: 'address', label: 'Delivery address', autoComplete: 'street-address', required: true },
  { name: 'notes', label: 'Notes (optional)' },
]

export default function Bag({ cart, onClose }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    const customer = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ customer, items: cart.items.map(({ id, qty }) => ({ id, qty })) }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setDone(data)
      cart.clear()
    } catch (err) {
      // only show our own messages; network and parse errors get a plain sentence
      setError(err instanceof TypeError || err instanceof SyntaxError ? 'We could not reach the shop. Your order was not placed.' : err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal className="bag" label="Your bag" onClose={onClose}>
      <h3>{done ? 'Order placed' : 'Your bag'}</h3>
      {done ? (
        <div className="done">
          <p>Your order number is</p>
          <strong>{done.id}</strong>
          <p>Total to pay on delivery: {money(done.total)}</p>
          <button type="button" className="buy" onClick={onClose}>Keep looking</button>
        </div>
      ) : !cart.count ? (
        <p>Your bag is empty.</p>
      ) : (
        <>
          <ul>
            {cart.items.map((i) => (
              <li key={i.id}>
                <img src={asset(`still-${i.id}_000`)} alt="" />
                <div>
                  <b>{i.name}</b>
                  <span>{money(i.price)}</span>
                </div>
                <div className="qty">
                  <button type="button" onClick={() => cart.set(i.id, i.qty - 1)} aria-label={`One fewer ${i.name}`}>−</button>
                  {i.qty}
                  <button type="button" onClick={() => cart.set(i.id, i.qty + 1)} aria-label={`One more ${i.name}`}>+</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="total"><span>Total</span><b>{money(cart.total)}</b></p>
          <form onSubmit={submit}>
            {FIELDS.map(({ label, ...field }) => (
              <label key={field.name}>
                {label}
                <input {...field} />
              </label>
            ))}
            {error && <p className="error" role="alert">{error}</p>}
            <button className="buy" disabled={busy}>{busy ? 'Placing order…' : 'Place order · pay on delivery'}</button>
          </form>
        </>
      )}
    </Modal>
  )
}
