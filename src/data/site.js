const bookingMessage = "Hi Walaa Beauty Corner! I'd like to book an appointment."

export const site = {
  name: 'Walaa Beauty Corner',
  area: 'Bitar Center',
  city: 'Tyre',
  country: 'Lebanon',
  address: 'Bitar Center, Tyre, Lebanon',
  phone: '+961 78 732 206',
  phoneHref: 'tel:+96178732206',
  whatsapp: `https://wa.me/96178732206?text=${encodeURIComponent(bookingMessage)}`,
  instagram: 'https://www.instagram.com/walaa_beauty_corner',
  nav: [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'About', to: '/about' },
    { label: 'Visit', to: '/visit' },
  ],
}
