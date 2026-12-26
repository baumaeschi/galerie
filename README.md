# Galerie-Baukasten für Drupal

Ein kleines Werkzeug im Browser, mit dem du aus deinen Fotos eine Bildergalerie für eine Drupal-Seite baust. Du wählst die Bilder aus, ordnest sie per Ziehen, schreibst kurze Beschreibungen und kopierst den fertigen Code in den Drupal-Editor. Dafür genügt normaler Benutzerzugriff auf Drupal, ohne Module und ohne Administrator.

**Direkt öffnen:** https://baumaeschi.github.io/galerie/

Deine Fotos bleiben auf deinem Computer, hochgeladen wird nichts.

**Aktuelle Versionen:** Baukasten **1.2** · galerie.js **1.1** (Stand 23.12.2026, Änderungen siehe [unten](#änderungen))

## Was ist was?

- **`index.html` ist der Baukasten**, also dein Werkzeug. Damit stellst du die Galerie zusammen und kopierst den fertigen Code nach Drupal. Die Besucher deiner Webseite sehen den Baukasten nie.
- **`galerie.js` läuft bei den Besuchern.** Deine Drupal-Seite lädt diese Datei, sobald jemand die Seite öffnet. Sie sorgt für Grossansicht, Blättern, Zoom und Vollbild. Ohne sie sind die Bilder trotzdem da, nur ohne diese Extras.

  Lösche `galerie.js` deshalb nie und benenne sie nicht um. Eine neue Fassung wirkt nach wenigen Minuten in allen deinen Galerien.

## Was er kann

- **Fassungen:** Galerie mit Kacheln, Bildstreifen zum seitlichen Schieben oder schlichte Fassung ohne Styles.
- **Bilder pro Zeile:** 1, 2, 3 oder automatisch. Auf dem Handy werden es von selbst weniger.
- **Bildlegende:** Auf Wunsch steht die Beschreibung sichtbar unter dem Bild. Sie ist zugleich der Alt-Text.
- **Grossansicht** (mit `galerie.js`): Ein Klick öffnet das Bild gross. Darin kannst du weiterblättern, auf Vollbild schalten und zoomen (Mausrad, zwei Finger, Doppelklick). Am Handy blätterst du durch Tippen links oder rechts oder durch Wischen.
- **Prüfung:** Der Baukasten zeigt, welche Bilder noch nicht auf der Webseite liegen. Die fehlenden sammelt er auf Wunsch in einer Zip-Datei zum Hochladen.
- **Arbeitsstand:** Auswahl, Reihenfolge, Texte und Einstellungen speicherst du in einer kleinen Datei (`…-arbeitsstand.json`), um später weiterzumachen. Die Fotos selbst sind nicht darin.
- **Mehrere Galerien:** Jede Galerie hat ihre eigene Gestaltung. Mehrere Galerien auf derselben Seite stören sich also nicht.

Der Baukasten läuft in Edge und Chrome. Nur dort lassen sich Arbeitsstände speichern und öffnen.

## So gehst du vor

1. Lade die Bilder in Drupal hoch, zum Beispiel über das Bild-Symbol im Editor. Die Dateien müssen genau so heissen wie die, die du im Baukasten auswählst.
2. Öffne den Baukasten und trage einmal ein:
   - die **Adresse der Webseite**, z. B. `https://www.mein-verein.ch`
   - den **Bildpfad**, z. B. `/sites/default/files/inline-images/`

   Den Bildpfad findest du so: Öffne in Drupal ein hochgeladenes Bild in einem neuen Tab. Der Bildpfad ist alles zwischen der Webseiten-Adresse und dem Dateinamen. Beide Angaben merkt sich der Browser.
3. Klicke auf **Bilder auswählen**, ordne die Bilder per Ziehen und schreib unter jedes Bild, was zu sehen ist.
4. Wähle die Fassung und die Bilder pro Zeile. Für die Grossansicht lässt du „Mit JavaScript“ angehakt.
5. Klicke auf **Code kopieren**. Füge den Code in Drupal im Editor unter **„Quelle“** ein und speichere. Das Textformat muss Styles erlauben, sonst nimm die Fassung ohne Styles.
6. Für später: **Arbeitsstand speichern**.

Änderst du die Galerie später, ersetzt du in Drupal nur den Teil ab der Zeile `<!-- Ab hier ersetzen … -->`. Dein eigener Text darüber bleibt.

Arbeitsstände aus einer heruntergeladenen Fassung des Baukastens stehen hier zuerst nicht unter „Weitermachen mit“. Öffne sie einmal mit **Arbeitsstand-Datei suchen …**, danach stehen sie dort.

### Gestaltung anpassen

Oben im erzeugten Code steht ein `<style>`-Abschnitt mit kommentierten Werten. Eine Änderung dort wirkt nur auf diese eine Galerie.

- `--pro-zeile`: Bilder pro Zeile (`99` = automatisch)
- `--min-breite`: kleinste Bildbreite
- `--abstand`: Abstand zwischen den Bildern
- `--ecken`: Rundung der Ecken
- `--bildformat`: Seitenverhältnis, z. B. `4/3` oder `1` für quadratisch
- `--legende-schrift`: Schriftgrösse der Legende

## Eigene Kopie einrichten

Die erzeugten Galerien laden die Grossansicht aus `galerie.js`. Nimm für deine Webseiten bitte **deine eigene Kopie**. Sonst hängen deine Seiten an diesem Projekt, und jede Änderung hier ändert auch deine Galerien.

1. Melde dich bei GitHub an und klicke oben auf **Fork**. Damit hast du das Projekt in deinem Konto.
2. In deiner Kopie: **Settings → Pages**. Unter „Branch“ wählst du `main` und den Ordner `/ (root)` und klickst auf **Save**.
3. Nach ein bis zwei Minuten läuft dein Baukasten unter `https://<dein-konto>.github.io/galerie/`. Wenn du ihn dort öffnest, schreibt er automatisch deine eigene `galerie.js` in den Code.

Öffnest du den Baukasten als heruntergeladene Datei vom eigenen Computer, ist die `galerie.js` des Original-Projekts vorgegeben. Du kannst sie unter „Adresse von galerie.js“ ändern.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | der Baukasten |
| `galerie.js` | Grossansicht, Vollbild, Zoom und Pfeile am Bildstreifen für die fertigen Galerien |
| `LICENSE` | Lizenz (MIT) |

Beide Dateien haben eine eigene Versionsnummer. Beim Baukasten steht sie unter der Überschrift, bei `galerie.js` in der ersten Zeile. Die Nummern zählen getrennt: Jede Änderung an einer Datei erhöht ihre Nummer um 0.1.

## Änderungen

### Baukasten (`index.html`)

| Version | Datum | Was ist neu |
|---|---|---|
| 1.2 | 23.12.2026 | Läuft direkt über GitHub Pages. Adresse der Webseite, Bildpfad und Adresse von `galerie.js` merkt sich der Browser, nichts ist fest eingetragen. `galerie.js` wird automatisch neben dem Baukasten gesucht. Hinweis, wenn „Weitermachen mit“ noch leer ist. |
| 1.1 | 23.12.2026 | Gestaltung steht einmal in einem `<style>`-Abschnitt vor der Galerie statt an jedem Bild. Jede Galerie hat ihre eigene Klasse, Werte als kommentierte CSS-Variablen. „Ab hier ersetzen“ steht nach dem Titel. |
| 1.0 | 23.12.2026 | Erste Fassung mit Versionsnummer. Die Grossansicht kommt aus `galerie.js`, der erzeugte Code enthält dafür nur eine Script-Zeile. |

### galerie.js

| Version | Datum | Was ist neu |
|---|---|---|
| 1.1 | 23.12.2026 | Nur Kommentare allgemein gehalten, Funktion unverändert. |
| 1.0 | 23.12.2026 | Erste eigene Datei: Grossansicht mit Vollbild, Zoom und Pfeilen am Bildstreifen. Am Handy blättert Tippen links oder rechts, ohne sichtbare Pfeile. |

## Lizenz

MIT, siehe [LICENSE](LICENSE). Du darfst den Baukasten frei benutzen, ändern und weitergeben.

---

## English

**Gallery builder for Drupal.** This small browser tool turns your photos into a responsive image gallery for a Drupal page, and normal editor access is enough. You pick the images, reorder them by dragging, add short descriptions and paste the generated HTML into the editor's "Source" view. Your photos never leave your computer. The optional `galerie.js` adds a lightbox with paging, fullscreen, zoom and touch support. Open the tool at https://baumaeschi.github.io/galerie/. For your own sites, please fork the repository and turn on GitHub Pages, so that your galleries load your own copy of `galerie.js`. The user interface is in German. The project is released under the MIT License.
