import Link from 'next/link'

export default function SpedizioniPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white font-sans flex flex-col">
      <nav className="p-6 border-b border-white/10 flex justify-between items-center sticky top-0 bg-neutral-950/80 backdrop-blur-md z-50">
        <Link href="/" className="text-xl font-bold tracking-widest uppercase hover:text-gray-300">NOME BRAND</Link>
        <Link href="/" className="text-sm uppercase tracking-widest border border-white/30 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all">Torna allo Shop</Link>
      </nav>

      <div className="max-w-4xl mx-auto w-full p-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-widest">Informativa sulle Spedizioni</h1>
        <p className="text-gray-400 mb-12">Tutto quello che c'è da sapere sulla consegna dei tuoi componenti in carbonio.</p>

        <div className="space-y-8 text-gray-300 leading-relaxed font-light">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Corrieri e Tracciamento</h2>
            <p>Spediamo in tutta Italia e in Europa affidandoci ai migliori corrieri espresso (BRT, DHL, UPS). Al momento dell'affidamento del pacco al corriere, riceverà un'email contenente il numero di tracciamento (Tracking Code) per seguire l'avanzamento della spedizione in tempo reale.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Tempi e Costi di Consegna</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Italia:</strong> Consegna in 24/48 ore lavorative (dal momento della spedizione). Costo standard: €9,90. Spedizione gratuita per ordini superiori a €299,00.</li>
              <li><strong>Europa:</strong> Consegna in 3-5 giorni lavorativi. I costi variano in base alla nazione e verranno calcolati automaticamente al momento del Checkout.</li>
            </ul>
            <p className="mt-4 text-sm text-gray-400 italic">Nota: Ai tempi di consegna va aggiunto il tempo di lavorazione artigianale indicato nei Termini e Condizioni qualora il prodotto non fosse già a magazzino.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Imballaggio Sicuro</h2>
            <p>I componenti in fibra di carbonio sono preziosi. Ogni pezzo viene accuratamente avvolto in materiale protettivo antiurto e inserito in scatole rinforzate per garantire che arrivi a destinazione in condizioni perfette.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Cosa fare alla ricezione del pacco</h2>
            <p>Al momento della consegna, La preghiamo di verificare l'integrità del pacco. Se l'imballo risulta palesemente danneggiato, ammaccato o bagnato, La invitiamo ad <strong>accettare il pacco "con riserva di controllo"</strong> (facendolo annotare al corriere sul palmare o sul documento cartaceo). In caso di danno al componente interno, ci contatti entro 24 ore allegando documentazione fotografica dell'imballo e del prodotto.</p>
          </section>
        </div>
      </div>
    </main>
  )
}