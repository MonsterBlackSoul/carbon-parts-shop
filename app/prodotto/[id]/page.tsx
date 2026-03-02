'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'

// --- DIZIONARIO ---
const DICTIONARY = {
  ITA: {
    shop: 'Shop',
    cart: 'Carrello',
    back: 'Torna al Catalogo',
    chooseFinish: 'Scegli Finitura',
    chooseWeave: 'Scegli Stesura (Trama)',
    addCart: 'Aggiungi al Carrello',
    yourCart: 'Il tuo Carrello',
    emptyCart: 'Il tuo carrello è vuoto.',
    total: 'Totale',
    checkout: 'Procedi al Checkout',
    notFound: 'Prodotto non trovato',
    finishes: { 'Lucido': 'Lucido', 'Opaco': 'Opaco', 'Forgiato': 'Forgiato' },
    weaves: { 'Twill 2x2': 'Twill 2x2', 'Plain 1x1': 'Plain 1x1', 'Nessuna': 'Nessuna' }
  },
  ENG: {
    shop: 'Shop',
    cart: 'Cart',
    back: 'Back to Catalog',
    chooseFinish: 'Choose Finish',
    chooseWeave: 'Choose Weave',
    addCart: 'Add to Cart',
    yourCart: 'Your Cart',
    emptyCart: 'Your cart is empty.',
    total: 'Total',
    checkout: 'Proceed to Checkout',
    notFound: 'Product not found',
    finishes: { 'Lucido': 'Glossy', 'Opaco': 'Matte', 'Forgiato': 'Forged' },
    weaves: { 'Twill 2x2': 'Twill 2x2', 'Plain 1x1': 'Plain 1x1', 'Nessuna': 'None' }
  }
}

// INCOLLA QUI LO STESSO DATABASE CHE HAI USATO NELLA HOMEPAGE (Con nameITA e nameENG)
const PRODUCTS = [
  // KTM
  { id: 101, modelId: '890-duke-r', year: '2023', nameITA: 'Parafango Anteriore', nameENG: 'Front Fender', position: 'Anteriore', price: 189, image: '/prodotti/ktm-parafango-ant.jpg' },
  { id: 102, modelId: '890-duke-r', year: '2023', nameITA: 'Parafango Posteriore', nameENG: 'Rear Hugger', position: 'Posteriore', price: 175, image: '/prodotti/ktm-parafango-post.jpg' },
  { id: 103, modelId: '890-duke-r', year: '2023', nameITA: 'Fianchetti Laterali', nameENG: 'Tank Side Panels', position: 'Carena', price: 210, image: '/prodotti/ktm-fianchetti.jpg' },
  { id: 104, modelId: '890-duke-r', year: '2023', nameITA: 'Copriserbatoio Completo', nameENG: 'Full Tank Cover', position: 'Carena', price: 299, image: '/prodotti/ktm-serbatoio.jpg' },
  { id: 105, modelId: '890-duke-r', year: '2023', nameITA: 'Mascherina Faro Anteriore', nameENG: 'Front Headlight Fairing', position: 'Anteriore', price: 145, image: '/prodotti/ktm-faro.jpg' },
  { id: 106, modelId: '890-duke-r', year: '2023', nameITA: 'Protezione Carter Frizione', nameENG: 'Clutch Cover Protection', position: 'Telaio', price: 125, image: '/prodotti/ktm-carter-frizione.jpg' },
  { id: 107, modelId: '890-duke-r', year: '2023', nameITA: 'Protezione Carter Accensione', nameENG: 'Ignition Cover Protection', position: 'Telaio', price: 125, image: '/prodotti/ktm-carter-accensione.jpg' },
  { id: 108, modelId: '890-duke-r', year: '2023', nameITA: 'Paracatena', nameENG: 'Chain Guard', position: 'Posteriore', price: 95, image: '/prodotti/ktm-paracatena.jpg' },
  { id: 109, modelId: '890-duke-r', year: '2023', nameITA: 'Paracalore Scarico', nameENG: 'Exhaust Heat Shield', position: 'Scarico', price: 85, image: '/prodotti/ktm-paracalore.jpg' },
  // DUCATI SF
  { id: 201, modelId: 'sf-v4s', year: '2025', nameITA: 'Alette Biplano', nameENG: 'Biplane Winglets', position: 'Carena', price: 349, image: '/prodotti/sf-alette.jpg' },
  { id: 202, modelId: 'sf-v4s', year: '2025', nameITA: 'Vasca Inferiore', nameENG: 'Belly Pan', position: 'Carena', price: 450, image: '/prodotti/sf-vasca.jpg' },
  { id: 203, modelId: 'sf-v4s', year: '2025', nameITA: 'Copritelaio Laterale', nameENG: 'Side Frame Covers', position: 'Telaio', price: 280, image: '/prodotti/sf-telaio.jpg' },
  { id: 204, modelId: 'sf-v4s', year: '2025', nameITA: 'Copriforcellone', nameENG: 'Swingarm Cover', position: 'Telaio', price: 260, image: '/prodotti/sf-forcellone.jpg' },
  { id: 205, modelId: 'sf-v4s', year: '2025', nameITA: 'Parafango Anteriore', nameENG: 'Front Fender', position: 'Anteriore', price: 210, image: '/prodotti/sf-parafango-ant.jpg' },
  { id: 206, modelId: 'sf-v4s', year: '2025', nameITA: 'Parafango Posteriore Corto', nameENG: 'Short Rear Fender', position: 'Posteriore', price: 190, image: '/prodotti/sf-parafango-post.jpg' },
  { id: 207, modelId: 'sf-v4s', year: '2025', nameITA: 'Cover Strumentazione', nameENG: 'Dashboard Cover', position: 'Anteriore', price: 130, image: '/prodotti/sf-strumentazione.jpg' },
  { id: 208, modelId: 'sf-v4s', year: '2025', nameITA: 'Fianchetti Radiatore', nameENG: 'Radiator Side Panels', position: 'Carena', price: 240, image: '/prodotti/sf-radiatore.jpg' },
  { id: 209, modelId: 'sf-v4s', year: '2025', nameITA: 'Cover Serbatoio Superiore', nameENG: 'Upper Tank Cover', position: 'Carena', price: 185, image: '/prodotti/sf-serbatoio.jpg' },
  { id: 210, modelId: 'sf-v4s', year: '2025', nameITA: 'Paratacchi in Carbonio', nameENG: 'Carbon Heel Guards', position: 'Telaio', price: 75, image: '/prodotti/sf-paratacchi.jpg' },
  // DUCATI PANIGALE
  { id: 301, modelId: 'panigale-v4s', year: '2022', nameITA: 'Cupolino Maggiorato', nameENG: 'Oversized Windscreen', position: 'Carena', price: 280, image: '/prodotti/v4-cupolino.jpg' },
  { id: 302, modelId: 'panigale-v4s', year: '2022', nameITA: 'Carene Laterali Complete', nameENG: 'Complete Side Fairings', position: 'Carena', price: 850, image: '/prodotti/v4-carene-laterali.jpg' },
  { id: 303, modelId: 'panigale-v4s', year: '2022', nameITA: 'Vasca Inferiore Race', nameENG: 'Closed Race Belly Pan', position: 'Carena', price: 520, image: '/prodotti/v4-vasca-race.jpg' },
  { id: 304, modelId: 'panigale-v4s', year: '2022', nameITA: 'Codino Monoposto Race', nameENG: 'Race Single Seat Tail', position: 'Posteriore', price: 340, image: '/prodotti/v4-codino.jpg' },
  { id: 305, modelId: 'panigale-v4s', year: '2022', nameITA: 'Alette Aerodinamiche', nameENG: 'Aerodynamic Winglets', position: 'Carena', price: 390, image: '/prodotti/v4-alette.jpg' },
  { id: 306, modelId: 'panigale-v4s', year: '2022', nameITA: 'Parafango Anteriore SBK', nameENG: 'SBK Front Fender', position: 'Anteriore', price: 215, image: '/prodotti/v4-parafango-ant.jpg' },
  { id: 307, modelId: 'panigale-v4s', year: '2022', nameITA: 'Parafango Posteriore SBK', nameENG: 'SBK Rear Fender', position: 'Posteriore', price: 195, image: '/prodotti/v4-parafango-post.jpg' },
  { id: 308, modelId: 'panigale-v4s', year: '2022', nameITA: 'Copritelaio Completo', nameENG: 'Complete Frame Cover', position: 'Telaio', price: 310, image: '/prodotti/v4-telaio.jpg' },
  { id: 309, modelId: 'panigale-v4s', year: '2022', nameITA: 'Copriforcellone Lungo', nameENG: 'Long Swingarm Cover', position: 'Telaio', price: 290, image: '/prodotti/v4-forcellone.jpg' },
  { id: 310, modelId: 'panigale-v4s', year: '2022', nameITA: 'Cover Scarico Akrapovic', nameENG: 'Akrapovic Exhaust Cover', position: 'Scarico', price: 150, image: '/prodotti/v4-scarico.jpg' },
  // YAMAHA R6
  { id: 401, modelId: 'r6', year: '2017', nameITA: 'Cupolino Race (Senza Faro)', nameENG: 'Race Front Fairing', position: 'Carena', price: 260, image: '/prodotti/r6-cupolino.jpg' },
  { id: 402, modelId: 'r6', year: '2017', nameITA: 'Carene Laterali Pista', nameENG: 'Track Side Fairings', position: 'Carena', price: 650, image: '/prodotti/r6-carene.jpg' },
  { id: 403, modelId: 'r6', year: '2017', nameITA: 'Vasca Recupero Liquidi', nameENG: 'Fluid Catch Belly Pan', position: 'Carena', price: 320, image: '/prodotti/r6-vasca.jpg' },
  { id: 404, modelId: 'r6', year: '2017', nameITA: 'Codino Race Monoposto', nameENG: 'Race Single Seat Tail', position: 'Posteriore', price: 280, image: '/prodotti/r6-codino.jpg' },
  { id: 405, modelId: 'r6', year: '2017', nameITA: 'Parafango Anteriore', nameENG: 'Front Fender', position: 'Anteriore', price: 175, image: '/prodotti/r6-parafango-ant.jpg' },
  { id: 406, modelId: 'r6', year: '2017', nameITA: 'Parafango Posteriore', nameENG: 'Rear Fender', position: 'Posteriore', price: 160, image: '/prodotti/r6-parafango-post.jpg' },
  { id: 407, modelId: 'r6', year: '2017', nameITA: 'Copritelaio Laterale', nameENG: 'Side Frame Cover', position: 'Telaio', price: 240, image: '/prodotti/r6-telaio.jpg' },
  { id: 408, modelId: 'r6', year: '2017', nameITA: 'Copriforcellone', nameENG: 'Swingarm Cover', position: 'Telaio', price: 230, image: '/prodotti/r6-forcellone.jpg' },
  { id: 409, modelId: 'r6', year: '2017', nameITA: 'Cover Serbatoio Superiore', nameENG: 'Upper Tank Cover', position: 'Carena', price: 190, image: '/prodotti/r6-serbatoio.jpg' },
  { id: 410, modelId: 'r6', year: '2017', nameITA: 'Prese aria Airbox', nameENG: 'Airbox Intakes', position: 'Anteriore', price: 140, image: '/prodotti/r6-airbox.jpg' },
  // YAMAHA MT09
  { id: 501, modelId: 'mt-09-sp', year: '2025', nameITA: 'Mascherina Faro Frontale', nameENG: 'Front Headlight Mask', position: 'Anteriore', price: 165, image: '/prodotti/mt09-faro.jpg' },
  { id: 502, modelId: 'mt-09-sp', year: '2025', nameITA: 'Convogliatori Aria Radiatore', nameENG: 'Radiator Air Scoops', position: 'Carena', price: 245, image: '/prodotti/mt09-convogliatori.jpg' },
  { id: 503, modelId: 'mt-09-sp', year: '2025', nameITA: 'Parafango Anteriore Sport', nameENG: 'Sport Front Fender', position: 'Anteriore', price: 185, image: '/prodotti/mt09-parafango-ant.jpg' },
  { id: 504, modelId: 'mt-09-sp', year: '2025', nameITA: 'Parafango Posteriore', nameENG: 'Rear Fender', position: 'Posteriore', price: 170, image: '/prodotti/mt09-parafango-post.jpg' },
  { id: 505, modelId: 'mt-09-sp', year: '2025', nameITA: 'Fianchetti Sottosella', nameENG: 'Underseat Side Panels', position: 'Carena', price: 195, image: '/prodotti/mt09-sottosella.jpg' },
  { id: 506, modelId: 'mt-09-sp', year: '2025', nameITA: 'Cover Serbatoio Centrale', nameENG: 'Central Tank Cover', position: 'Carena', price: 210, image: '/prodotti/mt09-serbatoio.jpg' },
  { id: 507, modelId: 'mt-09-sp', year: '2025', nameITA: 'Copritelaio Laterale', nameENG: 'Side Frame Cover', position: 'Telaio', price: 250, image: '/prodotti/mt09-telaio.jpg' },
  { id: 508, modelId: 'mt-09-sp', year: '2025', nameITA: 'Paracatena', nameENG: 'Chain Guard', position: 'Posteriore', price: 90, image: '/prodotti/mt09-paracatena.jpg' },
]

export default function ProductPage() {
  const params = useParams()
  const productId = parseInt(params.id as string)
  const product = PRODUCTS.find(p => p.id === productId)

  // --- STATO LINGUA ---
  const [lang, setLang] = useState<'ITA' | 'ENG'>('ITA')
  const [selectedFinish, setSelectedFinish] = useState('Lucido')
  const [selectedWeave, setSelectedWeave] = useState('Twill 2x2')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState<any[]>([])

  useEffect(() => {
    const savedLang = localStorage.getItem('site_lang') as 'ITA' | 'ENG'
    if (savedLang) setLang(savedLang)
    const savedCart = localStorage.getItem('site_cart')
    if (savedCart) setCartItems(JSON.parse(savedCart))
  }, [])

  const changeLanguage = (newLang: 'ITA' | 'ENG') => {
    setLang(newLang)
    localStorage.setItem('site_lang', newLang)
  }

  const t = DICTIONARY[lang]

  const handleAddToCart = () => {
    const newItem = {
      ...product,
      choosenFinish: selectedFinish,
      choosenWeave: selectedFinish === 'Forgiato' ? 'Nessuna' : selectedWeave,
      cartId: Math.random() 
    }
    const newCart = [...cartItems, newItem]
    setCartItems(newCart)
    localStorage.setItem('site_cart', JSON.stringify(newCart))
    setIsCartOpen(true)
  }

  const removeFromCart = (cartIdToRemove: number) => {
    const newCart = cartItems.filter(item => item.cartId !== cartIdToRemove)
    setCartItems(newCart)
    localStorage.setItem('site_cart', JSON.stringify(newCart))
  }

  const cartTotal = cartItems.reduce((total, item) => total + item.price, 0)

  if (!product) return <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center"><h1 className="text-4xl mb-4">{t.notFound}</h1><Link href="/" className="border border-white/30 px-6 py-3 hover:bg-white transition-all hover:text-black">{t.back}</Link></div>

  return (
    <main className="min-h-screen bg-neutral-950 text-white font-sans flex flex-col overflow-x-hidden relative">
      
      {/* NAVBAR BILINGUE */}
      <nav className="p-5 border-b border-white/10 sticky top-0 bg-neutral-950/80 backdrop-blur-md z-40">
        <div className="max-w-7xl mx-auto grid grid-cols-3 items-center">
          <div className="flex gap-6 items-center">
  {/* I TUOI SOCIAL */}
  <div className="flex gap-3 md:gap-4 items-center border-r border-white/10 pr-4 md:pr-6">
              
              {/* DA INTEGRARE - METTI IL TUO LINK INSTAGRAM QUI */}
              <a href="https://www.instagram.com/masterpiece_official/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-all hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153 1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
              </a>

              {/* TIKTOK - DA INTEGRARE - METTI IL TUO LINK TIKTOK QUI */}
              <a href="https://www.tiktok.com/@master.piece_official" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-all hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 448 512">
                  <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,448,109.45Z" />
                </svg>
              </a>
            </div>

  {/* IL TASTO HOME */}
  <Link href="/" className="text-gray-400 hover:text-white text-sm uppercase tracking-widest transition-colors">
    &larr; Home
  </Link>
</div>
          <div className="text-center">
            <Link href="/" className="flex flex-col items-center group">
              <img src="/logo-brand.png" alt="Logo" className="h-10 w-auto mb-1 opacity-90 group-hover:opacity-100 transition-opacity" />
              <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase text-gray-400 group-hover:text-white transition-colors">
                MasterPiece
              </span>
            </Link>
          </div>
          <div className="flex justify-end gap-5 items-center">
            <div className="flex items-center gap-3 text-xs font-bold tracking-widest text-gray-400 hidden sm:flex">
              <button onClick={() => changeLanguage('ITA')} className={`flex items-center gap-1.5 hover:text-white transition-colors ${lang === 'ITA' ? 'text-white' : ''}`}>
                <img src="https://flagcdn.com/w20/it.png" alt="ITA" className="w-4 h-3 object-cover rounded-sm opacity-90" /> ITA
              </button>
              <span className="opacity-50">/</span>
              <button onClick={() => changeLanguage('ENG')} className={`flex items-center gap-1.5 hover:text-white transition-colors ${lang === 'ENG' ? 'text-white' : ''}`}>
                <img src="https://flagcdn.com/w20/gb.png" alt="ENG" className="w-4 h-3 object-cover rounded-sm opacity-90" /> ENG
              </button>
            </div>
            <button onClick={() => setIsCartOpen(true)} className="text-sm uppercase tracking-widest hover:text-white transition-colors text-gray-400">
              {t.cart} ({cartItems.length})
            </button>
          </div>
        </div>
      </nav>

      <div className="flex-grow max-w-7xl mx-auto w-full p-6 lg:p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-square bg-neutral-900 rounded-2xl overflow-hidden border border-white/10 relative">
          <img src={product.image} alt={product.nameITA} className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-4 py-2 rounded text-xs uppercase tracking-wider border border-white/10 text-gray-300">
            {/* ETICHETTA TRADOTTA SULLA FOTO */}
            {/* @ts-ignore */}
            {t.finishes[selectedFinish]} {selectedFinish !== 'Forgiato' && `- ${t.weaves[selectedWeave]}`}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <Link href="/" className="text-sm text-gray-500 uppercase tracking-widest mb-4 hover:text-white transition-colors">&larr; {t.back}</Link>
          
          {/* NOME TRADOTTO IN H1 */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{lang === 'ITA' ? product.nameITA : product.nameENG}</h1>
          <p className="text-3xl font-light mb-8 text-white">€{product.price.toFixed(2)}</p>

          <div className="border-t border-b border-white/10 py-8 mb-8 space-y-8">
            <div>
              <span className="text-gray-400 block mb-3 text-sm uppercase tracking-widest">{t.chooseFinish}</span>
              <div className="flex flex-wrap gap-3">
                {/* BOTTONI FINITURA TRADOTTI */}
                {['Lucido', 'Opaco', 'Forgiato'].map(f => (
                  <button key={f} onClick={() => { setSelectedFinish(f); if (f === 'Forgiato') setSelectedWeave('Nessuna'); else if (selectedWeave === 'Nessuna') setSelectedWeave('Twill 2x2'); }} className={`px-6 py-3 border rounded transition-all tracking-wider uppercase text-sm ${selectedFinish === f ? 'border-white bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'border-white/20 text-gray-400 hover:border-white/50 hover:text-white'}`}>
                    {/* @ts-ignore */}
                    {t.finishes[f]}
                  </button>
                ))}
              </div>
            </div>
            {selectedFinish !== 'Forgiato' && (
              <div className="animate-fade-in">
                <span className="text-gray-400 block mb-3 text-sm uppercase tracking-widest">{t.chooseWeave}</span>
                <div className="flex flex-wrap gap-3">
                  {/* BOTTONI TRAMA TRADOTTI */}
                  {['Twill 2x2', 'Plain 1x1'].map(w => (
                    <button key={w} onClick={() => setSelectedWeave(w)} className={`px-6 py-3 border rounded transition-all tracking-wider uppercase text-sm ${selectedWeave === w ? 'border-white bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'border-white/20 text-gray-400 hover:border-white/50 hover:text-white'}`}>
                      {/* @ts-ignore */}
                      {t.weaves[w]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button onClick={handleAddToCart} className="w-full bg-white text-black font-bold uppercase tracking-widest py-5 rounded hover:bg-gray-200 transition-colors shadow-lg shadow-white/10">
            {t.addCart}
          </button>
        </div>
      </div>

      {/* CASSETTO CARRELLO */}
      {isCartOpen && <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 transition-opacity" onClick={() => setIsCartOpen(false)} />}
      <div className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-neutral-900 border-l border-white/10 z-50 transform transition-transform duration-500 ease-in-out flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black"><h2 className="text-xl font-bold uppercase tracking-widest">{t.yourCart}</h2><button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-white p-2"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button></div>
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? <div className="text-center text-gray-500 mt-20">{t.emptyCart}</div> : (
            cartItems.map((item) => (
              <div key={item.cartId} className="flex gap-4 bg-white/5 p-4 rounded-xl border border-white/10 relative group">
                <div className="w-20 h-20 bg-black rounded-lg overflow-hidden flex-shrink-0"><img src={item.image} alt="item" className="w-full h-full object-cover opacity-80" /></div>
                <div className="flex-grow">
                  <h3 className="font-bold text-sm mb-1">{lang === 'ITA' ? item.nameITA || item.name : item.nameENG || item.name}</h3>
                  <p className="text-xs text-gray-400 mb-2">
                    {t.finishes[item.choosenFinish as keyof typeof t.finishes]} {item.choosenFinish !== 'Forgiato' && `- ${t.weaves[item.choosenWeave as keyof typeof t.weaves]}`}
                  </p>
                  <p className="font-light">€{item.price.toFixed(2)}</p>
                </div>
                <button onClick={() => removeFromCart(item.cartId)} className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
              </div>
            ))
          )}
        </div>
        <div className="p-6 border-t border-white/10 bg-black">
          <div className="flex justify-between items-center mb-6"><span className="text-gray-400 uppercase tracking-widest text-sm">{t.total}</span><span className="text-3xl font-bold">€{cartTotal.toFixed(2)}</span></div>
          {cartItems.length > 0 ? (
  <Link href="/checkout" className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded hover:bg-gray-200 transition-colors text-center block">
    {t.checkout}
  </Link>
) : (
  <button disabled className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded transition-colors opacity-50 cursor-not-allowed">
    {t.checkout}
  </button>
)}
        </div>
      </div>
    </main>
  )
}