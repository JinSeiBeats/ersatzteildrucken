export default function ImpressumPage() {
  return (
    <div className="min-h-screen bg-navy-900">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-black text-orange-500 mb-10">Impressum</h1>

        <div className="space-y-8 text-white/80">
          <section className="bg-navy-800 rounded-2xl p-8">
            <h2 className="text-xl font-black text-white mb-4">Angaben gemäß § 5 TMG</h2>
            <div className="space-y-1">
              <p className="font-semibold text-white">IES Innovative Erodier Systeme GmbH</p>
              <p>Braaker Bogen 27</p>
              <p>22145 Braak, Deutschland</p>
              <p className="mt-3">
                <span className="text-white/50">Telefon:</span>{" "}
                <a href="tel:+494071185088" className="hover:text-orange-400 transition-colors">+49 4071185088</a>
              </p>
              <p>
                <span className="text-white/50">E-Mail:</span>{" "}
                <a href="mailto:office@ersatzteildrucken.de" className="hover:text-orange-400 transition-colors">office@ersatzteildrucken.de</a>
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-black text-white mb-4">Handelsregister</h2>
            <div className="space-y-1">
              <p><span className="text-white/50">Registergericht:</span> Lübeck</p>
              <p><span className="text-white/50">Registernummer:</span> HRB 9049 HL</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-black text-white mb-4">Geschäftsführung</h2>
            <p>Udo Wiegandt</p>
          </section>

          <section>
            <h2 className="text-xl font-black text-white mb-4">Umsatzsteuer</h2>
            <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:</p>
            <p className="font-mono text-white mt-1">DE194729151</p>
          </section>

          <section>
            <h2 className="text-xl font-black text-white mb-4">EU-Streitschlichtung</h2>
            <p>Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:</p>
            <a
              href="https://ec.europa.eu/odr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 transition-colors"
            >
              https://ec.europa.eu/odr
            </a>
            <p className="mt-3">Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle weder verpflichtet noch bereit.</p>
          </section>

          <section>
            <h2 className="text-xl font-black text-white mb-4">Mitgliedschaft</h2>
            <p>
              Mitglied der Initiative &ldquo;Fairness im Handel&rdquo;. Nähere Informationen:{" "}
              <a
                href="https://www.fairness-im-handel.de"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 transition-colors"
              >
                www.fairness-im-handel.de
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
