export default function DatenschutzPage() {
  return (
    <div className="min-h-screen bg-navy-900">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-black text-orange-500 mb-2">Datenschutzerklärung</h1>
        <p className="text-white/50 text-sm mb-10">Stand: 21.02.2025</p>

        <div className="space-y-10 text-white/80">
          <section>
            <h2 className="text-2xl font-black text-white mb-4">1) Einleitung und Kontaktdaten des Verantwortlichen</h2>
            <p className="mb-4">Wir freuen uns, dass Sie unsere Website besuchen und bedanken uns für Ihr Interesse. Im Folgenden informieren wir Sie über den Umgang mit Ihren personenbezogenen Daten bei der Nutzung unserer Website.</p>
            <div className="bg-navy-800 rounded-xl p-6">
              <p className="font-semibold text-white mb-2">Verantwortlicher:</p>
              <p>IES Innovative Erodier Systeme GmbH</p>
              <p>Braaker Bogen 27, 22145 Braak, Deutschland</p>
              <p>Tel: +49 151 59417654</p>
              <p>E-Mail: office@ersatzteildrucken.de</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">2) Datenerfassung beim Besuch unserer Website</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-white mb-2">2.1 Server-Logfiles</h3>
                <p>Bei der bloß informatorischen Nutzung unserer Website erheben wir nur solche Daten, die Ihr Browser an den Seitenserver übermittelt:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Unsere besuchte Website</li>
                  <li>Datum und Uhrzeit zum Zeitpunkt des Zugriffes</li>
                  <li>Menge der gesendeten Daten in Byte</li>
                  <li>Quelle/Verweis, von welchem Sie auf die Seite gelangten</li>
                  <li>Verwendeter Browser und Betriebssystem</li>
                  <li>Verwendete IP-Adresse (ggf. anonymisiert)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-white mb-2">2.2 SSL-/TLS-Verschlüsselung</h3>
                <p>Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Erkennbar an &ldquo;https://&rdquo; und dem Schloss-Symbol.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">3) Hosting & Content-Delivery-Network</h2>
            <p>Unsere Website wird bei externen Hosting-Dienstleistern betrieben. Personenbezogene Daten, die auf dieser Website erfasst werden, werden auf deren Servern gespeichert.</p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">4) Cookies</h2>
            <p>Wir verwenden Cookies (Session-Cookies und persistente Cookies), um den Besuch unserer Website attraktiv zu gestalten und die Nutzung bestimmter Funktionen zu ermöglichen.</p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">5) Kontaktaufnahme</h2>
            <div className="space-y-3">
              <p><strong className="text-white">KI-Chatbot:</strong> Zur Beantwortung von Anfragen stellen wir einen KI-basierten Chatbot bereit.</p>
              <p><strong className="text-white">Trusted Shops:</strong> Für Bewertungserinnerungen nutzen wir Trusted Shops AG, Subbelrather Str. 15c, 50823 Köln.</p>
              <p><strong className="text-white">Calendly:</strong> Für Online-Terminbuchung: Calendly, LLC, BB&T Tower, 271 17th St NW, Atlanta, GA 30363, USA.</p>
              <p><strong className="text-white">WhatsApp Business:</strong> Kontaktmöglichkeit über WhatsApp Business der WhatsApp Ireland Limited.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">6) Datenverarbeitung bei Eröffnung eines Kundenkontos</h2>
            <p>Gemäß Art. 6 Abs. 1 lit. b DSGVO werden personenbezogene Daten bei Kontoeröffnung erhoben und verarbeitet.</p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">7) Newsletter</h2>
            <p>Wenn Sie sich zu unserem E-Mail Newsletter anmelden, übersenden wir Ihnen regelmäßig Informationen zu unseren Angeboten. Wir verwenden das Double Opt-in Verfahren.</p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">8) Datenverarbeitung zur Bestellabwicklung</h2>
            <p className="mb-3"><strong className="text-white">Versanddienstleister:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>DHL Paket GmbH, Sträßchensweg 10, 53113 Bonn</li>
              <li>DPD Deutschland GmbH, Wailandtstraße 1, 63741 Aschaffenburg</li>
            </ul>
            <p className="mt-4 mb-3"><strong className="text-white">Paymentdienstleister:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>FLIZpay GmbH</li>
              <li>Gini GmbH</li>
              <li>paydirext GmbH (giropay)</li>
              <li>Google Pay</li>
              <li>Klarna Bank AB</li>
              <li>PayPal</li>
              <li>SOFORT GmbH</li>
              <li>Wix Payments</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">9) Online-Marketing & Webanalyse</h2>
            <p>Wir nutzen Google Analytics 4, Google Tag Manager, Google Ads sowie weitere Analyse- und Marketingdienste. Details entnehmen Sie den Datenschutzbestimmungen der jeweiligen Anbieter.</p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">14) Rechte des Betroffenen</h2>
            <p className="mb-3">Die geltenden Datenschutzrechte gewähren Ihnen:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Auskunftsrecht gemäß Art. 15 DSGVO</li>
              <li>Recht auf Berichtigung gemäß Art. 16 DSGVO</li>
              <li>Recht auf Löschung gemäß Art. 17 DSGVO</li>
              <li>Recht auf Einschränkung der Verarbeitung gemäß Art. 18 DSGVO</li>
              <li>Recht auf Unterrichtung gemäß Art. 19 DSGVO</li>
              <li>Recht auf Datenübertragbarkeit gemäß Art. 20 DSGVO</li>
              <li>Recht auf Widerruf gemäß Art. 7 Abs. 3 DSGVO</li>
              <li>Recht auf Beschwerde gemäß Art. 77 DSGVO</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">15) Dauer der Speicherung</h2>
            <p>Die Dauer der Speicherung personenbezogener Daten bemisst sich anhand der jeweiligen Rechtsgrundlage, am Verarbeitungszweck und gesetzlicher Aufbewahrungsfristen.</p>
          </section>

          <p className="text-white/40 text-xs border-t border-navy-700 pt-6">
            Quelle: Erstellt von der IT-Recht Kanzlei
          </p>
        </div>
      </div>
    </div>
  );
}
