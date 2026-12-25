export const BRAND = 'ORVAY'

export const SCENES = [
  { id: 'hero', frames: 60, length: 300, bg: ['#0d1017', '#0d1017'], fit: 'cover' },
  { id: 'explode', frames: 90, length: 540, bg: ['#0d1017', '#39455b'], fit: 'contain' },
  { id: 'calibre', frames: 48, length: 320, bg: ['#1b1512', '#1b1512'], fit: 'cover' },
  { id: 'macro', frames: 48, length: 320, bg: ['#0b0b0c', '#0b0b0c'], fit: 'cover' },
  { id: 'trio', frames: 56, length: 340, bg: ['#16233a', '#16233a'], fit: 'contain' },
  { id: 'box', frames: 56, length: 320, bg: ['#6d5a45', '#6d5a45'], fit: 'contain' },
]

export const TICKERS = {
  hero: ['Automatic', 'Small seconds', 'Date at three', 'Leather strap', 'Knurled bezel'],
  calibre: ['Tide', 'Dune', 'Ember', 'Pay on delivery', 'Boxed'],
}


export const COPY = {
  hero: [
    { from: 0, to: 0.3, kicker: 'Automatic · 100 M', title: 'Built to outlast the moment.', text: 'Scroll to turn it over. Three models, one case, no battery.' },
    { from: 0.36, to: 0.66, kicker: 'The case', title: 'Steel you can feel.', text: 'A knurled bezel your thumb finds without looking, and a fluted crown that winds with a soft click.' },
    { from: 0.72, to: 1, kicker: 'The Tide', title: 'Midnight blue.', text: 'Applied markers, a small seconds dial and one flash of orange.' },
  ],
  explode: [
    { from: 0, to: 0.22, low: true, kicker: 'Inside', title: 'Taken apart.', text: 'Every layer has a job.' },
    { from: 0.34, to: 0.62, low: true, kicker: 'Seven layers', title: 'Nothing hidden.', text: 'Crystal, bezel, hands, dial, movement, case and back.' },
    { from: 0.74, to: 1, low: true, kicker: 'The strap', title: 'Leather that ages with you.', text: 'Stitched at both edges, closed with a steel buckle.' },
  ],
  calibre: [
    { from: 0, to: 0.4, kicker: 'The movement', title: 'It runs on you.', text: 'Wear it and it keeps going. No charger, no cell to replace.' },
    { from: 0.55, to: 1, kicker: 'Up close', title: 'Gears, spring, balance.', text: 'The balance wheel swings back and forth and the gear train turns that rhythm into time.' },
  ],
  macro: [
    { from: 0.05, to: 0.45, kicker: 'The Ember', title: 'Black on black.', text: 'Matte case, matte strap, orange where it counts.' },
    { from: 0.6, to: 1, kicker: 'Details', title: 'Made to be looked at closely.', text: 'Applied markers, lume-filled hands, a fluted crown.' },
  ],
  trio: [
    { from: 0, to: 0.35, low: true, kicker: 'The family', title: 'One becomes three.', text: 'Same bones, three moods.' },
    { from: 0.72, to: 1, low: true, kicker: 'Choose', title: 'Tide. Dune. Ember.', text: 'Cool steel, warm rose gold or all black.' },
  ],
  box: [
    { from: 0, to: 0.35, kicker: 'The Dune', title: 'Yours, boxed.', text: 'Rose gold on tan leather, resting on a soft cushion.' },
    { from: 0.45, to: 0.72, kicker: 'A gift, ready', title: 'Close the lid.', text: 'The strap wraps the cushion and the whole watch stays snug inside.' },
    { from: 0.8, to: 1, kicker: 'Delivery', title: 'Sealed for you.', text: 'Order below and pay when it reaches you.' },
  ],
}


export const PARTS = [
  { name: 'Crystal', note: 'Domed sapphire', y: 0.062, x: 0.619 },
  { name: 'Bezel', note: 'Knurled steel', y: 0.203, x: 0.617 },
  { name: 'Hands', note: 'Lume filled', y: 0.335, x: 0.6 },
  { name: 'Dial', note: 'Applied markers', y: 0.467, x: 0.615 },
  { name: 'Movement', note: 'Automatic calibre', y: 0.606, x: 0.614 },
  { name: 'Case', note: 'Brushed and polished', y: 0.726, x: 0.613 },
  { name: 'Case back', note: 'Screwed down', y: 0.887, x: 0.612 },
]

export const STORY = [
  { title: 'One case, three characters', text: 'We settled on one shape and spent our attention on it: a slim case, short lugs that hug the wrist, and a bezel with real grip. Then we dressed it three ways.' },
  { title: 'Readable first', text: 'Long markers, a clear date at three and a seconds dial of its own. You should be able to read the time before you have finished looking.' },
  { title: 'No charging', text: 'An automatic movement is wound by the motion of your arm. Leave it for a few days and a few turns of the crown bring it back.' },
]

export const SPECS = [
  ['Movement', 'Automatic'], ['Case', '40 mm stainless steel'], ['Crystal', 'Domed sapphire'],
  ['Water resistance', '100 m'], ['Strap', '20 mm leather'], ['Display', 'Hours, minutes, small seconds, date'],
]

export const FAQ = [
  ['How do I pay?', 'You pay on delivery. Nothing is charged on this website.'],
  ['How do I order?', 'Add a watch to your bag, fill in your name, phone and address, and place the order. You get an order number on screen.'],
  ['Can I see a watch closely first?', 'Click any product photo. You can zoom in, switch angles and drag to turn it all the way round.'],
]
