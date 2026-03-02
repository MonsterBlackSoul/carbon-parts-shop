import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white font-sans flex flex-col">
      <nav className="p-6 border-b border-white/10 flex justify-between items-center sticky top-0 bg-neutral-950/80 backdrop-blur-md z-50">
        <Link href="/" className="text-xl font-bold tracking-widest uppercase hover:text-gray-300">NOME BRAND</Link>
        <Link href="/" className="text-sm uppercase tracking-widest border border-white/30 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all">Torna allo Shop</Link>
      </nav>

      <div className="max-w-4xl mx-auto w-full p-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-widest">Privacy Policy</h1>
        <p className="text-gray-400 mb-12">Ultimo aggiornamento: {new Date().toLocaleDateString('it-IT')}</p>

        <div className="space-y-8 text-gray-300 leading-relaxed font-light">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Titolare del Trattamento</h2>
            <p>Ai sensi del Regolamento (UE) 2016/679 (GDPR), il Titolare del trattamento dei dati è <strong>[NOME AZIENDA SRL]</strong>, con sede legale in <strong>[INDIRIZZO COMPLETO]</strong>, P.IVA <strong>[NUMERO P.IVA]</strong>. Email di contatto: <strong>[EMAIL AZIENDALE]</strong>.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Dati Trattati e Finalità</h2>
            <p>Raccogliamo i Suoi dati personali (nome, cognome, indirizzo di spedizione, email, numero di telefono e dati di pagamento) esclusivamente per le seguenti finalità:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Esecuzione del contratto di compravendita e gestione dell'ordine.</li>
              <li>Adempimenti di obblighi fiscali, contabili e di legge.</li>
              <li>Gestione delle spedizioni tramite corrieri terzi.</li>
              <li>Assistenza clienti e supporto pre/post vendita.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Base Giuridica del Trattamento</h2>
            <p>Il trattamento è lecito in quanto necessario all'esecuzione di un contratto di cui l'interessato è parte (Art. 6, par. 1, lett. b GDPR) e per adempiere a un obbligo legale al quale è soggetto il Titolare (Art. 6, par. 1, lett. c GDPR).</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Conservazione dei Dati e Sicurezza</h2>
            <p>I Suoi dati saranno conservati per il tempo strettamente necessario all'esecuzione dell'ordine e, in ogni caso, per non oltre 10 anni dalla cessazione del rapporto per adempiere agli obblighi fiscali italiani. Adottiamo misure di sicurezza tecniche e organizzative adeguate per proteggere i dati da accessi non autorizzati.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. I Suoi Diritti</h2>
            <p>In ogni momento, Lei ha il diritto di richiedere l'accesso ai Suoi dati personali, la rettifica, la cancellazione (diritto all'oblio), la limitazione o l'opposizione al loro trattamento (Art. 15-22 GDPR). Tali diritti possono essere esercitati inviando una comunicazione all'indirizzo email del Titolare sopra indicato.</p>
          </section>
        </div>
      </div>
    </main>
  )
}