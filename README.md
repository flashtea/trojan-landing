# Trojan Performance — einunddreißig Entwürfe

Startseiten-Entwürfe für [trojanperformance.at](https://www.trojanperformance.at/),
statisch gehostet auf GitHub Pages.

## Engere Auswahl

Fünf Entwürfe stehen zur Abstimmung: **arena**, **matrix**, **phalanx** — die drei aus
der ersten Runde — sowie **rotstift** und **puls**. Die übrigen siebzehn liegen in der
Übersicht darunter als Studien: Zwischenstände, aus denen die fünf hervorgegangen sind,
keine Kandidaten.

Arena ist der Favorit des Betreibers, Matrix seine zweite Wahl. Rotstift ist der Favorit
auf Gestalterseite und der einzige der vier, der den Schnitt bereits trägt — dieselbe
Gestaltung, ein Drittel des Textes. Er trägt seit dem 10. August 2026 auch nicht mehr das
Rot des Korrekturstifts, sondern das offizielle Blau der Livesite (`#3971b7`, im
Elementor-Kit als `--e-global-color-accent`).

`puls` ist der jüngste und mit Abstand knappste: Arenas Bühne samt Duoton und Keil,
darunter die Woche in der einfachen Form aus `rotstift`, in eigener Farbgebung. Sein
Zwang war die Bewegung — alles erscheint über die Scrollstrecke statt über einen
Zeitgeber, und ohne Skript wie unter `prefers-reduced-motion` steht die Seite vollständig
da.

## Der Schnitt

Achtzehn Entwürfe lang war reduziert worden, was man sieht — Farbe, Bild, Rahmen — und
nie, was dasteht. Gemessen trug `stele`, der ausdrücklich als „Arena radikal reduziert"
gebaut war, **mehr** Text als Arena selbst (928 gegen 788 sichtbare Wörter). Das Ergebnis
sah karg aus und las sich dicht.

Seit dem Schnitt gilt ein anderer Maßstab: Eine Angabe bleibt, wenn sie **vor** der
Entscheidung für ein Probetraining gebraucht wird. Drei Fragen darf der Besucher nicht
suchen müssen — *passt das in meine Woche*, *was kostet es*, *ist das etwas für mich*.
Alles Übrige ist gestrichen oder liegt hinter einer Bedienhandlung.

| Weg | Dahinter |
|---|---|
| HYROX als eigener Abschnitt samt acht Rennstationen | Preismatrix → eine Zahl frei, neun hinter einem Aufklapper |
| Kurskatalog als eigener Abschnitt | Kursbeschreibungen → am Wochenplan antippbar |
| Coach-Biografien, Zahlenleisten, Kurszeiten-Tabellen, Kontaktformulare | |

Der Wochenplan aus dem Buchungssystem ist dabei nach vorn gerückt: Er ist das einzige
Material, das wahr ist und sich selbst aktualisiert, und er **ist** die Kursliste.

Was der Schnitt gebracht hat, in sichtbaren Wörtern:

| Entwurf | vorher | nachher | | Entwurf | vorher | nachher |
|---|---:|---:|---|---|---:|---:|
| kern | 790 | **342** | | schrift | 1051 | **341** |
| umbra | 788 | **342** | | schirm | 105 | **113** |
| stele | 928 | **312** | | spalte | 1017 | **441** |
| logbuch | 1035 | **386** | | quer | 901 | **370** |
| protokoll | 1174 | **544** | | fluss | 1241 | **392** |
| rotstift | 1060 | **409** | | spektrum | 810 | **392** |
| satz | 645 | **272** | | grau | 1022 | **414** |
| nacht | 1174 | **554** | | wende | 1466 | **581** |

`schirm` ist der einzige, der nichts abgeben musste: seine Zwangsbedingung — alles auf
einem Bildschirm — hatte den Schnitt vorweggenommen. Er ist die empirische Untergrenze,
an der sich die übrigen messen.

**Matrix, Phalanx und Arena bleiben auf Kundenwunsch unverändert**, damit der Unterschied
sichtbar bleibt. Sie tragen deshalb weiterhin die Aussage „acht Kurse" (siehe unten).

## Erste Runde — unverändert

| | Entwurf | Charakter |
|---|---|---|
| A | [`matrix/`](matrix/) | dunkel, sachlich — Kursangebot als Streudiagramm statt Kartenliste |
| B | [`phalanx/`](phalanx/) | hell, plakativ — der Wochenplan steht im Zentrum |
| C | [`arena/`](arena/) | dunkel, filmisch — Vollbild-Bühne, dann Zahlen, Preise, Coaches, Kurse |

Aus der Abstimmung mit dem Betreiber: **Arena ist der Favorit**, Matrix die zweite Wahl.

## Zweite Runde — aus Arena entwickelt

| | Entwurf | Frage, die er beantwortet |
|---|---|---|
| D | [`stele/`](stele/) | Wie weit lässt sich reduzieren? Keine Bühne, keine Einblendungen |
| E | [`umbra/`](umbra/) | Muss das Schwarz so hart sein? Warmer Grund, Aufbau unverändert |

Umbra ist eine reine Farbstudie: sein sichtbarer Text ist **zeichengleich mit `kern`**,
damit der Vergleich nur eine Frage stellt. Bezugspunkt war früher Arena; seit dem Schnitt
ist es Kern.

## Dritte Runde — unabhängig entstanden

| | Entwurf | Charakter |
|---|---|---|
| F | [`logbuch/`](logbuch/) | Papier und Ultramarin, Inhaltsverzeichnis statt Menü |
| G | [`protokoll/`](protokoll/) | Trainingsprotokoll, Fotos als nummerierte Graustufen-Abbildungen |
| H | [`rotstift/`](rotstift/) | Papier, eine Farbe — inzwischen das offizielle Blau der Livesite |

Diese drei haben nur die Inhalte bekommen, nicht die anderen Entwürfe. Alle drei sind
unabhängig voneinander auf hellen Grund gekommen — der Befund, der zur Regel führte,
dass jeder weitere Entwurf ein eigenes Verbot bekommt.

## Vierte Runde — die Seite als Handlung

| | Entwurf | Charakter |
|---|---|---|
| I | [`satz/`](satz/) | ein Satz mit zwei änderbaren Wörtern steuert den Kursvorschlag |
| J | [`nacht/`](nacht/) | protokoll in weichem Dunkelbraun, Aufbau unverändert |

## Fünfte und sechste Runde — je eine Zwangsbedingung

| | Entwurf | Verbot bzw. Zwang |
|---|---|---|
| K | [`schrift/`](schrift/) | kein einziges Foto |
| L | [`schirm/`](schirm/) | kein Scrollen — die Entscheidung fällt auf einem Bildschirm |
| M | [`spalte/`](spalte/) | geteilt: eine Hälfte steht und reagiert auf die andere |
| N | [`quer/`](quer/) | wird geblättert, nicht gescrollt |
| O | [`fluss/`](fluss/) | keine Abschnitte, keine Kästen, keine Listen |
| P | [`spektrum/`](spektrum/) | die echten Kursfarben des Buchungssystems als Farbsystem |
| Q | [`grau/`](grau/) | kein einziger Farbwert, `r = g = b` überall |
| R | [`wende/`](wende/) | zwei Fassungen in einer Seite, Einsteiger und Fortgeschrittene |

## Siebte Runde — der Schnitt

| | Entwurf | |
|---|---|---|
| S | [`kern/`](kern/) | Arena auf das gekürzt, was vor der Entscheidung gebraucht wird |

Kern ist die Vorlage, an der der Schnitt zuerst durchgespielt wurde: gleiche Farben,
gleiche Schrift, gleiche Keile — 790 → 342 Wörter, 20 → 9 Bilder, Seitenhöhe am Desktop
von 10044 auf 4860 px.

## Achte Runde — ein fremdes Farbsystem

| | Entwurf | |
|---|---|---|
| U | [`leise/`](leise/) | Rotstift in der Palette der HybridX-Startseite |
| V | [`abstand/`](abstand/) | dieselbe Palette, aber Blau an allen 23 Stellen von `rotstift` |

Reine Farbstudien, wie `umbra` eine ist: Aufbau, Raster, Schrift und Text sind die von
`rotstift`, **zeichengleich** — alle drei zählen 409 Wörter. Beide tragen dieselbe
Palette und lesen den Auftrag verschieden:

| | Akzent | Grund |
|---|---|---|
| `leise` | an 5 Stellen | darf ins Blaue laufen |
| `abstand` | an allen 23 | gibt sein Blau her |

Das ist **kein** freies Kreuzprodukt. Blaue Schrift und blauer Grund schliessen einander
aus: die Fassung, die beides wollte, ist gebaut, gemessen und wieder verworfen worden —
siehe unten.

Übernommen sind die Werte der HybridX-Startseite (`frontend/src/styles.scss`, dort „the
quiet language") — Grund `#141417`, Tinte `#e9e5db`, gedämpft `#9b958a`, Haarlinie
`rgba(222,217,204,.12)`. Der Akzent ist dort ein Bernstein; hier bleibt es das Blau der
Livesite. Das ist die einzige Stelle, an der keiner von beiden von dort abschreibt.

**`leise`** nimmt zusätzlich die Regeln, die bei HybridX an der Palette hängen: eine
flache Fläche statt Karten, Trennung durch Haarlinie und Abstand, Hierarchie aus Grösse
und Gewicht statt aus Farbe, und **der Akzent höchstens einmal je Bildschirm**. Davon
bleiben von `rotstift`s 23 Akzentstellen fünf — die gefüllte Schaltfläche, die
eingekreiste `150 €`, das hervorgehobene „mit dir", der gewählte Wochentag, das Etikett
„Empfehlung". Der Rest steht in Grau.

**`abstand`** nimmt nur die Werte. Wo `rotstift` Blau setzt, steht Blau — alle 23 Stellen,
in derselben Rolle, samt Blaustich über dem Heldenbild. Was dort Tinte auf Papier ist,
ist hier Tinte auf Grund: der gefüllte Knopf, die Tagesüberschrift und der gewählte
Reiter kehren sich um statt zu verschwinden.

### Warum es keine dritte gibt

Zwischen den beiden stand eine Fassung, die beides wollte: `rotstift`s 23 Akzentstellen
auf `leise`s blauem Grund. Sie ist gebaut, gemessen und wieder verworfen worden, und der
Grund gehört hierher, weil er für jeden gilt, der auf dunklem Grund blau schreibt.

Kleiner blauer Text steht gut da, solange der Grund nicht selbst blau ist. `leise`s
Verlauf läuft aber bei 76 % durch `#14202f`: dort trennt die Helligkeit noch, der Farbton
kaum noch. Gemessen als Abstand in der a/b-Ebene von CIELAB:

| | Kontrast | Buntabstand |
|---|---:|---:|
| `rotstift`, dunkles Blau auf Papier | 4,36:1 | 46,3 |
| dunkler Grund, neutral | 6,60:1 | 34,8 |
| dunkler Grund, im blauen Band | 5,82:1 | **25,2** |
| `abstand`, gedämpftes Band | **6,26:1** | 30,6 |

Der Befund: kleiner blauer Text steht auf dunklem Grund in der **Helligkeit** überall
besser da als auf `rotstift`s Papier, dessen `#3971b7` die 4,5:1 für kleinen Text nirgends
erreicht. Im **Farbton** überall schlechter, weil dunkles Blau auf Creme zweimal trennt
und helles Blau auf Dunkel nur einmal. Das blaue Band war ohnehin zu stark: HybridX'
Verlauf weicht in der Mitte um `+17,+4,-6` vom Grundton ab, `leise`s um `+0,+12,+24` —
knapp die Hälfte mehr, als das Vorbild sich nimmt. `#161a22` bringt ihn auf dessen Mass
zurück, und beide Zahlen steigen mit, weil beide dasselbe Problem hatten.

Daraus die Regel: **blaue Schrift und blauer Grund schliessen einander aus.** `leise` kann
sich seinen blauen Grund leisten, gerade weil dort kein kleiner blauer Text steht;
`abstand` kann es nicht. Die Kombination, die beides wollte, hat beides verschlechtert —
und mit Blau an 23 Stellen hört die eingekreiste `150 €` ausserdem auf, ein Ereignis zu
sein.

Drei Werte weichen in beiden bewusst ab; die Gründe stehen im Quelltext:

| | |
|---|---|
| Akzent `#6a9edc` statt `#3971b7` | Die offizielle Farbe kommt auf diesem Grund auf 3,69:1. Aufgehellt ist nur der Hellwert (47 % → 64 %), Farbton und Sättigung bleiben — 6,60:1 gegen den Grund, 6,80:1 für den Text auf gefüllter Fläche. `--akzent-tief` führt den amtlichen Wert weiter mit. |
| zwei Graustufen statt drei | HybridX' drittes Grau (`#5c5850`) käme hier auf 2,60:1, im blausten Band des Verlaufs auf 2,32:1. Rotstifts Grau lag auf Papier bei 4,95:1. |
| Wandbild dunkler | Weisse Kreide auf hellem Putz — bei rotstifts Werten ein 1440 px breites Weissband über dem Fuss. |

In `leise` fällt zusätzlich der Blaustich über dem Heldenbild weg: er war eine
Farbentscheidung, und unter „einmal je Bildschirm" hat die Farbe dort nur eine Aufgabe.
`abstand` führt ihn weiter, mit `rotstift`s eigener Deckkraft `.26`. Kurzzeitig stand
hier `.45`, mit der Begründung, die Tönung verschwinde auf dunklem Grund — nachgemessen
stimmt das nicht. Gemittelt über die Bildfläche ergibt dieselbe `.26` hier eine
Buntheit von `C* 7,0`, auf `rotstift`s Papier `7,1`; die Helligkeit des Fotos ist an
der Stelle fast dieselbe (`L* 17,6` gegen `19,9`). Es gab nichts zu kompensieren, und
`.45` lief auf das 1,7-fache von `rotstift`s Farbe hinaus.

Eine Sache liess sich in keinem von beiden übernehmen, sondern musste umgebaut werden. HybridX' feste
Möblierung ist ein Schleier in Grundfarbe — dort sind das freistehende Kärtchen von rund
hundert Pixeln, und dass sie ein paar Stufen neben dem Grund liegen, sieht niemand.
Rotstifts Leiste läuft über die volle Breite: derselbe Schleier stand am rechten Rand
gemessen auf `20,20,23`, während die Seite daneben auf `25,25,27` lag und im blausten
Band auf `25,29,38`. Genau die zweite Fläche, die Regel 1 verbietet. Die Leiste trägt
deshalb keinen eigenen Ton mehr, sondern denselben Verlauf, zurückgeschoben um die
eigene Scrollhöhe — an ihrer Stelle zeigt sie den Himmel, den sie verdeckt. Über der
Kante bleibt jetzt höchstens eine Stufe Unterschied, am Desktop wie am Telefon. Das Korn
liegt dafür über der Leiste statt darunter.

## Elfte Runde — Scheibe II

Zur zehnten Runde hieß es: `kurse` und `kante` sind schwächer als die alten Entwürfe, `wandbild`
ist brauchbar, `rotstift` bleibt der stärkere helle Entwurf. `scheibe` ist der einzige eigenständige,
liegt aber weit weg von Trojan. [`scheibe-ii/`](scheibe-ii/) verbindet deshalb beides: die Idee von
`scheibe`, die Marke und die Klarheit von `rotstift`.

Die Regel dahinter: Die Scheibe hat in jedem Abschnitt eine Aufgabe, sonst fliegt sie raus.

| Abschnitt | Aufgabe der Scheibe |
|---|---|
| Auftakt | Namensschild: Wortmarke und Monogramm als Relief |
| Woche | rollt auf den gewählten Tag |
| Preis | eine Scheibe ist eine Einheit pro Woche: 2×, 3× oder 6× ändert Stapel und Preis |
| Coaches | steht hinter den vieren |
| Probetraining | die Stange ist leer, dann geht die erste Scheibe drauf |

- Nur Schwarz, Papierweiß und `#3971b7`. Die Regeln der zehnten Runde gelten weiter, bis auf eine:
  Zwischen den Abschnitten fährt die Scheibe durchs Bild und verdeckt dabei kurz Text. Sobald ein
  Abschnitt steht, liegt der Text frei.
- Die 3D-Technik stammt aus `src/trojan-W-scheibe.src.html`, die Quelle ist eigenständig.
- `assets/scheibe-ii/still-*.webp` sind Standbilder für reduzierte Bewegung, fehlendes WebGL und
  fehlendes JavaScript. Wer Material, Licht oder `ring.webp` ändert, muss sie neu rendern.

## Zehnte Runde — zurück zur Marke

**`kurse` und `kante` sind zurückgelegt.** Sie bleiben zum Vergleich erreichbar.

Die neunte Runde ist beim Auftraggeber durchgefallen: überladen, man erkannte nicht, worum
es geht, und ein Teil lag neben der Marke. Drei neue Entwürfe sind die Antwort, `scheibe`
bleibt vorerst.

| Entwurf | Grund | Idee |
|---|---|---|
| [`kurse/`](kurse/) | Schwarz | Die Kurse als Hauptsache: großes Foto, ein Satz, nächster Termin |
| [`kante/`](kante/) | Blau | Trojan-Blau und die Schräge des Logos (155 breit auf 265 hoch) |
| [`wandbild/`](wandbild/) | Weiß | Das echte Wandbild der Halle als Titelbild, sonst nur Schwarzweiß |

Regeln dieser Runde:

1. Im ersten Bild steht in einfachen Worten, was es ist, wo es ist und was der Einstieg kostet.
2. Nur Schwarz, Weiß und `#3971b7`. Fotos werden nicht eingefärbt oder abgedunkelt.
3. Hinter und durch Text bewegt sich nichts. Eine kurze Bewegung beim Laden, kein gekapertes Scrollen.
4. Fließtext ab 18 px, Nebentext ab 16 px (nur die Daten in der Tagesleiste am Handy: 14,5 px), Kontrast mindestens 4,9 : 1.

Geprüft wurde auch blind, mit KI-Prüfern ohne Vorwissen, nicht mit echten Besuchern: Sie sahen
nur den ersten Bildschirm und sollten sagen, worum es geht. Ein erster Stand von `wandbild` mit freigestellter Athletin und gemaltem
Strich fiel dabei durch („aufgeklebt") und wurde durch das echte Wandbild ersetzt.

Die größeren Fotos in `assets/zehn/` stammen von trojanperformance.at.

## Neunte Runde — neun, die weiter gehen

**Zurückgelegt bis auf `scheibe`.** Die Seiten bleiben zum Vergleich erreichbar.

Die fünf aus der engeren Auswahl, weitergebaut mit Tiefe, Material und Licht in Echtzeit,
und vier neue. Die Originale stehen unverändert daneben. Alle neun sind nach dem Schnitt
gebaut (`werkzeug/schnitt.md`).

| Entwurf | aus | Idee |
|---|---|---|
| [`arena-ii/`](arena-ii/) | Arena | Das Foto wird ein Raum, das Hallenlicht geht Bank für Bank an |
| [`matrix-ii/`](matrix-ii/) | Matrix | Eine Wand aus Stahlstiften, aus der sich Athleten drücken |
| [`phalanx-ii/`](phalanx-ii/) | Phalanx | Eine Plakatwand aus drehenden Lamellen |
| [`rotstift-ii/`](rotstift-ii/) | Rotstift | Eine einzige Linie zeichnet die ganze Seite |
| [`puls-ii/`](puls-ii/) | Puls | Eine fallende Hantel, deren Stoßwelle durch Bild und Schrift läuft |
| [`scheibe/`](scheibe/) | neu | Hantelscheiben als Räume in den Wettkampffarben |
| [`horizont/`](horizont/) | neu | Ein Tag über dem See, mit der Kontur der Karawanken aus Höhendaten |
| [`kreide/`](kreide/) | neu | Athleten verdichten sich aus Magnesiastaub |
| [`amphora/`](amphora/) | neu | Das Gym auf einer griechischen Vase, die sich zur Seite abrollt |

Der Wochenplan zeigt hier sieben Tage ab dem nächsten Kurs, damit er in Ferienwochen
nicht leer steht. Jeder Entwurf hat eine lesbare Fassung ohne WebGL, ohne Skript und
unter `prefers-reduced-motion`. `?guete=<0.4–1>` hält die Bildqualität fest.

Gemessen wurde nur mit Software-Grafik. **Nicht geprüft:** Bildrate und Wärme auf echten
Geräten, Safari und Firefox, Vorleseprogramme, der Ton in `puls-ii`.

Bildtiefen und Freisteller liegen in `assets/tiefe/` und `assets/frei/`, Schriftlizenzen in
`assets/fonts/LIZENZEN.md`. Gemeinsame Regeln und Prüfwerkzeuge: `werkzeug/buehne.md`,
`werkzeug/blick.cjs`, `werkzeug/pruef.py`.

## Bauen

```bash
./build.sh
```

Ersetzt in `src/*.src.html` die Bildplatzhalter (`__LOGO__`, `__MONOA__`, `__PH_XXX__`)
durch Pfade nach `assets/`, erzeugt fehlende WebP-Zwillinge und schreibt das Ergebnis in
das Verzeichnis der jeweiligen Variante. Fehlt ein Bild oder bleibt ein Platzhalter
stehen, bricht der Build ab.

Bearbeitet wird immer `src/`, nie die generierten `index.html`.

Lokal ansehen:

```bash
python3 -m http.server 8099 --bind 127.0.0.1
```

## Aufbau

```
src/          Quellen mit Platzhaltern — hier wird editiert
assets/       Fotos und Logo von trojanperformance.at, Vorschaubilder
build.sh      Platzhalter -> Pfade, WebP-Zwillinge
index.html    Übersicht: Scheibe II oben, dann Scheibe und Wandbild, fünf Entwürfe gross, siebzehn Studien, Zurückgelegtes unten
```

`index.html` wird **nicht** von `build.sh` erzeugt und ist von Hand zu pflegen. Kommt ein
Entwurf dazu oder wechselt einer die Gruppe, gehört er dort eingetragen.

Jeder Entwurf ist eine einzelne HTML-Datei mit eingebettetem CSS und JS. Keine
Build-Kette, kein Framework. Die Schriften (Archivo, Archivo Black, IBM Plex Mono)
liegen unter `assets/fonts/` und werden vom eigenen Host geladen.

## Wortlaut, durchgesehen am 25.12.2026

Alle Seiten sind auf Formeln durchgesehen, die nach Textautomat klingen. Die meisten kamen
aus Kurzformen in `werkzeug/inhalt.md`, die wörtlich übernommen wurden, allen voran „er
sagt nicht nur an" auf 24 Seiten. Die Regeln stehen jetzt in `inhalt.md` unter „Wortwahl",
`werkzeug/pruef.py` meldet Rückfälle. Drei Stellen sind bewusst offen:

- **Matrix, Phalanx und Arena** sind auch im Wortlaut unverändert (Kundenwunsch).
- **Rotstift II** schreibt „mehr nicht." als gezeichnete Handschrift, der Text ist Teil der Linie.
- **Kurstexte:** „nicht willkürlich kombiniert, sondern …" bei Performance ist gekürzt auf
  „aufgebaut nach einem langfristigen Plan". Das Gym muss die Kurstexte noch freigeben.

Dabei berichtigt: In `wende`, `schirm` und `spalte` fehlte im Telefon-Link eine Ziffer.

## Offene Punkte

- **„Acht Kurse" stimmt nicht.** Die Buchungsschnittstelle liefert in vier geprüften
  Wochen (10.8., 17.8., 24.8., 31.8.2026) durchgehend einen neunten regelmäßigen Kurs:
  *Fenja Power Yoga*, sonntags. Dazu Einzeltermine (*deadly dozen im Europapark*,
  *Kriso Farewell TeamWOD*) und ein *Firmentraining*-Slot. Aus allen geschnittenen
  Entwürfen ist die Zahl entfernt statt korrigiert — „neun" wäre geraten. **Matrix,
  Phalanx und Arena tragen sie weiter**, weil sie auf Kundenwunsch unverändert bleiben.
  Zu klären: Ist Power Yoga ein eigener Kurs, eine Fremdanmietung, oder gehört er nicht
  in die Gruppe „Kurse"?
- „Sechs Tage" ist überall auf **sieben** korrigiert. Die Belege haben sich verschoben:
  der Sonntagstermin ist inzwischen Power Yoga, nicht mehr *Mama reloaded*. Die Aussage
  bleibt richtig, die Begründung ist eine andere.
- Die Kraft-/Ausdauer-/Technik-Werte der Kurse waren **erfunden** und sind mit dem
  Schnitt aus allen Entwürfen verschwunden. Falls sie zurückkommen sollen, müssen sie
  vom Betreiber kommen.
- **Nicht jede Einheit dauert 75 Minuten.** In vier geprüften Wochen (10.8.–6.9.2026)
  dauern 81 von 97 Terminen 75 Minuten, *Mama reloaded* 45 und *Fenja Power Yoga* 60.
  Der Auftraggeber ordnet die beiden Ausnahmen als Fremdkurse ein; `rotstift` nennt
  deshalb die 75 Minuten ohne Einschränkung. Der Wochenplan weist jede Dauer einzeln
  aus. Zu bestätigen, sobald der Inhaber zu Power Yoga Stellung nimmt.
- Die Beschreibung von *Mama reloaded* ist **Platzhalter**.
- **Kontrast der neuen Akzentfarbe in `rotstift`.** Der Entwurf trägt jetzt statt des
  Korrekturstift-Rots das offizielle Blau der Livesite (`#3971b7`, im Elementor-Kit als
  `--e-global-color-accent`). Auf dem Papierton kommt es auf **4,36:1** — knapp unter
  den 4,5:1, die für kleinen Text gefordert sind; das Rot lag bei 4,87:1. Betroffen sind
  nur die kleinen Mono-Zeilen, nicht die grossen. Zu klären: offizielle Farbe unverändert
  lassen oder für kleinen Text abdunkeln. `leise` beantwortet dieselbe Frage für dunklen
  Grund in die andere Richtung — Farbton und Sättigung bleiben, nur der Hellwert wandert.
  Dieselbe Rechnung liesse sich auf dem Papier von `rotstift` anwenden.
- Der Zusatz „Und wenn drei nicht gehen: zwei gehen auch." ist auf Kundenwunsch aus
  allen Entwürfen entfernt.
- Auf der Live-Seite stehen die Open-Gym-Zeiten an zwei Stellen unterschiedlich
  (22:00 bzw. 21:00, Samstag 06:00–21:00 bzw. 08:00–11:00). Ungeklärt. Alle neun Entwürfe
  der neunten Runde nennen 06:00–22:00; bei `horizont` hängen auch Anfang und Ende der
  Seite daran („Um sechs ist es noch dunkel", „Um zehn geht das Licht aus").
- Offen bleiben Kundenstimmen und was als triftiger Grund für eine Vertragsübertragung
  gilt.
- Vor einem echten Livegang jede Zahl gegen die Angaben des Kunden prüfen.

## Rechte

Fotos, Logo, Preise und Inhalte gehören Trojan Performance. Dieses Repository ist ein
Entwurfsstand zur Abstimmung, keine Veröffentlichung — die Seiten tragen `noindex`.
