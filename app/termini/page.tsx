import Link from 'next/link'

export default function TerminiPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white font-sans flex flex-col">
      <nav className="p-6 border-b border-white/10 flex justify-between items-center sticky top-0 bg-neutral-950/80 backdrop-blur-md z-50">
        <Link href="/" className="text-xl font-bold tracking-widest uppercase hover:text-gray-300">NOME BRAND</Link>
        <Link href="/" className="text-sm uppercase tracking-widest border border-white/30 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all">Torna allo Shop</Link>
      </nav>

      <div className="max-w-4xl mx-auto w-full p-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-widest">Termini e Condizioni</h1>
        <p className="text-gray-400 mb-12">Condizioni generali di vendita redatte ai sensi del Codice del Consumo (D.Lgs 206/2005).</p>

        <div className="space-y-8 text-gray-300 leading-relaxed font-light">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Oggetto</h2>
            <p>Le presenti Condizioni Generali di Vendita disciplinano l'acquisto dei componenti in fibra di carbonio effettuato a distanza tramite rete telematica sul sito <strong>[NOME SITO]</strong>, appartenente a <strong>[NOME AZIENDA SRL]</strong>.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Prezzi e Modalità di Pagamento</h2>
            <p>Tutti i prezzi di vendita esposti sul sito sono indicati in Euro e sono comprensivi di IVA per i clienti residenti nell'Unione Europea. Il pagamento può essere effettuato in totale sicurezza tramite Carte di Credito, PayPal o Bonifico Bancario. L'ordine sarà processato solo alla ricezione effettiva del pagamento.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Lavorazione Artigianale e Disponibilità</h2>
            <p>La preghiamo di notare che, data la natura artigianale e premium dei nostri componenti in fibra di carbonio (curati in autoclave e rifiniti a mano), in caso di prodotto non immediatamente disponibile a magazzino, i tempi di produzione possono variare dai 7 ai 15 giorni lavorativi.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Diritto di Recesso</h2>
            <p>Ai sensi dell'art. 52 del D.Lgs 206/2005, il cliente (qualora sia qualificabile come "consumatore") ha il diritto di recedere dal contratto di acquisto, senza alcuna penalità e senza specificarne il motivo, entro e non oltre <strong>14 giorni</strong> dalla data di ricezione della merce. I prodotti dovranno essere restituiti integri, non installati, privi di graffi e nel loro imballo originale. Le spese di spedizione per il reso sono a carico del cliente.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Garanzia Legale</h2>
            <p>Tutti i nostri prodotti sono coperti dalla Garanzia Legale di 24 mesi per i difetti di conformità, ai sensi del Codice del Consumo. La garanzia non copre i danni causati da installazione errata, uso improprio in pista, cadute o incidenti.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Foro Competente</h2>
            <p>Per la risoluzione di eventuali controversie civili derivanti dall'interpretazione, esecuzione e risoluzione del presente contratto di vendita a distanza, la competenza territoriale inderogabile è del giudice del luogo di residenza o di domicilio del consumatore, se ubicati in Italia.</p>
          </section>
        </div>
      </div>
    </main>
  )
}