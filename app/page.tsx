'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

// =========================================================
// 1. DA INTEGRARE - IL DIZIONARIO DELLE TRADUZIONI (ITA / ENG)
//    Modifica qui i segnaposto [INSERISCI...] con le tue descrizioni reali.
// =========================================================
const DICTIONARY = {
  ITA: {
    shop: 'Entra nello Shop',
    cart: 'Carrello',
    home: 'Home',
    hero1: 'Forgiati per',
    hero2: 'Dominare',
    // DA INTEGRARE: Descrizione aziendale emozionale
    heroDesc: "Non ci limitiamo a stampare componenti. Ogni nostro pezzo in carbonio è laminato a mano, curato in autoclave e rifinito con precisione maniacale.",
    
    f1_title: 'Pura Fibra 100%',
    // DA INTEGRARE: Descrizione pilastro 1
    f1_desc: 'Nessun compromesso in vetroresina. Usiamo solo tessuti pre-preg in vera fibra di carbonio di grado aerospaziale.',
    
    f2_title: 'Cura in Autoclave',
    // DA INTEGRARE: Descrizione pilastro 2
    f2_desc: "Sottoposti ad alte temperature e pressioni estreme per garantire una resistenza strutturale superiore e zero bolle d'aria.",
    
    f3_title: 'Finitura Perfetta',
    // DA INTEGRARE: Descrizione pilastro 3
    f3_desc: 'Verniciatura anti-UV applicata a mano per proteggere la trama e garantire un riflesso profondo e duraturo.',
    
    workTitle: 'Lavorazioni Speciali',
    // DA INTEGRARE: Descrizione sezione lavorazioni
    workDesc: 'Realizziamo componenti su misura per i brand più iconici del motorsport.',
    
    w1_title: 'Carbonio Forgiato',
    // DA INTEGRARE: Descrizione lavorazione 1
    w1_desc: 'Il massimo della tecnologia strutturale estetica. Una lavorazione complessa dove le scaglie di carbonio vengono pressate ad altissima pressione per creare un pattern marmoreo unico al mondo.',
    
    w2_title: 'Reparto Corse',
    // DA INTEGRARE: Descrizione lavorazione 2
    w2_desc: 'Collaboriamo con team e privati per lo sviluppo di carene pista ultraleggere. Dalla scansione 3D direttamente ai cordoli dei circuiti.',
    
    brandsTitle: 'Eccellenza su Misura per',
    yourCart: 'Il tuo Carrello',
    emptyCart: 'Il tuo carrello è vuoto.',
    total: 'Totale',
    checkout: 'Procedi al Checkout',
    rights: 'Tutti i diritti riservati.',
    privacy: 'Privacy Policy',
    terms: 'Termini e Condizioni',
    shipping: 'Spedizioni',
    finishes: { 'Lucido': 'Lucido', 'Opaco': 'Opaco', 'Forgiato': 'Forgiato' },
    weaves: { 'Twill 2x2': 'Twill 2x2', 'Plain 1x1': 'Plain 1x1', 'Nessuna': 'Nessuna' }
  },
  ENG: {
    shop: 'Enter the Shop',
    cart: 'Cart',
    home: 'Home',
    hero1: 'Forged to',
    hero2: 'Dominate',
    // DA INTEGRARE: English Hero description
    heroDesc: "We don't just mold parts. Every carbon piece is hand-laminated, autoclave-cured, and finished with obsessive precision.",
    
    f1_title: '100% Pure Fiber',
    // DA INTEGRARE: English Pillar 1 description
    f1_desc: 'No fiberglass compromises. We only use true aerospace-grade pre-preg carbon fiber fabrics.',
    
    f2_title: 'Autoclave Cured',
    // DA INTEGRARE: English Pillar 2 description
    f2_desc: "Subjected to extreme heat and pressure to ensure structural strength and zero air bubbles.",
    
    f3_title: 'Perfect Finish',
    // DA INTEGRARE: English Pillar 3 description
    f3_desc: 'Hand-applied anti-UV clear coat to protect the weave and guarantee a deep, long-lasting reflection.',
    
    workTitle: 'Special Projects',
    // DA INTEGRARE: English Work section description
    workDesc: 'We craft custom components for the most iconic motorsport brands.',
    
    w1_title: 'Forged Carbon',
    // DA INTEGRARE: English Work 1 description
    w1_desc: 'The pinnacle of structural aesthetics. A complex process where carbon flakes are subjected to extreme pressure to create a unique marbled pattern.',
    
    w2_title: 'Racing Department',
    // DA INTEGRARE: English Work 2 description
    w2_desc: 'We collaborate with teams and privateers to develop ultra-lightweight track fairings. From 3D scanning straight to the race track.',
    
    brandsTitle: 'Bespoke Excellence for',
    yourCart: 'Your Cart',
    emptyCart: 'Your cart is empty.',
    total: 'Total',
    checkout: 'Proceed to Checkout',
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms and Conditions',
    shipping: 'Shipping',
    finishes: { 'Lucido': 'Glossy', 'Opaco': 'Matte', 'Forgiato': 'Forged' },
    weaves: { 'Twill 2x2': 'Twill 2x2', 'Plain 1x1': 'Plain 1x1', 'Nessuna': 'None' }
  }
}

export default function Home() {
  const [lang, setLang] = useState<'ITA' | 'ENG'>('ITA')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState<any[]>([])

  // Sincronizzazione carrello e lingua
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

  return (
    <main className="min-h-screen text-white font-sans bg-neutral-950 flex flex-col overflow-x-hidden relative">
      
      {/* =========================================================
          NAVBAR GLASSMORPHISM (Instagram, TikTok, Logo, Lingue, Carrello)
          ========================================================= */}
      <nav className="p-4 md:p-5 border-b border-white/10 sticky top-0 bg-black/60 backdrop-blur-2xl z-50">
        <div className="max-w-7xl mx-auto grid grid-cols-3 items-center">
          
          {/* COLONNA SX: SOCIAL + HOME */}
          <div className="flex gap-4 md:gap-6 items-center">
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
            <Link href="/" className="text-gray-400 hover:text-white text-[10px] md:text-xs uppercase tracking-[0.2em] transition-colors hidden sm:block">
              {t.home}
            </Link>
          </div>

          {/* COLONNA CENTRALE: LOGO + NOME SOTTO */}
          <div className="text-center">
            <Link href="/" className="flex flex-col items-center group">
              {/* DA INTEGRARE: ASSICURATI DI AVERE 'logo-brand.png' IN CARTELLA PUBLIC */}
              <img src="/logo-brand.png" alt="Logo" className="h-8 md:h-10 w-auto mb-1 transition-transform group-hover:scale-110" />
              <span className="text-[9px] md:text-[11px] font-bold tracking-[0.4em] uppercase text-white/80 group-hover:text-white">
                MasterPiece
              </span>
            </Link>
          </div>

          {/* COLONNA DESTRA: LINGUA + CARRELLO */}
          <div className="flex justify-end gap-3 md:gap-5 items-center">
            <div className="flex items-center gap-2 md:gap-3 text-[10px] font-bold tracking-widest text-gray-400">
              <button onClick={() => changeLanguage('ITA')} className={`flex items-center gap-1 hover:text-white ${lang === 'ITA' ? 'text-white font-bold' : ''}`}>
                <img src="https://flagcdn.com/w20/it.png" className="w-4 h-2.5 object-cover" alt="IT" /> ITA
              </button>
              <span className="opacity-20">/</span>
              <button onClick={() => changeLanguage('ENG')} className={`flex items-center gap-1 hover:text-white ${lang === 'ENG' ? 'text-white font-bold' : ''}`}>
                <img src="https://flagcdn.com/w20/gb.png" className="w-4 h-2.5 object-cover" alt="EN" /> ENG
              </button>
            </div>
            {/* TASTO CARRELLO (Apre il cassetto senza cambiare pagina) */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-white/10 hover:bg-white text-white hover:text-black px-3 py-2 md:px-5 md:py-2.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300"
            >
              {t.cart} ({cartItems.length})
            </button>
          </div>
        </div>
      </nav>

      {/* =========================================================
          CONTENUTO HOME
          ========================================================= */}
      <div className="flex-grow">
        
        {/* SEZIONE 1: HERO (Sfondo personalizzato) */}
        <section className="relative h-[90vh] w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* DA INTEGRARE: METTI LA TUA FOTO 'hero-bg.jpg' IN CARTELLA PUBLIC */}
            <img src="/hero-bg.jpg" alt="Hero Background" className="w-full h-full object-cover opacity-50 scale-105" />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-neutral-950" />
          </div>
          <div className="relative z-10 max-w-5xl animate-fade-in">
            <h2 className="text-6xl md:text-9xl font-bold uppercase tracking-tighter mb-6 leading-none">
              {t.hero1} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">{t.hero2}</span>
            </h2>
            <p className="text-lg md:text-2xl text-gray-400 font-light max-w-2xl mx-auto mb-12 italic leading-relaxed">
              "{t.heroDesc}"
            </p>
            <Link href="/shop" className="px-12 py-5 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-all rounded-sm shadow-xl">
              {t.shop}
            </Link>
          </div>
        </section>

        {/* SEZIONE 2: BRANDS */}
        <section className="py-12 bg-black/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-[10px] uppercase tracking-[0.5em] text-gray-500 mb-8">{t.brandsTitle}</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-1000">
              {/* DA INTEGRARE: ASSICURATI DI AVERE I LOGHI IN CARTELLA PUBLIC/PRODOTTI */}
              <img src="/prodotti/logo-ducati.png" className="h-8 md:h-12 w-auto object-contain" alt="Ducati" />
              <img src="/prodotti/logo-ktm.png" className="h-8 md:h-12 w-auto object-contain" alt="KTM" />
              <img src="/prodotti/logo-yamaha.png" className="h-8 md:h-12 w-auto object-contain" alt="Yamaha" />
              <img src="/prodotti/logo-honda.png" className="h-8 md:h-12 w-auto object-contain" alt="Honda" />
            </div>
          </div>
        </section>

        {/* SEZIONE 3: I 3 PILASTRI */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group p-10 border border-white/5 rounded-3xl bg-white/[0.02] hover:bg-white/[0.05] transition-all">
                <span className="text-5xl font-bold text-white/10 block mb-6 group-hover:text-white/30 transition-colors">0{i}</span>
                {/* @ts-ignore */}
                <h3 className="text-2xl font-bold mb-4 uppercase tracking-wider">{t[`f${i}_title`]}</h3>
                {/* @ts-ignore */}
                <p className="text-gray-400 font-light leading-relaxed group-hover:text-gray-200">{t[`f${i}_desc`]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SEZIONE 4: LAVORAZIONI SPECIALI (LAYOUT A Z - Video originali) */}
        <section className="py-32 px-6 bg-black relative">
          <div className="max-w-7xl mx-auto">
            <div className="mb-24">
              <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">{t.workTitle}</h2>
              <div className="w-24 h-1 bg-white" />
              <p className="text-xl text-gray-500 mt-6 font-light">{t.workDesc}</p>
            </div>

            {/* LAVORO 1: Carbonio Forgiato */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
              <div className="order-2 lg:order-1 animate-fade-in-up">
                <h3 className="text-4xl font-bold uppercase tracking-widest mb-6">{t.w1_title}</h3>
                <p className="text-gray-400 text-xl font-light leading-relaxed mb-8">{t.w1_desc}</p>
                <div className="flex gap-4">
                  <span className="px-4 py-2 bg-white/5 rounded-full text-[10px] uppercase tracking-widest border border-white/10 text-gray-300 font-bold tracking-widest">Composite Innovation</span>
                </div>
              </div>
              <div className="order-1 lg:order-2 aspect-video bg-neutral-900 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl relative group">
                {/* DA INTEGRARE - CARICA IL VIDEO 'forgiato.mp4' NELLA CARTELLA public/video/ */}
                {/* Nota: object-contain mantiene le proporzioni originali e non avvicina */}
                <video autoPlay loop muted playsInline className="w-full h-full object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-1000">
                  <source src="/video/forgiato.mp4" type="video/mp4" />
                </video>
              </div>
            </div>

            {/* LAVORO 2: Reparto Corse */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="aspect-video bg-neutral-900 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl relative group">
                {/* DA INTEGRARE - CARICA IL VIDEO 'racing.mp4' NELLA CARTELLA public/video/ */}
                {/* Nota: object-contain mantiene le proporzioni originali e non avvicina */}
                <video autoPlay loop muted playsInline className="w-full h-full object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-1000">
                  <source src="/video/racing.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="animate-fade-in-up">
                <h3 className="text-4xl font-bold uppercase tracking-widest mb-6">{t.w2_title}</h3>
                <p className="text-gray-400 text-xl font-light leading-relaxed mb-8">{t.w2_desc}</p>
                <div className="flex gap-4">
                  <span className="px-4 py-2 bg-white/5 rounded-full text-[10px] uppercase tracking-widest border border-white/10 text-gray-300 font-bold tracking-widest">Motorsport Partnership</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          CASSETTO CARRELLO (DRAWER) - Incluso nella Home
          ========================================================= */}
      {isCartOpen && <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] animate-fade-in" onClick={() => setIsCartOpen(false)} />}
      
      <div className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-neutral-900 border-l border-white/10 z-[70] transform transition-transform duration-500 ease-in-out flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black">
          <h2 className="text-xl font-bold uppercase tracking-widest">{t.yourCart}</h2>
          <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-white p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-500 mt-20 flex flex-col items-center gap-4">
              <svg className="w-12 h-12 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              {t.emptyCart}
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.cartId} className="flex gap-4 bg-white/5 p-4 rounded-xl border border-white/10 relative group">
                <div className="w-20 h-20 bg-black rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                  <img src={item.image} alt="item" className="w-full h-full object-cover opacity-80" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-sm mb-1">{lang === 'ITA' ? item.nameITA : item.nameENG}</h3>
                  <p className="text-xs text-gray-400 mb-2">
                    {t.finishes[item.choosenFinish as keyof typeof t.finishes]} 
                    {item.choosenFinish !== 'Forgiato' && ` - ${t.weaves[item.choosenWeave as keyof typeof t.weaves]}`}
                  </p>
                  <p className="font-light">€{item.price.toFixed(2)}</p>
                </div>
                <button onClick={() => removeFromCart(item.cartId)} className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-white/10 bg-black">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-400 uppercase tracking-widest text-sm">{t.total}</span>
            <span className="text-3xl font-bold">€{cartTotal.toFixed(2)}</span>
          </div>
          {cartItems.length > 0 ? (
            <Link href="/checkout" className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded hover:bg-gray-200 transition-all text-center block shadow-lg">
              {t.checkout}
            </Link>
          ) : (
            <button disabled className="w-full bg-white/10 text-gray-600 font-bold uppercase tracking-widest py-4 rounded cursor-not-allowed">
              {t.checkout}
            </button>
          )}
        </div>
      </div>

      {/* =========================================================
          FOOTER (Dati Aziendali + Link Legali)
          ========================================================= */}
      <footer className="border-t border-white/10 py-16 px-6 bg-neutral-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <img src="/logo-brand.png" className="h-10 w-auto mb-4" alt="Logo Footer" />
            <p className="text-gray-500 text-xs max-w-xs leading-relaxed uppercase tracking-wider">
              {/* DA INTEGRARE - DATI AZIENDALI REALIA */}
              MasterPiece s.r.l. <br/>
              Via Indipendenza, 40, 06081 Petrignano PG <br/> 
              P.IVA 12345678901
            </p>
          </div>

          <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] font-bold">
            <Link href="/privacy" className="hover:text-white transition-colors text-gray-400">{t.privacy}</Link>
            <Link href="/termini" className="hover:text-white transition-colors text-gray-400">{t.terms}</Link>
            <Link href="/spedizioni" className="hover:text-white transition-colors text-gray-400">{t.shipping}</Link>
          </div>

          <p className="text-gray-600 text-[10px] uppercase tracking-widest">
            &copy; {new Date().getFullYear()} {t.rights}
          </p>

        </div>
      </footer>
    </main>
  )
}