# Die Bühne — gemeinsamer Auftrag der neunten Runde

Zweiundzwanzig Entwürfe lang war das Foto eine Fläche, die man abdunkelt, und die
Überschrift ein Satz Archivo Black mit blauem Schlusswort. Diese Runde hat ein anderes
Mass: **Wer die Seite öffnet, soll in den ersten zwei Sekunden aufhören zu scrollen, weil
er so etwas auf der Seite eines Gyms noch nie gesehen hat** — und dreissig Sekunden später
trotzdem wissen, ob es in seine Woche passt, was es kostet und ob es etwas für ihn ist.

Fünf Agenten bauen die engere Auswahl neu (`…-ii`, die Originale bleiben unberührt), vier
bauen Entwürfe, die es nicht gab. Jeder hat **ein Medium**, das kein anderer hat. Dieses
Medium trägt die ganze Seite, nicht nur den ersten Bildschirm.

## Woran „atemberaubend" gemessen wird

1. **Eine Idee, zu Ende geführt.** Ein Gegenstand, ein Material, ein Verfahren — von der
   Bühne über Wochenplan und Preis bis zum Fuss. Kein Effekt oben und darunter eine
   gewöhnliche Seite. Wochenplan, Preis und Coaches müssen aus derselben Welt kommen.
2. **Echtes Material.** Licht hat eine Richtung, Metall spiegelt eine Umgebung, Schatten
   berühren, was sie werfen. Lineares Licht, Tonemapping (ACES/AgX), Dithering gegen
   Streifen, Kantenglättung. Wer rendert, rendert wie ein Fotograf, nicht wie eine Demo.
3. **Schrift ist Teil des Bildes.** Sie liegt darin, dahinter, darauf, wird verdeckt oder
   beleuchtet — nicht als Block in der Ecke unten links.
4. **Eigene Komposition.** Schau dir an, was da ist (`assets/prev-*.jpg`), und sei
   erkennbar anders. Dramatische Massstäbe. Leere, die etwas tut.
5. **Es antwortet.** Auf den Zeiger, den Finger, das Scrollen — träge, mit Masse, nie zappelig.
6. **Ein Moment**, den man jemandem zeigt. Benenne ihn vor der ersten Zeile Code und
   bau ihn zuerst.
7. **Handwerk.** Optisch ausgerichtete Kanten, echte Gedanken-/Bis-Striche, gesetzte
   Zeilenumbrüche, keine Witwen, Abstände aus einem System, jeder Zustand gestaltet
   (hover, focus, aktiv, offen, leer, geladen).

## Verbotene Reflexe

- Überschrift mit blauem letztem Wort. Monospace-Versalien mit Sperrung als Etikett über
  jeder Überschrift. Nummerierte Abschnitte 01/02/03. Drei Karten nebeneinander.
- Glasflächen, Farbverlaufsschrift, violett-blaue Leuchtnebel, „Bento", Lauftextbänder,
  Mauszeiger-Punkt mit Nachlauf, Lade-Prozentzähler, „scroll down"-Maus.
- Alles gleichmässig von unten einblenden. Bewegung braucht einen Grund aus der Idee.
- Grundlos schweben, wabern, drehen. Partikel als Dekoration.
- Erklären, was man sieht („Drehe die Vase", „Interaktiv in Echtzeit"). Die Seite redet
  über das Training, nie über sich selbst oder ihre Technik.

## Inhalt

Fakten nur aus `werkzeug/inhalt.md`, Umfang nach `werkzeug/schnitt.md` — beide zuerst
lesen. Kurz:

- **Muss:** Kernaussage + „Offizieller HYROX Training Club" · Wochenplan live · ein Grund
  (in jedem Kurs steht ein Coach, kleine Gruppen, 75 Minuten) · **150 € im Monat für drei
  Einheiten pro Woche, keine Einschreibgebühr** ohne Klick sichtbar · alle weiteren Preise,
  Laufzeiten, SVS, Pause hinter einem Griff · Mike, Dominik (Gründer, Brüder), Diego, Benni,
  ohne Biografie · Probetraining 15 €, was mitzubringen ist · Adresse, Telefon, Mail,
  Instagram/Facebook/YouTube, Impressum/Datenschutz im Fuss.
- **Darf nicht:** eine Kurszahl („acht Kurse"), der Zusatz mit den zwei Einheiten, erfundene
  Werte/Stimmen/Zahlen, Ausrufezeichen, Werbedeutsch, Kontaktformular, HYROX-Stationen.
- 250–450 sichtbare Wörter. Texte, die in `kern`, `puls`, `rotstift` schon stehen, sind mit
  dem Kunden abgestimmt — übernehmen ist besser als neu erfinden. Neue Überschriften sind
  erlaubt, wenn sie sachlich bleiben und nur Belegtes sagen.
- „Probetraining buchen" führt auf `mailto:office@trojanperformance.at?subject=Probetraining`,
  daneben `tel:+4367682277302`.
- Fotos zeigen echte Menschen. Licht, Farbe, Stilisierung ja; Gesichter und Körper nicht
  verändern, nicht verzerren, niemanden lächerlich aussehen lassen. Coaches müssen
  erkennbar bleiben.

**Wochenplan:** den Baustein `werkzeug/plan.js` unverändert ins Skript kopieren und
`ladePlan()` benutzen. Er liefert sieben Tage ab dem nächsten Termin, live oder aus dem
Rückfall. Tage ohne Kurse kommen vor (Feiertage!), zwei Kurse zur selben Zeit auch,
unbekannte Kursnamen auch. Der Plan muss **lesbar** sein: Tag, Datum, Uhrzeit, Name auf
einen Blick, Kurs antippbar → Beschreibung. Das ist der eigentliche Nutzen der Seite, hier
gewinnt Lesbarkeit gegen jeden Effekt. Ist der Plan nicht live, muss das dastehen.

## Material

| | |
|---|---|
| `assets/o-*.jpg` | Fotos, im Markup `<img src="__PH_HERO__">` (Tabelle in `inhalt.md`) |
| `assets/tiefe/<name>.webp` | **Tiefenkarte** zu jedem Foto, gleiche Masse, hell = nah |
| `assets/frei/<name>.webp` | **Freisteller** mit Alpha zu jedem Foto ausser `coach`, `mural`, Farbsaum entfernt |
| `assets/karawanken.json` | echtes Bergpanorama von Klagenfurt nach Süden (nur `horizont`) |
| `__LOGO__` `__MONO__` `__MONOA__` | Wortmarke, Monogramm schwarz, Monogramm weiss |

Im JS/CSS direkt `../assets/tiefe/hero.webp` schreiben. Der Bau löst nur `__…__` auf.
Weitere Schriften (alle OFL/Apache, latin, woff2) liegen im Kratzverzeichnis unter
`fonts/<name>/package/files/` — was du benutzt, kopierst du nach `assets/fonts/`, nichts
sonst. Hinweis: keine davon enthält `→`; Pfeile als SVG. Python mit numpy, OpenCV, Pillow
und fonttools: `<kratz>/prep/v/bin/python`. Eigene abgeleitete Dateien (Karten, Atlanten,
Pfade) nach `assets/<dein-ordner>/`, zusammen unter 600 kB.

## Technik

- **Eine** HTML-Datei, CSS und JS eingebettet, kein Framework, keine Bibliothek, keine
  fremden Anfragen ausser dem Buchungssystem. WebGL2, Canvas, SVG, CSS 3D, `@property`,
  `animation-timeline`, View Transitions von Hand.
- **Inhalt steht im DOM**, nicht im Canvas. Canvas ist `aria-hidden`. Text ist auswählbar,
  Überschriftenfolge stimmt. Natives Scrollen: nichts abfangen, nichts umlenken, kein
  künstliches Nachlaufen des Scrollstands selbst (Dämpfung der *Szene* ist richtig, und
  zwar zeitbasiert `1-exp(-dt*k)`, nicht je Bild).
- `document.documentElement.dataset.bereit=''` setzen, sobald die erste Szene steht.
- **Tempo:** Ziel 60 B/s auf einem Laptop ohne eigene Grafikkarte und einem Telefon von
  2022. DPR höchstens 1,75 (Telefon 1,5). Ein Regler misst die Bilddauer und senkt die
  innere Auflösung; `?guete=<zahl>` hält sie fest und schaltet den Regler ab (das
  Prüfwerkzeug nutzt das). Nichts rechnen, was nicht zu sehen ist: `IntersectionObserver`,
  `visibilitychange`, und steht die Szene, steht auch die Schleife. Auf dem Telefon
  weniger (Teilchen, Schritte, Durchgänge), nicht dasselbe langsamer.
- `webglcontextlost` abfangen. Fehlt WebGL2 oder scheitert ein Shader, steht eine
  **gestaltete** stille Fassung da (Foto/SVG/CSS), kein schwarzes Loch.
- `prefers-reduced-motion`: ein stehendes, fertig ausgeleuchtetes Bild; keine Fahrten.
- Ohne JavaScript ist aller Text lesbar; der Plan verweist aufs Telefon.
- 360–1920 px ohne Überlauf. **Das Telefon ist der Hauptfall** und bekommt eine eigene
  Komposition, keine geschrumpfte. `svh`/`dvh` statt `vh`.
- Tippflächen ≥ 44×44, sichtbarer, zum Entwurf passender Fokusring, Tastatur überall,
  Sprunglink, Dialoge mit `<dialog>`. Text auf Bild: 4,5:1 an der hellsten Stelle, die
  dahinter vorkommen kann.
- `<title>`, `description`, `<html lang="de">`. Hero-Bild vorgeladen, Rest `lazy`.

## Arbeitsweise

- Du schreibst **deine eine Quelle** unter `src/`, dazu Schriften und `assets/<ordner>/`.
  Alles andere ist tabu — auch `build.sh`, `index.html`, `README.md`, fremde Quellen.
  **Kein git.** Kratzdateien nur ins eigene Unterverzeichnis des Kratzverzeichnisses.
- Bauen: `./build.sh <ordner>` (nur deinen). Der Server läuft auf 8099, nicht neu starten.
- Ansehen: `node werkzeug/blick.cjs <ordner> --aus=<kratz>/<ordner> …` — Schalter stehen im
  Kopf der Datei. Höchstens drei Browser laufen gleichzeitig, du wartest evtl. in der
  Schlange. Der Rechner hat vier Kerne und keine Grafikkarte: wenige, gezielte Aufnahmen,
  zum Probieren kleine Fenster (`--b=960x600`). Keine eigenen Browser am Werkzeug vorbei.
- Dann die Bilder **öffnen und ansehen**. Nicht: „erzeugt". Beurteile sie, als hätte sie
  jemand anders gemacht, den du nicht magst. Liste, was billig aussieht, und ändere es.
  Mindestens vier solche Durchgänge, davon zwei nur für das Telefon.
- Reihenfolge: erst der eine Moment, bis er sitzt. Dann der Rest der Seite in derselben
  Welt. Dann Telefon. Dann Rückfälle. Dann Feinschliff.

## Fertig heisst

`blick.cjs` bei 1440×900, 390×844 und 360×740 ohne ✗ und mit Überlauf 0; dazu einmal
`--reduziert`, einmal `--ohnegl`, einmal `--ohnejs` angesehen. `python3 werkzeug/pruef.py
<ordner>` sauber. Der Quelltext ist lesbar, deutsch kommentiert, wo etwas nicht
offensichtlich ist.

**Bericht**, höchstens 200 Wörter: der eine Moment · was du technisch gebaut hast · was du
nicht prüfen konntest · die schwächste Stelle deines Ergebnisses. Kein Eigenlob.
