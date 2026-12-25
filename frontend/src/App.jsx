import { Fragment, useEffect, useState } from 'react'
import Bag from './Bag'
import Scene from './Scene'
import Shop from './Shop'
import Viewer from './Viewer'
import { useCart } from './cart'
import { BRAND, FAQ, SCENES, SPECS, STORY, TICKERS } from './content'
import './App.css'

const Ticker = ({ words }) => (
  <div className="ticker" aria-hidden="true">
    <div>
      {[0, 1].map((half) => (
        <p key={half}>{[...words, ...words].map((w, i) => <span key={i}>{w}</span>)}</p>
      ))}
    </div>
  </div>
)

export default function App() {
  const cart = useCart()
  const [product, setProduct] = useState(null)
  const [bagOpen, setBagOpen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver((all) => all.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const add = (id) => {
    cart.add(id)
    setProduct(null)
    setBagOpen(true)
  }

  return (
    <>
      <header>
        <a className="logo" href="#top">{BRAND}</a>
        <nav>
          <a href="#story">Story</a>
          <a href="#specs">Specs</a>
          <a href="#lineup">Shop</a>
          <button type="button" onClick={() => setBagOpen(true)}>Bag <b key={cart.count}>{cart.count}</b></button>
        </nav>
      </header>
      <main id="top">
        {SCENES.map((s) => (
          <Fragment key={s.id}>
            <Scene {...s} />
            {TICKERS[s.id] && <Ticker words={TICKERS[s.id]} />}
          </Fragment>
        ))}
        <Shop onOpen={setProduct} onAdd={add} />
        <section id="story" className="band">
          <h2 className="reveal">Why we made it.</h2>
          <div className="columns">
            {STORY.map((s) => (
              <article key={s.title} className="reveal">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="specs" className="band alt">
          <h2 className="reveal">The details.</h2>
          <dl>
            {SPECS.map(([k, v]) => (
              <div key={k} className="reveal"><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>
        <section className="band">
          <h2 className="reveal">Good to know.</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q} className="reveal"><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>
      </main>
      <footer>{BRAND} · Automatic watches</footer>
      {product && <Viewer product={product} onClose={() => setProduct(null)} onAdd={add} />}
      {bagOpen && <Bag cart={cart} onClose={() => setBagOpen(false)} />}
    </>
  )
}
