export const serviceGroups = [
  {
    id: 'nails',
    label: 'Nails',
    items: [
      { name: 'Polish', note: 'Colour on natural nails, shaped and finished. The quick one.', price: 5 },
      { name: 'French Polish', note: 'The classic white tip, hand-painted.', price: 7 },
      { name: 'Manicure', note: 'Shape, cuticle work, buff and finish — the base every other nail service starts from.', price: 5 },
      { name: 'Pedicure', note: 'Same care on the feet — shaping, cuticles, heels smoothed.', price: 10 },
      { name: 'Gel', note: 'Cured colour that stays glossy for two to three weeks without chipping.', price: 10 },
      { name: 'Gel French', note: 'Gel wear with the French tip. Grows out cleanly, so it lasts longer before it needs redoing.', price: 15 },
      { name: 'Rubber Base', note: 'A flexible base under gel colour — stops the colour cracking on nails that bend.', price: 10 },
      { name: 'Builder Gel', note: 'Adds strength and a little length to your own nail, for nails that break before they get long.', price: 10 },
      { name: 'Poly Gel', note: 'Lighter than acrylic, sculpted to the shape you want — strong without the weight.', price: 10 },
      { name: 'Fake Nails', note: 'A full set applied and shaped.', price: 20 },
      { name: 'Nail Extensions', note: 'Length built on properly and sculpted to your hand — the full set, done to last.', price: 35 },
    ],
    footnote: 'Same-day appointments are often possible for nails — message on WhatsApp and ask.',
  },
  {
    id: 'medical',
    label: 'Medical',
    items: [
      { name: 'Medical Manicure', note: 'For nails that are damaged, thickened or ingrown — treated rather than covered up.', price: 15 },
      { name: 'Medical Pedicure', note: 'Ingrown toenails, hard skin and calluses, dealt with properly.', price: 25 },
    ],
    footnote: 'Tools are sterilised between every client. This is treatment, not a cosmetic finish — if something looks like it needs a doctor rather than a salon, you’ll be told.',
  },
  {
    id: 'packages',
    label: 'Packages',
    items: [
      { name: 'Bridal Package', note: 'Manicure + pedicure + gel or polish', price: 20 },
      { name: 'Package Two', note: 'Manicure + pedicure + extensions', price: 40 },
      { name: 'Package Three', note: 'Manicure + pedicure', price: 30 },
    ],
    footnote: 'Booked together, these come in under the individual prices.',
  },
  {
    id: 'lashes',
    label: 'Lashes',
    items: [
      { name: 'Classic', note: 'One extension on each natural lash — looks like your own lashes, on a good day.', price: 25 },
      { name: 'Full Set · Simple', note: 'Fuller than classic, still natural enough for every day.', price: 30 },
      { name: 'Full Set · Silk', note: 'Softer and glossier, with a bit more curl.', price: 35 },
      { name: 'Full Set · Volume', note: 'Several fine extensions fanned onto each lash — the full, dark look.', price: 40 },
    ],
    footnote: 'A set typically lasts two to four weeks before it needs a refill — ask on WhatsApp for the current refill price when you book.',
  },
  {
    id: 'makeup',
    label: 'Makeup',
    items: [
      { name: 'Simple Makeup', note: 'Clean, natural, for a normal evening out.', price: 50 },
      { name: 'Full Makeup', note: 'Full coverage, contour and lashes. Photographs well.', price: 70 },
      { name: 'Engagement · Khotbe', note: 'Built to last the whole night and survive the photos.', price: 150 },
      { name: 'Bridal', note: 'The complete look for the day. Ask about a trial when you book.', price: 200 },
    ],
    footnote: 'Themed looks on request. Home service is available for any of these for an extra charge — message on WhatsApp with your location for a price. Bridal and engagement bookings need more notice than a same-day makeup appointment, so the earlier you message, the better.',
  },
]
