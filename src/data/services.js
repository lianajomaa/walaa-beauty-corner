export const serviceGroups = [
  {
    id: 'nails',
    label: 'Nails',
    items: [
      { name: 'Polish', note: 'Colour on natural nails, shaped and finished. The quick one.', price: 5 },
      { name: 'Gel Color', note: 'Cured colour that stays glossy for two to three weeks without chipping.', price: 10 },
      { name: 'Gel French', note: 'Gel wear with the French tip. Grows out cleanly, so it lasts longer before it needs redoing.', price: 15 },
      { name: 'Manicure', note: 'Shape, cuticle work, buff and finish — the base every other nail service starts from.', price: 7 },
      { name: 'Extra Manicure', note: 'A longer manicure with extra time on cuticles and hand care.', price: 10 },
      { name: 'Pedicure', note: 'Shaping, cuticles and heels smoothed — the base every other foot service starts from.', price: 10 },
      { name: 'Extra Pedicure', note: 'A longer pedicure with extra time on hard skin and cuticles.', price: 15 },
      { name: 'Poly Gel', note: 'Lighter than acrylic, sculpted to the shape you want — strong without the weight.', price: 5 },
      { name: 'Fake Nails', note: 'A full set applied and shaped, priced by length.', price: '25–30' },
      { name: 'Nail Extensions', note: 'Length built on properly and sculpted to your hand, priced by length.', price: '40–45' },
      { name: 'Russian Manicure', note: 'A precise, dry manicure that clears the cuticle fully for a cleaner, longer-lasting finish.', price: 15 },
      { name: 'Russian Pedicure', note: 'The same precise, dry technique, done on the feet.', price: 20 },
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
      { name: 'Bridal Package', note: 'Manicure + pedicure + gel or polish', price: 35 },
      { name: 'Package Two', note: 'Manicure + pedicure + extensions', price: 50 },
      { name: 'Package Three', note: 'Manicure + pedicure', price: 25 },
    ],
    footnote: 'Booked together, these come in under the individual prices.',
  },
  {
    id: 'lashes',
    label: 'Lashes',
    items: [
      { name: 'Classic', note: 'One extension on each natural lash — looks like your own lashes, on a good day.', price: 30 },
      { name: 'Hybrid', note: 'A mix of classic and volume fans — fuller than classic, still wearable every day.', price: 40 },
      { name: 'Volume', note: 'Several fine extensions fanned onto each lash, for a fuller, darker look without the weight.', price: 45 },
      { name: 'Mega Volume', note: 'The fullest, darkest set — maximum drama, still handled gently on the natural lash.', price: 50 },
      { name: 'Silk Lashes', note: 'Softer and glossier than classic, with a bit more curl.', price: 45 },
    ],
    footnote: 'A set typically lasts two to four weeks before it needs a refill — ask on WhatsApp for the current refill price when you book.',
  },
  {
    id: 'face',
    label: 'Face',
    items: [
      { name: 'Eyebrow Shaping', note: 'Threaded and shaped to suit your face.', price: 5 },
      { name: 'Moustache', note: 'Quick upper-lip threading.', price: 3 },
      { name: 'Full Face', note: 'Full face threading, done in one sitting.', price: 10 },
    ],
    footnote: 'Threading only — ask on WhatsApp if anything here needs more detail.',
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