export default function manifest() {
  return {
    name: 'Ezgu Amal Fondi — Bolalarni davolash fondi',
    short_name: 'Ezgu Amal Fondi',
    description: 'Bolalarni davolash xayriya fondi',
    start_url: '/uz',
    display: 'standalone',
    background_color: '#faf7f2',
    theme_color: '#17504e',
    icons: [
      { src: '/icons/192', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/512', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/512', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  };
}





