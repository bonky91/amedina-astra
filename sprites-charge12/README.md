# Amedina – Die Sieben Türme · Charge 12

**Sieben frontale Bosse, ein Schattenportal, zwei Kristallzustände, sieben Basisgeschosse und ein Einschlag.** Die 18 PNGs sind die Spielgrafiken. Die 16 GIFs zeigen die Animationen auf einem festen Hintergrund.

<img src="preview-bossfrontal-baumhueter.gif" width="110" alt="bossfrontal-baumhueter"> <img src="preview-bossfrontal-sphinx.gif" width="110" alt="bossfrontal-sphinx"> <img src="preview-bossfrontal-tidenriese.gif" width="110" alt="bossfrontal-tidenriese"> <img src="preview-bossfrontal-donnerkoloss.gif" width="110" alt="bossfrontal-donnerkoloss"> <img src="preview-bossfrontal-leviathan.gif" width="110" alt="bossfrontal-leviathan"> <img src="preview-bossfrontal-schatten-ich.gif" width="110" alt="bossfrontal-schatten-ich"> <img src="preview-bossfrontal-ritter.gif" width="110" alt="bossfrontal-ritter">

## A · Bosse

Alle sieben PNGs messen **1536 × 640 px**. Das Raster umfasst 12 Spalten und 5 Reihen mit Zellen von 128 × 128 px ohne Abstand. Die erste Zelle beginnt links oben bei (0, 0). Die Framezählung in der Tabelle beginnt bei 1. Für nullbasierte Indizes gilt `x = Spalte × 128` und `y = Reihe × 128`.

| Reihe | Animation | Belegte Spalten | Wiedergabe |
|---|---|---|---|
| 1 | Idle | 1–8 | Schleife, auch als GIF |
| 2 | Zaubern | 1–8 | Aufladen, Vorstoß und Abgabe nach unten, Rückkehr |
| 3 | Treffer | 1–4 | Einmal abspielen |
| 4 | Niederlage | 1–10 | Zusammensinken und Auflösung, dann ausblenden |
| 5 | Phasen-Aura | 1–8 | Schleife mit verstärktem Leuchten |

**Anker und Boden.** Den lokalen Fußpunkt (64, 115) auf die Bossposition setzen. Bei sechs Bossen endet die Grafik in den Reihen 1, 2, 3 und 5 bei y = 114. Beim Leviathan ist das der tiefste Punkt des schwebenden Körpers. Für den Donnerkoloss gilt die spezielle Vorgabe zur Zellenunterkante. Sein Wirbel läuft unter dem Anker bis einschließlich y = 127 weiter. Beim Zeichnen dieses Sprites die unteren 13 Zeilen erhalten. In der Niederlage lösen sich die Konturen auf.

| Begegnung | Dateien | Sichtprüfung und Geste |
|---|---|---|
| **1-10 · Verdorbener Baumhüter** | [bossfrontal-baumhueter.png](bossfrontal-baumhueter.png)<br>[preview-bossfrontal-baumhueter.gif](preview-bossfrontal-baumhueter.gif) | Ausladende Wurzelarme, hohles Gesicht, Moos und violette Rindenrisse. Die Hände führen die Ladung vor dem Stamm zusammen. |
| **2-10 · Schatten-Sphinx** | [bossfrontal-sphinx.png](bossfrontal-sphinx.png)<br>[preview-bossfrontal-sphinx.gif](preview-bossfrontal-sphinx.gif) | Menschliche Gesichtszüge, gestreiftes Nemes, goldener Schmuck mit violetten Steinen. Zwei Vorderpfoten, keine Flügel. Der Bruststein gibt den Zauber nach unten ab. |
| **3-10 · Verdorbener Tidenriese** | [bossfrontal-tidenriese.png](bossfrontal-tidenriese.png)<br>[preview-bossfrontal-tidenriese.gif](preview-bossfrontal-tidenriese.gif) | Gesicht und Fäuste aus Wasser, Schaumkronen und violette Risse. Die Wasserfäuste schlagen nach vorn. |
| **4-10 · Donnerkoloss** | [bossfrontal-donnerkoloss.png](bossfrontal-donnerkoloss.png)<br>[preview-bossfrontal-donnerkoloss.gif](preview-bossfrontal-donnerkoloss.gif) | Felsbüste mit Fäusten, zerrissenen Wolken und zuckenden Brustblitzen. Keine Beine. Nur der Sturmtrichter reicht bis an die Unterkante. |
| **5-10 · Himmelsleviathan** | [bossfrontal-leviathan.png](bossfrontal-leviathan.png)<br>[preview-bossfrontal-leviathan.gif](preview-bossfrontal-leviathan.gif) | S-förmige Schlingen, silberblaue Schuppen, geschwungene Hörner, Barteln, schmale Federflossen und gefletschte Zähne. Der Kopf stößt beim Zaubern vor. |
| **6-10 · Das Schatten-Ich** | [bossfrontal-schatten-ich.png](bossfrontal-schatten-ich.png)<br>[preview-bossfrontal-schatten-ich.gif](preview-bossfrontal-schatten-ich.gif) | Schwarzes Gesicht in der Kapuze, zerrissener Umhang, eine erhobene Hand. Graustufen und violette Magie. Kein Gold an der Figur. |
| **7-10 · Der namenlose Ritter** | [bossfrontal-ritter.png](bossfrontal-ritter.png)<br>[preview-bossfrontal-ritter.gif](preview-bossfrontal-ritter.gif) | Schlichte Platten, geschlossener Helm, schmales Visier. Das senkrechte Schwert hebt und senkt sich mit der Spitze nach unten. Keine Wappen oder Zierfarben. |

## B · Spielfeld

| Schattenportal | Intakt | Gerissen |
|---|---|---|
| <img src="preview-portal-schatten.gif" width="196" alt="portal-schatten"> | <img src="kristall-intakt.png" width="196" alt="Kristall intakt"> | <img src="kristall-gerissen.png" width="196" alt="Kristall gerissen"> |
| [portal-schatten.png](portal-schatten.png)<br>[preview-portal-schatten.gif](preview-portal-schatten.gif) | [kristall-intakt.png](kristall-intakt.png) | [kristall-gerissen.png](kristall-gerissen.png) |
| 2048 × 256 px, 8 × 256 × 256 px | 256 × 256 px, Einzelbild | 256 × 256 px, Einzelbild |

Der aufrechte Riss schwebt ohne Boden oder Rahmen. Die dunkle Spirale, die violetten Kanten und die Funken laufen zyklisch. Auf Bild 8 folgt Bild 1.

Beide Kristalle verwenden dasselbe Koordinatensystem und denselben runden Steinsockel. Für den Zustandswechsel die Textur am selben Punkt tauschen. Der beschädigte Kristall hat einen Ausbruch rechts oben, dunkle Sprünge, schwächeres Licht und Splitter auf dem Sockel. **Ein einzelnes PNG kann kein zeitliches Flackern darstellen.** Die Facetten sind unterschiedlich hell. Für zeitliches Flackern muss das Spiel die Leuchtstärke animieren.

## C · Basisangriffe

Die sieben Geschosse fliegen nach rechts. Jeder Streifen misst **1024 × 128 px** und enthält acht Zellen von 128 × 128 px. Die Spielbewegung erfolgt über die Position des gesamten Sprites. Die Frames zeigen die Eigenbewegung des Geschosses.

| Vorschau | Boss und Motiv | PNG und GIF | Fläche in px |
|---|---|---|---:|
| <img src="preview-bossgeschoss-baumhueter.gif" width="112" alt="bossgeschoss-baumhueter"> | **Verdorbener Baumhüter**<br>Dunkles Wurzelholz, Dornen und eine leuchtende violette Spitze | [bossgeschoss-baumhueter.png](bossgeschoss-baumhueter.png)<br>[preview-bossgeschoss-baumhueter.gif](preview-bossgeschoss-baumhueter.gif) | 3871 |
| <img src="preview-bossgeschoss-sphinx.gif" width="112" alt="bossgeschoss-sphinx"> | **Schatten-Sphinx**<br>Sandwirbel mit goldenen Glyphen | [bossgeschoss-sphinx.png](bossgeschoss-sphinx.png)<br>[preview-bossgeschoss-sphinx.gif](preview-bossgeschoss-sphinx.gif) | 5058 |
| <img src="preview-bossgeschoss-tidenriese.gif" width="112" alt="bossgeschoss-tidenriese"> | **Verdorbener Tidenriese**<br>Wasserkugel mit dunklem Kern, Schaum und Tropfen | [bossgeschoss-tidenriese.png](bossgeschoss-tidenriese.png)<br>[preview-bossgeschoss-tidenriese.gif](preview-bossgeschoss-tidenriese.gif) | 5070 |
| <img src="preview-bossgeschoss-donnerkoloss.gif" width="112" alt="bossgeschoss-donnerkoloss"> | **Donnerkoloss**<br>Breiter weißer Blitzkern mit violetten Verzweigungen | [bossgeschoss-donnerkoloss.png](bossgeschoss-donnerkoloss.png)<br>[preview-bossgeschoss-donnerkoloss.gif](preview-bossgeschoss-donnerkoloss.gif) | 5226 |
| <img src="preview-bossgeschoss-leviathan.gif" width="112" alt="bossgeschoss-leviathan"> | **Himmelsleviathan**<br>Salve aus fünf dunklen, silberblau gesäumten Federn | [bossgeschoss-leviathan.png](bossgeschoss-leviathan.png)<br>[preview-bossgeschoss-leviathan.gif](preview-bossgeschoss-leviathan.gif) | 4126 |
| <img src="preview-bossgeschoss-schatten-ich.gif" width="112" alt="bossgeschoss-schatten-ich"> | **Das Schatten-Ich**<br>Goldenes Uhrwerk mit rückwärts laufendem Zeiger und Spirale | [bossgeschoss-schatten-ich.png](bossgeschoss-schatten-ich.png)<br>[preview-bossgeschoss-schatten-ich.gif](preview-bossgeschoss-schatten-ich.gif) | 3581 |
| <img src="preview-bossgeschoss-ritter.gif" width="112" alt="bossgeschoss-ritter"> | **Der namenlose Ritter**<br>Farbloser Energiekeil mit dunklen Risskanten | [bossgeschoss-ritter.png](bossgeschoss-ritter.png)<br>[preview-bossgeschoss-ritter.gif](preview-bossgeschoss-ritter.gif) | 4973 |

Die Fläche zählt Pixel mit Alpha ≥ 128, gemittelt über alle acht Frames und auf ganze Pixel gerundet. Die sieben Einheiten-Projektile aus [Charge 10](https://github.com/bonky91/amedina-astra/tree/217a8c373e5fd6477276e01c6aec8de58bb2f64b/sprites-charge10) erreichen bei gleicher Messung 1.894 bis 2.651 px pro Frame. Selbst das kleinste neue Bossgeschoss liegt rund 35 % über dem größten Einheiten-Projektil.

### Einschlag des Ritters

<img src="preview-bossgeschoss-einschlag-grau.gif" width="160" alt="bossgeschoss-einschlag-grau">

[bossgeschoss-einschlag-grau.png](bossgeschoss-einschlag-grau.png) · [preview-bossgeschoss-einschlag-grau.gif](preview-bossgeschoss-einschlag-grau.gif)

**1280 × 160 px** mit acht Zellen von 160 × 160 px. Den Riss-Impakt im Spiel einmal abspielen. Die GIF-Vorschau wiederholt ihn.

## Selbstprüfung

- Alle 18 PNGs auf Maße, RGBA mit 8 Bit je Kanal und transparenten Außenbereich geprüft. Die 266 belegten Bosszellen sind gefüllt, die 154 Reservefelder transparent. Die Figuren bleiben frontal. Die Höhe der aktiven Posen außerhalb der Niederlage liegt innerhalb der geforderten 85–100 %.
- Die Idle- und Aura-Reihen und alle Streifen enthalten je acht unterschiedliche Bilder. Die Schleifen verwenden acht Phasen ohne doppeltes Schlussbild. Übergang von Bild 8 zu Bild 1 mitgeprüft.
- Beim Schatten-Ich sind Schwarz, Grau und Violett vorhanden. Beim Ritter sind Farbwerte außerhalb des Visierbereichs ausgeschlossen. Bei seinem Geschoss und Einschlag gilt in jedem Pixel R = G = B.
- Kristallhöhe und Sockelposition stimmen überein. Unterhalb der aufliegenden Splitter sind die Pixel ab y = 202 identisch.
- Alle 16 GIFs haben acht Frames. Die Vorschauen verwenden 140 ms pro Idle-Frame, 110 ms für das Portal, 90 ms für die Geschosse und 80 ms für den Einschlag. Für die PNGs im Spiel empfiehlt sich Nearest Neighbor.
- Geprüft wurden die exportierten Dateien und ihre Vorschauen. Ein Test im laufenden Spiel ist hier nicht enthalten.

