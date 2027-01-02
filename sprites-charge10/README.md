# Amedina – Die Sieben Türme

## Charge 10 · Bauplätze, Zauber und Statusanzeigen

**38 transparente PNGs und 15 GIF-Vorschauen.** Die sieben Sockel und zwei Sockel-Overlays sind Einzelbilder. Die übrigen 29 PNGs enthalten jeweils eine horizontale Reihe mit acht Bildern.

<img src="sockel-dschungel.png" width="103" alt="Dschungel · Ixaluna"> <img src="sockel-wueste.png" width="103" alt="Wüste · Qir’Zahara"> <img src="sockel-kueste.png" width="103" alt="Küste · Azurmeer"> <img src="sockel-schnee.png" width="103" alt="Schneebirge · Veyrkholt"> <img src="sockel-himmel.png" width="103" alt="Himmelsinseln"> <img src="sockel-stadt.png" width="103" alt="Stadt · Valdoria"> <img src="sockel-grau.png" width="103" alt="Grau · Castrum">

| Format | Dateien | PNG in px | Zelle in px | Wiedergabe |
|---|---:|---:|---:|---|
| A · Bauplatz | 9 | 256 × 256 | 256 × 256 | Einzelbild |
| E1 · Projektil | 7 | 768 × 96 | 96 × 96 | Schleife, Flug nach rechts |
| E2 · Einschlag | 7 | 1280 × 160 | 160 × 160 | Ein Durchlauf |
| E2 · Zauber | 7 | 1280 × 160 | 160 × 160 | Ein Durchlauf |
| O1 · Einheitenstatus | 8 | 768 × 96 | 96 × 96 | Schleife, solange der Status aktiv ist |

Alle PNGs sind RGBA mit 8 Bit je Kanal. Der Ursprung liegt links oben. Die Zellen schließen ohne Abstand aneinander an. Bild *i* beginnt bei *x = i × Zellbreite*, *y = 0* für *i = 0…7*. Bei Schleifen folgt auf Bild 7 direkt Bild 0. Bei E2 endet die Darstellung nach Bild 7. Für scharfe Pixel beim Vergrößern die nächstgelegene Texel-Farbe verwenden (Nearest Neighbor).

## A · Bauplätze

Sockel und Markierung deckungsgleich mit identischem Maßstab zeichnen. Der empfohlene Standpunkt in der Mitte der oberen Steinfläche liegt etwa bei **(128, 107)**. Der sichtbare Gesamtumriss eines Sockels ist einschließlich Schmuck 202 bis 208 px breit. Die beiden Markierungen dürfen seitlich über den Stein hinausragen.

| Biom oder Zustand | PNG · 256 × 256 | Erkennungsmerkmale |
|---|---|---|
| Dschungel · Ixaluna | [sockel-dschungel.png](sockel-dschungel.png) | Lianen, Moos und kleine Blüten |
| Wüste · Qir’Zahara | [sockel-wueste.png](sockel-wueste.png) | Sandstein, Sonnenglyphen und Sand |
| Küste · Azurmeer | [sockel-kueste.png](sockel-kueste.png) | Muscheln, Korallen und feuchter Fels |
| Schneebirge · Veyrkholt | [sockel-schnee.png](sockel-schnee.png) | Dunkler Stein mit Schnee und Eis |
| Himmelsinseln | [sockel-himmel.png](sockel-himmel.png) | Wolkenmarmor mit Goldrand und schwebenden Splittern |
| Stadt · Valdoria | [sockel-stadt.png](sockel-stadt.png) | Barocke Fassung in Dunkelblau und Gold |
| Grau · Castrum | [sockel-grau.png](sockel-grau.png) | Rissiger Stein in reinen Graustufen |
| Auswahl · goldener Runenring | [overlay-sockel-auswahl.png](overlay-sockel-auswahl.png) | Freie Mitte, Lichtsaum und Runen |
| Versiegelt · Schattenranken und Risse | [overlay-sockel-versiegelt.png](overlay-sockel-versiegelt.png) | Halbtransparente Dornen und Risse |

<img src="overlay-sockel-auswahl.png" width="150" alt="Auswahl · goldener Runenring"> <img src="overlay-sockel-versiegelt.png" width="150" alt="Versiegelt · Schattenranken und Risse">

## B · Elementeffekte

Projektile mit der Spitze nach rechts ausrichten. Einschläge und Zauber verwenden **(80, 80)** als Zellmitte. Der Bildausschnitt bleibt während des gesamten Ablaufs fest. Die Lichtkanten und der farbige Schein sind Teil des PNGs.

### Projektile und Einschläge

| Element | E1 · 768 × 96 | E2 · 1280 × 160 |
|---|---|---|
| **Kristall**<br>Prismensplitter | [projektil-kristall.png](projektil-kristall.png)<br><img src="projektil-kristall.png" width="302" alt="Kristall · Flug"> | [einschlag-kristall.png](einschlag-kristall.png)<br><img src="einschlag-kristall.png" width="302" alt="Kristall · Treffer"> |
| **Natur**<br>Dorn und Blätter | [projektil-natur.png](projektil-natur.png)<br><img src="projektil-natur.png" width="302" alt="Natur · Flug"> | [einschlag-natur.png](einschlag-natur.png)<br><img src="einschlag-natur.png" width="302" alt="Natur · Treffer"> |
| **Blitz**<br>Violette Entladung | [projektil-blitz.png](projektil-blitz.png)<br><img src="projektil-blitz.png" width="302" alt="Blitz · Flug"> | [einschlag-blitz.png](einschlag-blitz.png)<br><img src="einschlag-blitz.png" width="302" alt="Blitz · Treffer"> |
| **Wasser**<br>Blase und Spritzer | [projektil-wasser.png](projektil-wasser.png)<br><img src="projektil-wasser.png" width="302" alt="Wasser · Flug"> | [einschlag-wasser.png](einschlag-wasser.png)<br><img src="einschlag-wasser.png" width="302" alt="Wasser · Treffer"> |
| **Sand / Sonne**<br>Sandwirbel und Fontäne | [projektil-sand.png](projektil-sand.png)<br><img src="projektil-sand.png" width="302" alt="Sand / Sonne · Flug"> | [einschlag-sand.png](einschlag-sand.png)<br><img src="einschlag-sand.png" width="302" alt="Sand / Sonne · Treffer"> |
| **Licht / Zeit**<br>Goldstrahl und Lichtblitz | [projektil-licht.png](projektil-licht.png)<br><img src="projektil-licht.png" width="302" alt="Licht / Zeit · Flug"> | [einschlag-licht.png](einschlag-licht.png)<br><img src="einschlag-licht.png" width="302" alt="Licht / Zeit · Treffer"> |
| **Wind / Wolken**<br>Sichel und Windring | [projektil-wind.png](projektil-wind.png)<br><img src="projektil-wind.png" width="302" alt="Wind / Wolken · Flug"> | [einschlag-wind.png](einschlag-wind.png)<br><img src="einschlag-wind.png" width="302" alt="Wind / Wolken · Treffer"> |

### Gewirkte Zauber

Die GIFs zeigen je **einen Durchlauf** mit acht Bildern zu 120 ms auf neutralem Grau. Die Vorschau ist dreifach vergrößert (480 × 480 px). Zum Wiederholen das GIF erneut öffnen.

| Zauber | E2 · 1280 × 160 | Ablauf als GIF |
|---|---|---|
| **Wurzelfessel**<br>Ranken wachsen aus dem Boden und schließen sich. | [zauber-wurzelfessel.png](zauber-wurzelfessel.png)<br><img src="zauber-wurzelfessel.png" width="350" alt="Wurzelfessel · Einzelbilder"> | [preview-zauber-wurzelfessel.gif](preview-zauber-wurzelfessel.gif) |
| **Blitzschlag**<br>Die Entladung trifft von oben und verzweigt sich. | [zauber-blitzschlag.png](zauber-blitzschlag.png)<br><img src="zauber-blitzschlag.png" width="350" alt="Blitzschlag · Einzelbilder"> | [preview-zauber-blitzschlag.gif](preview-zauber-blitzschlag.gif) |
| **Flutwelle**<br>Der Kamm rollt von links nach rechts und bricht. | [zauber-flutwelle.png](zauber-flutwelle.png)<br><img src="zauber-flutwelle.png" width="350" alt="Flutwelle · Einzelbilder"> | [preview-zauber-flutwelle.gif](preview-zauber-flutwelle.gif) |
| **Sandsturm**<br>Der Trichter wächst, nimmt Sand auf und fällt zusammen. | [zauber-sandsturm.png](zauber-sandsturm.png)<br><img src="zauber-sandsturm.png" width="350" alt="Sandsturm · Einzelbilder"> | [preview-zauber-sandsturm.gif](preview-zauber-sandsturm.gif) |
| **Windstoß**<br>Eine Druckfront trägt Federn und Blätter nach rechts. | [zauber-windstoss.png](zauber-windstoss.png)<br><img src="zauber-windstoss.png" width="350" alt="Windstoß · Einzelbilder"> | [preview-zauber-windstoss.gif](preview-zauber-windstoss.gif) |
| **Zeitschleife**<br>Zeiger und Außenringe laufen gegen den Uhrzeigersinn. | [zauber-zeitschleife.png](zauber-zeitschleife.png)<br><img src="zauber-zeitschleife.png" width="350" alt="Zeitschleife · Einzelbilder"> | [preview-zauber-zeitschleife.gif](preview-zauber-zeitschleife.gif) |
| **Splitterregen**<br>Prismensplitter fallen ein und zerbrechen am Boden. | [zauber-splitterregen.png](zauber-splitterregen.png)<br><img src="zauber-splitterregen.png" width="350" alt="Splitterregen · Einzelbilder"> | [preview-zauber-splitterregen.gif](preview-zauber-splitterregen.gif) |

## C · Status auf Einheiten

Das Overlay an der visuellen Mitte der Einheit ausrichten. Der Mittelpunkt der O1-Zelle liegt bei **(48, 48)**. Die GIFs laufen mit acht Bildern zu 110 ms in Endlosschleife. Jeder Bildpunkt erscheint als 3 × 3 Pixel auf neutralem Grau (288 × 288 px).

| Vorschau | Zustand | O1 · 768 × 96 und GIF |
|---|---|---|
| <img src="preview-overlay-verwurzelt.gif" width="96" alt="Verwurzelt"> | **Verwurzelt** · Debuff<br>Ranken an den Füßen | [overlay-verwurzelt.png](overlay-verwurzelt.png)<br>[preview-overlay-verwurzelt.gif](preview-overlay-verwurzelt.gif) |
| <img src="preview-overlay-schild.gif" width="96" alt="Schild"> | **Schild** · Buff<br>Schillernder Blasenrand | [overlay-schild.png](overlay-schild.png)<br>[preview-overlay-schild.gif](preview-overlay-schild.gif) |
| <img src="preview-overlay-betaeubt.gif" width="96" alt="Betäubt"> | **Betäubt** · Debuff<br>Kreisende Sterne über dem Kopf | [overlay-betaeubt.png](overlay-betaeubt.png)<br>[preview-overlay-betaeubt.gif](preview-overlay-betaeubt.gif) |
| <img src="preview-overlay-verlangsamt.gif" width="96" alt="Verlangsamt"> | **Verlangsamt** · Debuff<br>Seitliche Eiskristalle und blauer Schleier | [overlay-verlangsamt.png](overlay-verlangsamt.png)<br>[preview-overlay-verlangsamt.gif](preview-overlay-verlangsamt.gif) |
| <img src="preview-overlay-brennend.gif" width="96" alt="Brennend"> | **Brennend** · Debuff<br>Flammen unten, aufsteigende Funken | [overlay-brennend.png](overlay-brennend.png)<br>[preview-overlay-brennend.gif](preview-overlay-brennend.gif) |
| <img src="preview-overlay-stille.gif" width="96" alt="Stille"> | **Stille** · Debuff<br>Neutralgrauer Schleier | [overlay-stille.png](overlay-stille.png)<br>[preview-overlay-stille.gif](preview-overlay-stille.gif) |
| <img src="preview-overlay-heilung.gif" width="96" alt="Heilung"> | **Heilung** · Buff<br>Aufsteigende grüne und goldene Lichtpunkte | [overlay-heilung.png](overlay-heilung.png)<br>[preview-overlay-heilung.gif](preview-overlay-heilung.gif) |
| <img src="preview-overlay-tempo.gif" width="96" alt="Tempo"> | **Tempo** · Buff<br>Windlinien und Federn | [overlay-tempo.png](overlay-tempo.png)<br>[preview-overlay-tempo.gif](preview-overlay-tempo.gif) |

**Stille** verwendet ausschließlich Graustufen. Der halbtransparente Schleier dämpft die Farbe der Figur bei normaler Alpha-Mischung. Soll die Figur vollständig farblos erscheinen, muss der Renderer zusätzlich die Farbsättigung ihres Sprites reduzieren.

## Selbstprüfung

- Alle 38 PNGs wurden nach dem Export erneut eingelesen. Abmessungen, RGBA-Kanäle und freie Außenränder sind geprüft. Alle 232 Animationszellen sind belegt. Jedes Sheet enthält acht unterschiedliche Bilder.
- Die Standflächen wurden auf durchgehende Deckung geprüft. Auswahlring und Versiegelung wurden auf allen sieben Sockeln angesehen. Der Auswahlring lässt die Mitte vollständig frei. Die Versiegelung erreicht höchstens 214 von 255 Alpha-Stufen.
- Der graue Sockel und alle Bilder von Stille enthalten nur Pixel mit gleichen Rot-, Grün- und Blauwerten.
- Bei sieben Statusanzeigen bleibt ein Kreis mit 16 px Radius um die geometrische Mitte in allen Bildern vollständig transparent. Bei Stille beträgt die Deckkraft in diesem Bereich maximal 30 von 255, rund 12 %.
- Bei den 15 Schleifen wurden die Bildwechsel einschließlich des Übergangs von Bild 7 zu Bild 0 verglichen. Alle 120 GIF-Bilder wurden dekodiert und mit den jeweiligen PNG-Zellen auf Grau (#808080) verglichen. Maßstab, Bildfolge, Verzögerung und Wiederholungsmodus stimmen. Die GIF-Palette kann kleine Farbabweichungen erzeugen.
- Die Sichtprüfung umfasste helle und dunkle Untergründe sowie die acht Statusanzeigen am vorhandenen Zeitläufer. Die Lieferung enthält nur Grafiken und diese Dokumentation. Ein Test in der laufenden Spielansicht steht aus.
