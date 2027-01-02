# Amedina – Die Sieben Türme

## Charge 11 · Boss-Zauber, Sigille, Status und Formfähigkeiten

<img src="sigill-kristall.png" width="48" alt="Kristall"> <img src="sigill-natur.png" width="48" alt="Natur"> <img src="sigill-blitz.png" width="48" alt="Blitz"> <img src="sigill-wasser.png" width="48" alt="Wasser"> <img src="sigill-sand.png" width="48" alt="Sand"> <img src="sigill-licht.png" width="48" alt="Licht"> <img src="sigill-wind.png" width="48" alt="Wind">

Die Lieferung enthält **24 transparente PNG-Dateien** und **17 GIF-Vorschauen**. Alle PNGs verwenden RGBA mit 8 Bit je Kanal. Die Animationen liegen jeweils in einer einzelnen Zeile ohne Zwischenräume. Der Ursprung der Bildkoordinaten ist links oben.

| Format | Verwendung | Anzahl | PNG in px | Raster und Wiedergabe |
|---|---|---:|---|---|
| E2 | Boss-Zauber | 8 | 1280 × 160 | 8 Bilder à 160 × 160, einmal |
| S1 | Element-Sigille | 7 | 128 × 128 | Einzelbild |
| O1 | Status auf einer Einheit | 3 | 768 × 96 | 8 Bilder à 96 × 96, Endlosschleife |
| E2 | Formfähigkeiten | 6 | 1280 × 160 | 8 Bilder à 160 × 160, einmal |

### Wiedergabe

- Für ein Bild mit Index *i* von 0 bis 7 beginnt der Ausschnitt bei *x = i × Zellbreite* und *y = 0*. Die Größe des Ausschnitts bleibt konstant. Beim Vergrößern bleiben die Pixel mit Nearest Neighbor scharf.
- **E2** am Zielpunkt mit der Zellmitte (80, 80) ausrichten. Nach Bild 7 ausblenden. Die GIFs zeigen einen Durchlauf mit 120 ms pro Bild bei 480 × 480 px.
- **O1** mit der Zellmitte (48, 48) an der visuellen Mitte des Einheitensprites ausrichten. Nach Bild 7 folgt direkt Bild 0. Die GIFs wiederholen sich mit 110 ms pro Bild bei 288 × 288 px.
- Die GIFs zeigen die exportierten Zellen dreifach vergrößert auf einheitlichem Grau (#808080). Die Zeitwerte dienen der Vorschau. Die PNG-Sheets enthalten die transparenten Spieldaten.

## A · Boss-Zauber

| Zauber und Boss | E2 · PNG und Bildfolge | GIF · ein Durchlauf |
|---|---|---|
| **Glyphenwechsel**<br>Schatten-Sphinx · 2-10 | [zauber-glyphenwechsel.png](zauber-glyphenwechsel.png)<br><img src="zauber-glyphenwechsel.png" width="330" alt="Glyphenwechsel in acht Bildern"> | [preview-zauber-glyphenwechsel.gif](preview-zauber-glyphenwechsel.gif) |
| **Sandsturm auf der Lane**<br>Schatten-Sphinx · 2-10 | [zauber-sandsturm-lane.png](zauber-sandsturm-lane.png)<br><img src="zauber-sandsturm-lane.png" width="330" alt="Sandsturm auf der Lane in acht Bildern"> | [preview-zauber-sandsturm-lane.gif](preview-zauber-sandsturm-lane.gif) |
| **Strudel-Stoß**<br>Tidenriese · 3-10 | [zauber-strudel-stoss.png](zauber-strudel-stoss.png)<br><img src="zauber-strudel-stoss.png" width="330" alt="Strudel-Stoß in acht Bildern"> | [preview-zauber-strudel-stoss.gif](preview-zauber-strudel-stoss.gif) |
| **Spiegelung**<br>Tidenriese · 3-10 | [zauber-spiegelung.png](zauber-spiegelung.png)<br><img src="zauber-spiegelung.png" width="330" alt="Spiegelung in acht Bildern"> | [preview-zauber-spiegelung.gif](preview-zauber-spiegelung.gif) |
| **Feder-Salve**<br>Himmelsleviathan · 5-10 | [zauber-feder-salve.png](zauber-feder-salve.png)<br><img src="zauber-feder-salve.png" width="330" alt="Feder-Salve in acht Bildern"> | [preview-zauber-feder-salve.gif](preview-zauber-feder-salve.gif) |
| **Zeit-Rücklauf**<br>Schatten-Ich · 6-10 | [zauber-zeit-ruecklauf.png](zauber-zeit-ruecklauf.png)<br><img src="zauber-zeit-ruecklauf.png" width="330" alt="Zeit-Rücklauf in acht Bildern"> | [preview-zauber-zeit-ruecklauf.gif](preview-zauber-zeit-ruecklauf.gif) |
| **Grauer Schlag**<br>Namenloser Ritter · 7-10 | [zauber-grauer-schlag.png](zauber-grauer-schlag.png)<br><img src="zauber-grauer-schlag.png" width="330" alt="Grauer Schlag in acht Bildern"> | [preview-zauber-grauer-schlag.gif](preview-zauber-grauer-schlag.gif) |
| **Graue Phase**<br>Namenloser Ritter · 7-10 | [zauber-graue-phase.png](zauber-graue-phase.png)<br><img src="zauber-graue-phase.png" width="330" alt="Graue Phase in acht Bildern"> | [preview-zauber-graue-phase.gif](preview-zauber-graue-phase.gif) |

**Schatten-Sphinx.** Beim Glyphenwechsel rotieren die sieben Elementmotive als Goldreliefs und rasten mit einem Lichtimpuls ein. Für die Anzeige des aktuell gewählten Elements stehen die farbigen Sigille aus Teil B bereit. Der Sandsturm breitet sich quer über die Lane aus und wird an den Seiten transparent.

**Tidenriese.** Der Strudel-Stoß bewegt sich im Sheet nach links. Für eine entgegengesetzte Stoßrichtung kann das Spiel das Bild horizontal spiegeln. Die Spiegelung zerplatzt in Tropfen und Nebel. Der Gezeiten-Sog in Teil D bleibt am Zielpunkt und zieht das Wasser nach innen.

**Himmelsleviathan und Schatten-Ich.** Die Schattenfedern treffen schräg von rechts oben ein. Beim Zeit-Rücklauf bewegen sich die beiden Zeiger in entgegengesetzte Richtungen.

**Namenloser Ritter.** Der Schlag öffnet einen diagonalen Riss. Die Phase erzeugt eine nach außen laufende Welle. Beide Effekte einschließlich ihrer Leuchtkanten verwenden ausschließlich Graustufen. Die Entsättigung der Einheiten unter der Welle übernimmt das Spiel.

## B · Element-Sigille

Die Symbole sind hier in der Prüfgröße von 48 × 48 px abgebildet. Der Dateilink öffnet das Original.

| Vorschau | Element | Motiv | S1 · 128 × 128 px |
|---|---|---|---|
| <img src="sigill-kristall.png" width="48" alt="Kristall"> | Kristall | Splitter mit Prismenrand | [sigill-kristall.png](sigill-kristall.png) |
| <img src="sigill-natur.png" width="48" alt="Natur"> | Natur | Blatt | [sigill-natur.png](sigill-natur.png) |
| <img src="sigill-blitz.png" width="48" alt="Blitz"> | Blitz | Gezackter Blitz | [sigill-blitz.png](sigill-blitz.png) |
| <img src="sigill-wasser.png" width="48" alt="Wasser"> | Wasser | Tropfen mit Welle | [sigill-wasser.png](sigill-wasser.png) |
| <img src="sigill-sand.png" width="48" alt="Sand"> | Sand | Sonne mit acht Strahlen | [sigill-sand.png](sigill-sand.png) |
| <img src="sigill-licht.png" width="48" alt="Licht"> | Licht | Goldene Uhr | [sigill-licht.png](sigill-licht.png) |
| <img src="sigill-wind.png" width="48" alt="Wind"> | Wind | Feder mit Luftwirbel | [sigill-wind.png](sigill-wind.png) |

## C · Status auf Einheiten

| Vorschau | Zustand | O1 · 768 × 96 px und GIF |
|---|---|---|
| <img src="preview-overlay-gift.gif" width="96" alt="Vergiftet"> | **Vergiftet**<br>Grün-violette Blasen steigen an den Seiten auf. | [overlay-gift.png](overlay-gift.png)<br>[preview-overlay-gift.gif](preview-overlay-gift.gif) |
| <img src="preview-overlay-nass.gif" width="96" alt="Nass / Durchnässt"> | **Nass / Durchnässt**<br>Tropfen fallen in eine glitzernde Pfütze. | [overlay-nass.png](overlay-nass.png)<br>[preview-overlay-nass.gif](preview-overlay-nass.gif) |
| <img src="preview-overlay-blendung.gif" width="96" alt="Geblendet"> | **Geblendet**<br>Lichtstern mit wandernden Blendflecken über dem Kopf. | [overlay-blendung.png](overlay-blendung.png)<br>[preview-overlay-blendung.gif](preview-overlay-blendung.gif) |

## D · Formfähigkeiten

| Fähigkeit | E2 · PNG und Bildfolge | GIF · ein Durchlauf |
|---|---|---|
| **Sonnenbeben**<br>Sonnensphinx-Form · Staubring und Erdspalten breiten sich aus. | [zauber-sonnenbeben.png](zauber-sonnenbeben.png)<br><img src="zauber-sonnenbeben.png" width="330" alt="Sonnenbeben in acht Bildern"> | [preview-zauber-sonnenbeben.gif](preview-zauber-sonnenbeben.gif) |
| **Gezeiten-Sog**<br>Tidenriese-Form · Wasser und Schaum ziehen sich zur Mitte zusammen. | [zauber-gezeiten-sog.png](zauber-gezeiten-sog.png)<br><img src="zauber-gezeiten-sog.png" width="330" alt="Gezeiten-Sog in acht Bildern"> | [preview-zauber-gezeiten-sog.gif](preview-zauber-gezeiten-sog.gif) |
| **Kristallnova**<br>Prismensplitter fliegen aus dem berstenden Kristall. | [zauber-kristallnova.png](zauber-kristallnova.png)<br><img src="zauber-kristallnova.png" width="330" alt="Kristallnova in acht Bildern"> | [preview-zauber-kristallnova.gif](preview-zauber-kristallnova.gif) |
| **Klang-Resonanz**<br>Klangkristall · Farbige Klangringe breiten sich aus. | [zauber-klang.png](zauber-klang.png)<br><img src="zauber-klang.png" width="330" alt="Klang-Resonanz in acht Bildern"> | [preview-zauber-klang.gif](preview-zauber-klang.gif) |
| **Brüchig**<br>Glasartige Risse verzweigen sich über dem Ziel. | [zauber-bruechig.png](zauber-bruechig.png)<br><img src="zauber-bruechig.png" width="330" alt="Brüchig in acht Bildern"> | [preview-zauber-bruechig.gif](preview-zauber-bruechig.gif) |
| **Beschwörung**<br>Beim Rufen einer Einheit steigen weiße Funken aus dem Bodenkreis auf. | [zauber-beschwoerung.png](zauber-beschwoerung.png)<br><img src="zauber-beschwoerung.png" width="330" alt="Beschwörung in acht Bildern"> | [preview-zauber-beschwoerung.gif](preview-zauber-beschwoerung.gif) |

## Selbstprüfung

- **Dateien und Raster.** Alle 24 PNGs wurden nach dem Export erneut eingelesen. Maße, RGB-Farbkanäle, Alphakanal und transparente Außenränder wurden kontrolliert. Alle 136 Animationszellen sind belegt. Jedes der 17 Sheets enthält acht unterschiedliche Bilder.
- **Graustufen.** Bei Grauem Schlag und Grauer Phase stimmen Rot-, Grün- und Blauwert für jeden Pixel aller 16 Einzelbilder überein. Das gilt auch für die beiden GIFs.
- **Freie Mitte.** Bei allen 24 Statusbildern bleibt ein Kreis mit 16 px Radius um die geometrische Zellmitte vollständig transparent. Der Übergang vom letzten zum ersten Bild wurde mit den übrigen Bildwechseln verglichen. Eine weitere berechnete Phase nach Bild 7 stimmt bei jeder Schleife pixelgenau mit Bild 0 überein.
- **Vorschauen.** Alle 136 GIF-Bilder wurden dekodiert und mit den auf Grau gesetzten PNG-Zellen verglichen. Bildfolge, dreifacher Pixelmaßstab, Zeitabstände und Wiederholungsmodus stimmen. Die begrenzte GIF-Palette kann kleine Farbabweichungen erzeugen.
- **Sichtprüfung.** Alle sieben Sigille wurden bei 48 × 48 px auf hellem und dunklem Grund geprüft. Die Animationen wurden auf hellen und dunklen Ausschnitten der Lane angesehen. Für die Statusanzeigen diente der vorhandene Zeitläufer als Größenvergleich.

Geprüft wurden die exportierten Grafiken. Die Einbindung und der Test im laufenden Bosskampf stehen aus.
