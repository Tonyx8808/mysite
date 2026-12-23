'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main>
        <section style={{ maxWidth: 820, margin: '0 auto', padding: '140px 24px 80px', fontSize: '.75rem', lineHeight: 2.1 }}>
          <h1 style={{ fontSize: '1.6rem', marginBottom: 32 }}>Privacy e cookie</h1>

          <h2 style={{ fontSize: '1rem', margin: '28px 0 10px' }}>Titolare</h2>
          <p>Antonio Russo, Napoli. Contatti: modulo alla pagina <a href="/contatti">Contatti</a>.</p>

          <h2 style={{ fontSize: '1rem', margin: '28px 0 10px' }}>Modulo di contatto</h2>
          <p>Nome, email e messaggio servono solo per risponderti, su tua richiesta. L’invio avviene tramite il servizio EmailJS.</p>

          <h2 style={{ fontSize: '1rem', margin: '28px 0 10px' }}>Servizi esterni</h2>
          <p>Lo sfondo animato (Spline) si carica solo con il tuo consenso. La pagina AI Experience scarica il modello di riconoscimento da server di Google e jsDelivr. Le immagini della webcam sono elaborate nel tuo browser.</p>

          <h2 style={{ fontSize: '1rem', margin: '28px 0 10px' }}>Memoria del browser</h2>
          <p>Salvo la tua scelta sul banner (cookie_consent) per sei mesi. Non uso strumenti di analisi o profilazione.</p>

          <h2 style={{ fontSize: '1rem', margin: '28px 0 10px' }}>I tuoi diritti</h2>
          <p>Puoi chiedere accesso, rettifica o cancellazione dei tuoi dati e presentare reclamo al Garante per la protezione dei dati personali.</p>

          <button type="button" className="btn" style={{ marginTop: 32 }} onClick={() => window.dispatchEvent(new Event('cookie-open'))}>
            Modifica la scelta
          </button>
        </section>
      </main>
      <Footer />
    </>
  )
}