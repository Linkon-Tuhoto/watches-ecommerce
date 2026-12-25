import { useEffect, useState } from 'react'
import catalog from './catalog.json'

export const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: catalog.currency, maximumFractionDigits: 0 }).format(n)
export const asset = (name) => `${import.meta.env.BASE_URL}frames/${name}.webp`

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('bag'))
    return saved.filter((l) => catalog.products.some((p) => p.id === l.id) && Number.isInteger(l.qty))
  } catch {
    return []
  }
}

export function useCart() {
  const [lines, setLines] = useState(load)
  useEffect(() => {
    try { localStorage.setItem('bag', JSON.stringify(lines)) } catch { /* private mode */ }
  }, [lines])

  const set = (id, qty) =>
    setLines((old) => {
      if (qty < 1) return old.filter((l) => l.id !== id)
      const next = { id, qty: Math.min(qty, 10) }
      return old.some((l) => l.id === id) ? old.map((l) => (l.id === id ? next : l)) : [...old, next]
    })
  const items = lines.map((l) => ({ ...l, ...catalog.products.find((p) => p.id === l.id) }))
  return {
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    total: items.reduce((n, i) => n + i.qty * i.price, 0),
    add: (id) => set(id, (lines.find((l) => l.id === id)?.qty || 0) + 1),
    set,
    clear: () => setLines([]),
  }
}
