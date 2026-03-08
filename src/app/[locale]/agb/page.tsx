export default function AgbPage() {
  return (
    <div className="min-h-screen bg-navy-900">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-black text-orange-500 mb-10">
          AGB (Allgemeine Geschäftsbedingungen)
        </h1>

        <div className="prose prose-invert max-w-none space-y-8 text-white/90">
          <section>
            <h2 className="text-2xl font-black text-white mb-4">1. Geltungsbereich, Begriffsbestimmungen</h2>
            <div className="space-y-4 text-white/80">
              <p><strong>1.1</strong> Diese Allgemeinen Geschäftsbedingungen (nachfolgend &ldquo;AGB&rdquo;) der IES Innovative Erodier Systeme GmbH, Braaker Bogen 27, 22145 Braak, Deutschland (nachfolgend &ldquo;Anbieter&rdquo;), gelten für alle Verträge zur Erbringung von Leistungen, die ein Verbraucher oder Unternehmer (nachfolgend &ldquo;Kunde&rdquo;) mit dem Anbieter hinsichtlich der vom Anbieter auf seiner Website unter der Adresse www.ersatzteildrucken.de beschriebenen Leistungen abschließt.</p>
              <p><strong>1.2</strong> Verbraucher im Sinne dieser AGB ist jede natürliche Person, die ein Rechtsgeschäft zu Zwecken abschließt, die überwiegend weder ihrer gewerblichen noch ihrer selbständigen beruflichen Tätigkeit zugerechnet werden können.</p>
              <p><strong>1.3</strong> Unternehmer im Sinne dieser AGB ist eine natürliche oder juristische Person oder eine rechtsfähige Personengesellschaft, die bei Abschluss eines Rechtsgeschäfts in Ausübung ihrer gewerblichen oder selbständigen beruflichen Tätigkeit handelt.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">2. Leistungen des Anbieters</h2>
            <div className="space-y-4 text-white/80">
              <p><strong>2.1</strong> Der Anbieter bietet die Reparatur bzw. die Nachbildung von Ersatz- und/oder Zubehörteilen mittels 3D-Druck an.</p>
              <p><strong>2.2</strong> Alternative Fertigungsverfahren (z.B. Spritzguss, CNC-Bearbeitung) sind Zusatzleistungen, die gesondert zu vereinbaren und zu vergüten sind.</p>
              <p><strong>2.3</strong> Der Kunde hat dem Anbieter vorab mitzuteilen, welches Teil dieser für ihn reparieren bzw. nachbilden soll und ihm ein Exemplar als Vorlage in physischer oder digitaler Form zur Verfügung zu stellen.</p>
              <div>
                <p><strong>2.4 Toleranzwerte</strong></p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>SLS: ± 0,3 % (mind. ± 0,3 mm)</li>
                  <li>FDM: ± 0,5 % (mind. ± 0,5 mm)</li>
                  <li>SLA: ± 0,1 – 0,2 mm</li>
                  <li>SLM: ± 0,1 – 0,2 mm</li>
                </ul>
              </div>
              <p><strong>2.5</strong> Der Anbieter schuldet lediglich die Reparatur bzw. Nachbildung des vom Kunden vorgegebenen Teils im 3D-Druckverfahren.</p>
              <div>
                <p><strong>2.6 Ablehnungsrecht</strong> – Der Anbieter behält sich vor, Aufträge des Kunden abzulehnen, wenn die vorgelegten Teile:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Gegen gesetzliche oder behördliche Verbote verstoßen</li>
                  <li>In der Länge, Höhe und/oder Breite die Größe von einem Meter übersteigen</li>
                  <li>So stark verschmutzt sind, dass ein mangelfreies Druckergebnis nicht gewährleistet werden kann</li>
                  <li>So fest mit anderen Teilen verbunden sind, dass sie nicht ohne größeren Aufwand getrennt werden können</li>
                  <li>Von der ursprünglichen Anfrage des Kunden abweichen</li>
                  <li>Offensichtlich noch auf dem frei zugänglichen Ersatzteilmarkt verfügbar sind</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">3. Vertragsschluss</h2>
            <div className="space-y-4 text-white/80">
              <p><strong>3.1</strong> Der Kunde kann per E-Mail, Messenger-Dienst, Telefon oder über das auf der Website vorgehaltene Online-Kontaktformular eine unverbindliche Anfrage stellen.</p>
              <p><strong>3.2</strong> Der Anbieter lässt dem Kunden auf dessen Anfrage hin per E-Mail oder via Messenger-Dienst ein Angebot zukommen. Dieses Angebot kann der Kunde innerhalb von 7 Tagen annehmen.</p>
              <p><strong>3.3</strong> Nimmt der Kunde das Angebot innerhalb der vorgenannten Frist nicht an, so ist der Anbieter nicht mehr an sein Angebot gebunden.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">4. Widerrufsrecht</h2>
            <p className="text-white/80">Verbrauchern steht grundsätzlich ein Widerrufsrecht zu.</p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">5. Kostenvoranschlag</h2>
            <div className="space-y-4 text-white/80">
              <p><strong>5.1</strong> Verlangt der Kunde vom Anbieter eine verbindliche Festlegung der Vergütung, so bedarf es eines gesonderten, entgeltlichen Auftrags zur Erstellung eines Kostenvoranschlags.</p>
              <p><strong>5.2</strong> Liegt dem Vertrag kein verbindlicher Kostenvoranschlag zugrunde, darf der Kostenvoranschlag überschritten werden. Werden die Kosten voraussichtlich um mehr als 20% überschritten, hat der Anbieter dies dem Kunden unverzüglich mitzuteilen.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">6.–9. Mitwirkung, Entwürfe, Versand, Abnahme</h2>
            <div className="space-y-4 text-white/80">
              <p><strong>6.</strong> Der Kunde ist zur Mitwirkung verpflichtet, soweit es zur ordnungsgemäßen Erledigung des Auftrages erforderlich ist.</p>
              <p><strong>7.</strong> Bei größeren Bestellmengen kann der Anbieter zunächst einen Entwurf des nachzubildenden Teils erstellen.</p>
              <p><strong>8.</strong> Die Rücksendung des zu reparierenden bzw. nachzubildenden Teils sowie der Versand der nachgebildeten Teile erfolgen jeweils auf Kosten und Gefahr des Anbieters.</p>
              <p><strong>9.</strong> Die Abnahme des Auftragsgegenstandes erfolgt am Sitz des Kunden.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">10. Vergütung</h2>
            <div className="space-y-4 text-white/80">
              <p><strong>10.1</strong> Sofern sich aus dem Angebot des Anbieters nichts anderes ergibt, handelt es sich bei den angegebenen Preisen um Gesamtpreise, die die gesetzliche Umsatzsteuer enthalten.</p>
              <p><strong>10.2</strong> Die Zahlungsmöglichkeiten und Zahlungsmodalitäten werden dem Kunden im Angebot mitgeteilt.</p>
              <p><strong>10.3</strong> Der Anbieter ist berechtigt, bei Auftragserteilung eine angemessene Vorauszahlung zu verlangen.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">11.–15. Eigentumsvorbehalt, Mängelrecht, Haftung, Freistellung, Kündigung</h2>
            <div className="space-y-4 text-white/80">
              <p><strong>11.1</strong> Der Anbieter behält sich bis zur vollständigen Zahlung das Eigentum an allen von ihm hergestellten Teilen vor.</p>
              <p><strong>12.</strong> Es gelten die Vorschriften der gesetzlichen Mängelhaftung.</p>
              <p><strong>13.</strong> Der Anbieter haftet nicht für Schäden durch höhere Gewalt, Aufruhr, Kriegs- und Naturereignisse.</p>
              <p><strong>14.</strong> Der Kunde stellt den Anbieter von Ansprüchen Dritter frei, die im Zusammenhang mit einer Verletzung ihrer Rechte durch die vertragsgemäße Nutzung entstehen.</p>
              <p><strong>15.1</strong> Der Kunde kann bis zur Fertigstellung jederzeit den Vertrag kündigen.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">16. Speicherung von Scan-Dateien</h2>
            <div className="space-y-4 text-white/80">
              <p><strong>16.1</strong> Der Anbieter speichert die Daten der von ihm erstellten 3D-Scans und CAD-Dateien dauerhaft in seiner elektronischen Datenbank.</p>
              <p><strong>16.2</strong> Der Anbieter ist Inhaber aller Nutzungsrechte an den von ihm erstellten 3D-Scans und CAD-Dateien.</p>
              <p><strong>16.3</strong> Der Kunde kann auf Grundlage einer gesonderten Vereinbarung entgeltlich bestimmte Nutzungsrechte erwerben.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4">17.–19. Anwendbares Recht, Gerichtsstand, Streitbeilegung</h2>
            <div className="space-y-4 text-white/80">
              <p><strong>17.</strong> Für sämtliche Rechtsbeziehungen der Parteien gilt das Recht der Bundesrepublik Deutschland.</p>
              <p><strong>18.</strong> Handelt der Kunde als Kaufmann, ist ausschließlicher Gerichtsstand für alle Streitigkeiten der Geschäftssitz des Anbieters.</p>
              <p><strong>19.</strong> Der Anbieter ist zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle weder verpflichtet noch bereit.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
