'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

// --- DIZIONARIO ---
const DICTIONARY = {
  ITA: {
    shop: 'Shop',
    cart: 'Carrello',
    findParts: 'Configura il tuo veicolo',
    selectVehicle: 'Seleziona la tua moto per accedere al catalogo componenti.',
    selectModel: 'Seleziona il Modello',
    selectYear: "Seleziona l'Anno",
    year: 'Anno',
    changeBike: 'Cambia Moto',
    fairingType: 'Tipologia Carena',
    results: 'risultati',
    configurable: 'Configurabile',
    discover: 'Scopri',
    noParts: 'Nessun componente trovato.',
    rights: 'Tutti i diritti riservati.',
    yourCart: 'Il tuo Carrello',
    emptyCart: 'Il tuo carrello è vuoto.',
    total: 'Totale',
    checkout: 'Procedi al Checkout',
    pos: { 'Anteriore': 'Anteriore', 'Posteriore': 'Posteriore', 'Carena': 'Carena', 'Telaio': 'Telaio', 'Scarico': 'Scarico' },
    finishes: { 'Lucido': 'Lucido', 'Opaco': 'Opaco', 'Forgiato': 'Forgiato' },
    weaves: { 'Twill 2x2': 'Twill 2x2', 'Plain 1x1': 'Plain 1x1', 'Nessuna': 'Nessuna' }
  },
  ENG: {
    shop: 'Shop',
    cart: 'Cart',
    findParts: 'Configure your vehicle',
    selectVehicle: 'Select your bike to access the parts catalog.',
    selectModel: 'Select Model',
    selectYear: "Select Year",
    year: 'Year',
    changeBike: 'Change Bike',
    fairingType: 'Fairing Type',
    results: 'results',
    configurable: 'Configurable',
    discover: 'Discover',
    noParts: 'No components found.',
    rights: 'All rights reserved.',
    yourCart: 'Your Cart',
    emptyCart: 'Your cart is empty.',
    total: 'Total',
    checkout: 'Proceed to Checkout',
    pos: { 'Anteriore': 'Front', 'Posteriore': 'Rear', 'Carena': 'Fairing', 'Telaio': 'Frame', 'Scarico': 'Exhaust' },
    finishes: { 'Lucido': 'Glossy', 'Opaco': 'Matte', 'Forgiato': 'Forged' },
    weaves: { 'Twill 2x2': 'Twill 2x2', 'Plain 1x1': 'Plain 1x1', 'Nessuna': 'None' }
  }
}

const BRANDS = [
  { id: 'KTM', name: 'KTM', color: '#FF6600', logo: '/prodotti/logo-ktm.png' },
  { id: 'Ducati', name: 'Ducati', color: '#DA291C', logo: '/prodotti/logo-ducati.png' },
  { id: 'Yamaha', name: 'Yamaha', color: '#09347A', logo: '/prodotti/logo-yamaha.png' },
  { id: 'Honda', name: 'Honda', color: '#CC0000', logo: '/prodotti/logo-honda.png' },
]

const MODELS = [
  { id: '890-duke-r', brandId: 'KTM', name: '890 Duke R', thumb: '/prodotti/ktm-890r.png' },
  { id: 'sf-v4s', brandId: 'Ducati', name: 'Streetfighter V4S', thumb: '/prodotti/street-v4s.png' },
  { id: 'panigale-v4s', brandId: 'Ducati', name: 'Panigale V4S', thumb: '/prodotti/panigale-v4s.png' },
  { id: 'r6', brandId: 'Yamaha', name: 'R6', thumb: '/prodotti/moto-r6.jpg' },
  { id: 'mt-09-sp', brandId: 'Yamaha', name: 'MT-09 SP', thumb: '/prodotti/moto-mt09.jpg' },
]

const YEARS = ['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017']

// INCOLLA QUI I TUOI 45 PRODOTTI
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
  

export default function ShopPage() {
  const [lang, setLang] = useState<'ITA' | 'ENG'>('ITA')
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

  const removeFromCart = (cartIdToRemove: number) => {
    const newCart = cartItems.filter(item => item.cartId !== cartIdToRemove)
    setCartItems(newCart)
    localStorage.setItem('site_cart', JSON.stringify(newCart))
  }

  const t = DICTIONARY[lang]
  const cartTotal = cartItems.reduce((total, item) => total + item.price, 0)

  const [selectedBrand, setSelectedBrand] = useState<typeof BRANDS[0] | null>(null)
  const [selectedModel, setSelectedModel] = useState<typeof MODELS[0] | null>(null)
  const [selectedYear, setSelectedYear] = useState<string | null>(null)
  const [activePositions, setActivePositions] = useState<string[]>([])

  const togglePosition = (position: string) => setActivePositions(prev => prev.includes(position) ? prev.filter(p => p !== position) : [...prev, position])
  const isSelectionComplete = selectedBrand && selectedModel && selectedYear

  const filteredProducts = PRODUCTS.filter(p => {
    if (p.modelId !== selectedModel?.id || p.year !== selectedYear) return false
    if (activePositions.length > 0 && !activePositions.includes(p.position)) return false
    return true
  })

  const resetGarage = () => { setSelectedBrand(null); setSelectedModel(null); setSelectedYear(null); setActivePositions([]); }
  const backgroundStyle = selectedBrand && isSelectionComplete ? { backgroundImage: `radial-gradient(circle at top, ${selectedBrand.color}33 0%, #0a0a0a 40%)` } : { backgroundColor: '#0a0a0a' }

  return (
    <main className="min-h-screen text-white font-sans transition-all duration-1000 bg-neutral-950 flex flex-col overflow-x-hidden relative" style={backgroundStyle}>
      <nav className="p-5 border-b border-white/10 sticky top-0 bg-black/80 backdrop-blur-xl z-40">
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
              <button onClick={() => changeLanguage('ITA')} className={`flex items-center gap-1.5 hover:text-white transition-colors ${lang === 'ITA' ? 'text-white' : ''}`}><img src="https://flagcdn.com/w20/it.png" alt="ITA" className="w-4 h-3 object-cover rounded-sm opacity-90" /> ITA</button>
              <span className="opacity-50">/</span>
              <button onClick={() => changeLanguage('ENG')} className={`flex items-center gap-1.5 hover:text-white transition-colors ${lang === 'ENG' ? 'text-white' : ''}`}><img src="https://flagcdn.com/w20/gb.png" alt="ENG" className="w-4 h-3 object-cover rounded-sm opacity-90" /> ENG</button>
            </div>
            <button onClick={() => setIsCartOpen(true)} className="text-sm uppercase tracking-widest hover:text-white text-gray-400 transition-colors">{t.cart} ({cartItems.length})</button>
          </div>
        </div>
      </nav>

      <div className="flex-grow pt-12 pb-24">
        {!isSelectionComplete ? (
          <section className="max-w-4xl mx-auto px-6 flex flex-col gap-12 relative z-10 animate-fade-in">
            <div className="text-center mb-8"><h2 className="text-4xl font-light uppercase tracking-widest mb-2">{t.findParts}</h2><p className="text-gray-400">{t.selectVehicle}</p></div>
            <div className="flex flex-col items-center"><div className="flex flex-wrap justify-center gap-6">{BRANDS.map(brand => (<button key={brand.id} onClick={() => { setSelectedBrand(brand); setSelectedModel(null); setSelectedYear(null); }} className={`w-32 h-32 rounded-2xl border flex flex-col items-center justify-center p-4 transition-all duration-300 ${selectedBrand?.id === brand.id ? 'bg-white/10 border-white scale-105 shadow-[0_0_20px_rgba(255,255,255,0.1)]' : 'bg-black border-white/10 hover:border-white/50 hover:bg-white/5'}`}><img src={brand.logo} alt={brand.name} className="h-12 object-contain mb-3 opacity-90" /><span className="text-xs font-bold uppercase tracking-wider">{brand.name}</span></button>))}</div></div>
            {selectedBrand && (<div className="flex flex-col items-center animate-fade-in border-t border-white/10 pt-12"><h3 className="text-sm uppercase tracking-widest text-gray-500 mb-6">{t.selectModel}</h3><div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">{MODELS.filter(m => m.brandId === selectedBrand.id).map(model => (<button key={model.id} onClick={() => { setSelectedModel(model); setSelectedYear(null); }} className={`rounded-2xl border overflow-hidden transition-all duration-300 ${selectedModel?.id === model.id ? 'border-white scale-105 shadow-[0_0_20px_rgba(255,255,255,0.1)]' : 'border-white/10 hover:border-white/50'}`}><div className="h-32 w-full bg-neutral-900 relative"><img src={model.thumb} alt={model.name} className="w-full h-full object-cover opacity-60" /><div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" /></div><div className="p-4 bg-black text-center"><span className="font-bold uppercase tracking-wider">{model.name}</span></div></button>))}</div></div>)}
            {selectedModel && (<div className="flex flex-col items-center animate-fade-in border-t border-white/10 pt-12"><h3 className="text-sm uppercase tracking-widest text-gray-500 mb-6">{t.selectYear}</h3><div className="flex flex-wrap justify-center gap-4 max-w-2xl">{YEARS.map(year => (<button key={year} onClick={() => setSelectedYear(year)} className="px-6 py-2 rounded-full border border-white/10 bg-black hover:border-white transition-all font-light">{year}</button>))}</div></div>)}
          </section>
        ) : (
          <div className="animate-fade-in">
            <header className="relative w-full h-80 flex items-end justify-center pb-12 overflow-hidden border-b border-white/10">
               <div className="absolute inset-0 z-0"><img src={selectedModel.thumb} alt="Sfondo" className="w-full h-full object-cover opacity-20" /><div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent" /></div>
               <div className="relative z-10 flex flex-col items-center text-center"><img src={selectedBrand.logo} alt="Logo" className="h-16 mb-4 drop-shadow-2xl" /><h2 className="text-5xl font-bold uppercase tracking-widest mb-2" style={{ textShadow: `0 0 20px ${selectedBrand.color}80` }}>{selectedModel.name}</h2><p className="text-xl font-light text-gray-300 mb-6">{t.year} {selectedYear}</p><button onClick={resetGarage} className="text-xs uppercase tracking-widest border border-white/30 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all">{t.changeBike}</button></div>
            </header>
            <section className="p-6 md:p-12 max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
              <aside className="w-full md:w-64 flex-shrink-0">
                <div className="sticky top-32"><h4 className="text-lg font-bold mb-6 uppercase tracking-widest border-b border-white/10 pb-4">{t.fairingType}</h4>
                  <div>{Object.keys(t.pos).map(p => (<label key={p} className="flex items-center gap-3 mb-3 cursor-pointer group"><input type="checkbox" checked={activePositions.includes(p)} onChange={() => togglePosition(p)} className="w-4 h-4 accent-white bg-black border-white/20 rounded cursor-pointer" /><span className={`transition-colors ${activePositions.includes(p) ? 'text-white font-bold' : 'text-gray-400 group-hover:text-gray-200'}`}>{t.pos[p as keyof typeof t.pos]}</span></label>))}</div>
                </div>
              </aside>
              <div className="flex-grow">
                <div className="mb-6 flex justify-between items-center text-gray-400 text-sm uppercase tracking-widest"><span>{filteredProducts.length} {t.results}</span></div>
                {filteredProducts.length > 0 ? (<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">{filteredProducts.map((product) => (<div key={product.id} className="group cursor-pointer"><div className="aspect-square bg-neutral-900 rounded-xl overflow-hidden mb-4 relative border border-white/5 group-hover:border-white/20 transition-all"><img src={product.image} alt={product.nameITA} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" /><div className="absolute top-4 right-4 flex flex-col gap-2 items-end"><div className="bg-black/80 backdrop-blur-md px-3 py-1 rounded text-xs uppercase tracking-wider border border-white/10 text-gray-300">{t.configurable}</div></div></div><h3 className="text-lg font-medium mb-1 group-hover:text-white text-gray-200 transition-colors">{lang === 'ITA' ? product.nameITA : product.nameENG}</h3><div className="flex justify-between items-center mt-3"><p className="text-xl font-light">€{product.price.toFixed(2)}</p><Link href={`/prodotto/${product.id}`} className="text-sm uppercase tracking-widest border-b border-transparent group-hover:border-white pb-1 transition-all">{t.discover}</Link></div></div>))}</div>) : (<div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-white/5"><p className="text-xl text-gray-300 mb-2">{t.noParts}</p></div>)}
              </div>
            </section>
          </div>
        )}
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
                <div className="flex-grow"><h3 className="font-bold text-sm mb-1">{lang === 'ITA' ? item.nameITA || item.name : item.nameENG || item.name}</h3><p className="text-xs text-gray-400 mb-2">{t.finishes[item.choosenFinish as keyof typeof t.finishes]} {item.choosenFinish !== 'Forgiato' && `- ${t.weaves[item.choosenWeave as keyof typeof t.weaves]}`}</p><p className="font-light">€{item.price.toFixed(2)}</p></div>
                <button onClick={() => removeFromCart(item.cartId)} className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
              </div>
            ))
          )}
        </div>
        <div className="p-6 border-t border-white/10 bg-black">
          <div className="flex justify-between items-center mb-6"><span className="text-gray-400 uppercase tracking-widest text-sm">{t.total}</span><span className="text-3xl font-bold">€{cartTotal.toFixed(2)}</span></div>
          {cartItems.length > 0 ? ( <Link href="/checkout" className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded hover:bg-gray-200 transition-colors text-center block">{t.checkout}</Link> ) : ( <button disabled className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded transition-colors opacity-50 cursor-not-allowed">{t.checkout}</button> )}
        </div>
      </div>
    </main>
  )
}