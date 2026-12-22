/* ============================================================
   PREISTABELLE FÜR DIE SCHNELLOFFERTE
   ============================================================
   Hier können Sie alle Preise selbst anpassen.

   So ändern Sie einen Preis:
   1. Diese Datei mit einem Texteditor öffnen.
   2. Die Zahl nach dem Doppelpunkt ändern (z. B. 200 → 220).
   3. Speichern und die Website im Browser neu laden.

   Regeln:
   - Nur Zahlen eintragen, keine Einheiten.
   - Kein Tausender-Trennzeichen (1200, nicht 1'200).
   - Dezimalpunkt statt Komma (z. B. 1.5).

   Alle Preise sind Richtwerte in CHF, inkl. MwSt.
   Stand der Richtwerte: Dezember 2026.
   ============================================================ */

window.PREISE = {

  // Grundpreise in CHF pro m²
  // (bei einfacher Zugänglichkeit und Standard-Material)
  basis: {
    neuanlage: 130,   // Neuanlage Garten: kompletter neuer Garten, mittlere Ausführung
    terrasse: 200,    // Terrasse: Platten oder Holz inkl. Unterbau, Standard-Ausführung
    beet: 70,         // Beete bepflanzen: Stauden und Blumen inkl. Erde
    rasen: 35,        // Rasen verlegen: Rollrasen inkl. Untergrund
    pflege: 12        // Gartenpflege: Richtwert pro m² und Jahr (Jahresunterhalt)
  },

  // Faktor für die Zugänglichkeit
  // (wird mit dem Grundpreis multipliziert)
  zugaenglichkeit: {
    einfach: 1.0,     // zufahrbar
    mittel: 1.2,      // wenige Meter tragen
    schwer: 1.5       // langer Trageweg oder Treppen
  },

  // Faktor für den Materialwunsch
  // (wird mit dem Grundpreis multipliziert)
  material: {
    standard: 1.0,
    hochwertig: 1.35,
    premium: 1.75
  }

};
