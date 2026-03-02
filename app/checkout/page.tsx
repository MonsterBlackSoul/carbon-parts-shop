'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

// =========================================================
// 1. DIZIONARIO CHECKOUT (Sincronizzato con Home e Shop)
// =========================================================
const DICTIONARY = {
  ITA: {
    back: 'Torna al Carrello',
    home: 'Home',
    checkoutTitle: 'Checkout Sicuro',
    shippingInfo: 'Dettagli di Spedizione',
    name: 'Nome',
    surname: 'Cognome',
    email: 'Email',
    address: 'Indirizzo completo',
    city: 'Città',
    zip: 'CAP',
    summary: 'Riepilogo Ordine',
    subtotal: 'Subtotale',
    shipping: 'Spedizione',
    free: 'Gratis',
    total: 'Totale da Pagare',
    pay: 'Paga Ora',
    processing: 'Elaborazione...',
    successTitle: 'Ordine Confermato!',
    successDesc: 'Grazie per il tuo acquisto. Riceverai a breve un\'email con il riepilogo e il tracking della spedizione.',
    backHome: 'Torna alla Home',
    requiredField: 'Compila questo campo per procedere.',
    rights: 'Tutti i diritti riservati.',
    privacy: 'Privacy Policy',
    terms: 'Termini e Condizioni',
    shippingPolicy: 'Spedizioni',
    finishes: { 'Lucido': 'Lucido', 'Opaco': 'Opaco', 'Forgiato': 'Forgiato' },
    weaves: { 'Twill 2x2': 'Twill 2x2', 'Plain 1x1': 'Plain 1x1', 'Nessuna': 'Nessuna' }
  },
  ENG: {
    back: 'Back to Cart',
    home: 'Home',
    checkoutTitle: 'Secure Checkout',
    shippingInfo: 'Shipping Details',
    name: 'First Name',
    surname: 'Last Name',
    email: 'Email',
    address: 'Full Address',
    city: 'City',
    zip: 'ZIP / Postal Code',
    summary: 'Order Summary',
    subtotal: 'Subtotal',
    shipping: 'Shipping',
    free: 'Free',
    total: 'Total to Pay',
    pay: 'Pay Now',
    processing: 'Processing...',
    successTitle: 'Order Confirmed!',
    successDesc: 'Thank you for your purchase. You will shortly receive an email with the summary and tracking info.',
    backHome: 'Back to Home',
    requiredField: 'Please fill out this field to proceed.',
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms and Conditions',
    shippingPolicy: 'Shipping',
    finishes: { 'Lucido': 'Glossy', 'Opaco': 'Matte', 'Forgiato': 'Forged' },
    weaves: { 'Twill 2x2': 'Twill 2x2', 'Plain 1x1': 'Plain 1x1', 'Nessuna': 'None' }
  }
}

export default function CheckoutPage() {
  const [lang, setLang] = useState<'ITA' | 'ENG'>('ITA')
  const [cartItems, setCartItems] = useState<any[]>([])
  const [isPaying, setIsPaying] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    const savedLang = localStorage.getItem('site_lang') as 'ITA' | 'ENG'
    if (savedLang) setLang(savedLang)
    const savedCart = localStorage.getItem('site_cart')
    if (savedCart) setCartItems(JSON.parse(savedCart))
  }, [])

  const t = DICTIONARY[lang]

  // Calcoli Logistica
  const subtotal = cartItems.reduce((total, item) => total + item.price, 0)
  const shippingCost = subtotal >= 299 || subtotal === 0 ? 0 : 9.90
  const finalTotal = subtotal + shippingCost

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault()
    setIsPaying(true)
    setTimeout(() => {
      setIsPaying(false)
      setIsSuccess(true)
      localStorage.removeItem('site_cart')
    }, 2000)
  }

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-8 border border-green-500/50 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-widest">{t.successTitle}</h1>
        <p className="text-gray-400 mb-8 max-w-md leading-relaxed">{t.successDesc}</p>
        <Link href="/" className="bg-white text-black font-bold uppercase tracking-widest px-8 py-4 rounded hover:bg-gray-200 transition-colors">{t.backHome}</Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white font-sans flex flex-col">
      
      {/* =========================================================
          NAVBAR IDENTICA ALLA HOME (Instagram, TikTok, Logo)
          ========================================================= */}
      <nav className="p-4 md:p-5 border-b border-white/10 sticky top-0 bg-black/60 backdrop-blur-2xl z-50">
        <div className="max-w-7xl mx-auto grid grid-cols-3 items-center">
          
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
            <Link href="/" className="text-gray-400 hover:text-white text-[10px] md:text-xs uppercase tracking-[0.2em] transition-colors hidden sm:block">Home</Link>
          </div>

          <div className="text-center">
            <Link href="/" className="flex flex-col items-center group">
              <img src="/logo-brand.png" alt="Logo" className="h-8 md:h-10 w-auto mb-1 transition-transform group-hover:scale-110" />
              <span className="text-[9px] md:text-[11px] font-bold tracking-[0.4em] uppercase text-white/80">NOME BRAND</span>
            </Link>
          </div>

          <div className="flex justify-end gap-3 md:gap-5 items-center">
             <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase hidden md:block">SECURE CHECKOUT 🔒</div>
          </div>
        </div>
      </nav>

      {/* =========================================================
          CONTENUTO CHECKOUT
          ========================================================= */}
      <div className="max-w-6xl mx-auto w-full p-6 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 flex-grow">
        
        {/* COLONNA SINISTRA: FORM */}
        <div>
          <Link href="/shop" className="text-sm text-gray-500 uppercase tracking-widest hover:text-white transition-colors block mb-8">&larr; {t.back}</Link>
          <h1 className="text-3xl font-bold mb-8 uppercase tracking-widest">{t.shippingInfo}</h1>
          
          <form id="checkout-form" onSubmit={handlePayment} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">{t.name}</label>
                <input required type="text" onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity(t.requiredField)} onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')} className="w-full bg-neutral-900 border border-white/10 rounded px-4 py-3 focus:border-white focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">{t.surname}</label>
                <input required type="text" onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity(t.requiredField)} onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')} className="w-full bg-neutral-900 border border-white/10 rounded px-4 py-3 focus:border-white focus:outline-none transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">{t.email}</label>
              <input required type="email" onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity(t.requiredField)} onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')} className="w-full bg-neutral-900 border border-white/10 rounded px-4 py-3 focus:border-white focus:outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">{t.address}</label>
              <input required type="text" onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity(t.requiredField)} onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')} className="w-full bg-neutral-900 border border-white/10 rounded px-4 py-3 focus:border-white focus:outline-none transition-colors" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2"><label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">{t.city}</label><input required type="text" onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity(t.requiredField)} onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')} className="w-full bg-neutral-900 border border-white/10 rounded px-4 py-3 focus:border-white focus:outline-none transition-colors" /></div>
              <div><label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">{t.zip}</label><input required type="text" onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity(t.requiredField)} onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')} className="w-full bg-neutral-900 border border-white/10 rounded px-4 py-3 focus:border-white focus:outline-none transition-colors" /></div>
            </div>
          </form>
        </div>

        {/* COLONNA DESTRA: RIEPILOGO */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 lg:p-8 h-fit sticky top-24">
          <h2 className="text-xl font-bold mb-6 uppercase tracking-widest">{t.summary}</h2>
          <div className="space-y-4 mb-8 max-h-[40vh] overflow-y-auto pr-2">
            {cartItems.map(item => (
              <div key={item.cartId} className="flex gap-4">
                <div className="w-16 h-16 bg-black rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                  <img src={item.image} alt="item" className="w-full h-full object-cover opacity-80" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-sm">{lang === 'ITA' ? item.nameITA : item.nameENG}</h3>
                  <p className="text-xs text-gray-400">
                    {t.finishes[item.choosenFinish as keyof typeof t.finishes]} 
                    {item.choosenFinish !== 'Forgiato' && ` - ${t.weaves[item.choosenWeave as keyof typeof t.weaves]}`}
                  </p>
                </div>
                <div className="font-light">€{item.price.toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-6 space-y-3">
            <div className="flex justify-between text-gray-400"><span>{t.subtotal}</span><span>€{subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-gray-400"><span>{t.shipping}</span><span>{shippingCost === 0 ? <span className="text-green-500 uppercase font-bold text-xs">{t.free}</span> : `€${shippingCost.toFixed(2)}`}</span></div>
            <div className="flex justify-between items-center pt-4 border-t border-white/10 mt-4"><span className="text-lg font-bold uppercase tracking-widest">{t.total}</span><span className="text-3xl font-bold">€{finalTotal.toFixed(2)}</span></div>
          </div>

          <button type="submit" form="checkout-form" disabled={cartItems.length === 0 || isPaying} className="w-full mt-8 bg-white text-black font-bold uppercase tracking-widest py-5 rounded hover:bg-gray-200 transition-all flex items-center justify-center gap-3 disabled:opacity-50">
            {isPaying ? <><svg className="animate-spin h-5 w-5 text-black" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>{t.processing}</> : t.pay}
          </button>
        </div>
      </div>

      {/* FOOTER COORDINATO */}
      <footer className="border-t border-white/10 py-16 px-6 bg-neutral-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <img src="/logo-brand.png" className="h-10 w-auto mb-4" alt="Logo Footer" />
            <p className="text-gray-500 text-xs max-w-xs leading-relaxed uppercase tracking-wider">NOME BRAND s.r.l. <br/> Via delle Industrie 42, 20100 Milano (MI) <br/> P.IVA 12345678901</p>
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] font-bold">
            <Link href="/privacy" className="hover:text-white transition-colors text-gray-400">{t.privacy}</Link>
            <Link href="/termini" className="hover:text-white transition-colors text-gray-400">{t.terms}</Link>
            <Link href="/spedizioni" className="hover:text-white transition-colors text-gray-400">{t.shippingPolicy}</Link>
          </div>
          <p className="text-gray-600 text-[10px] uppercase tracking-widest">&copy; {new Date().getFullYear()} {t.rights}</p>
        </div>
      </footer>
    </main>
  )
}