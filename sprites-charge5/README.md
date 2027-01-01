# Amedina – Die Sieben Türme

## Sprite-Charge 5 für Marcel

Blitz und Wind/Wolken · 10 spielbare Elementare · Stand 1. Januar 2027 · Visuelle Abnahme offen

## Verbindliche Figuren-Zuordnung

Marcel hat die folgenden Formen und Entwicklungswege für Charge 5 festgelegt.

| Form | Blitz · Amethystener Zauberer | Wind/Wolken · Silberner Zauberer |
|---|---|---|
| Basis | Funkenimp | Wolkenwicht |
| Stufe 4 A (Kraft) | Amethystgolem | Wolkenriese |
| Stufe 4 B (Fernsicht) | Sturmfalke | Sturmschwinge |
| Stufe 7 A (Zorn) | Donnerwolf | Windhund |
| Stufe 7 B (Echo) | Donnerkoloss | Himmelsleviathan |

Beide Echo-Formen sind reine spielbare Elementare. Der **Donnerkoloss** besteht aus facettiertem Amethyst mit hellen Blitzadern. Für diese Form gilt Marcels Vorgabe eines kristallinen Körpers ohne Sturmwolken oder Schattenanteile. Der **Himmelsleviathan** trägt weiß-silberne Wolkenflossen und ein blaues Auge. Die Bosse aus Charge 3 bleiben unverändert.

## Technische Daten

Jedes transparente PNG misst **1536 × 640 px** und enthält 12 Spalten und 5 Zeilen mit Zellen von **128 × 128 px**. Innerhalb jeder Zeile läuft die Animation von links nach rechts. Unbelegte Zellen rechts sind vollständig transparent.

Der Fußpunkt liegt bei **(64, 115)** ab der linken oberen Zellkante. Die letzte Bodenpixelzeile ist **y = 114**. Sturmfalke, Sturmschwinge und Himmelsleviathan fliegen über dieser Grundlinie. Der Wolkenriese bewegt sich auf seiner Wolkenbasis. Die Figuren blicken nach rechts. Für die Gegenrichtung die Zelle horizontal spiegeln.

| Zeile von oben | Animation | Bilder | Wiedergabe |
|---|---|---:|---|
| 1 | Idle | 8 | Schleife |
| 2 | Laufen / Fliegen / Schweben | 12 | Schleife mit 70 ms pro Bild |
| 3 | Angriff | 8 | einmal |
| 4 | Treffer | 4 | einmal |
| 5 | Sterben / Vergehen | 10 | einmal, danach ausblenden |

Die GIFs zeigen drei Durchläufe der zweiten Zeile auf neutralem Grau. Ein Durchlauf dauert 0,84 Sekunden, die Vorschau 2,52 Sekunden. Jedes Pixel ist auf 3 × 3 Pixel vergrößert. Die Vorschau misst 384 × 384 px.

## Figuren und Vorschauen

Der Name öffnet das Sprite-Sheet, die Animation die GIF-Vorschau.

| Form | Blitz | Wind/Wolken |
|:---:|:---:|:---:|
| Basis | [Funkenimp](sprite-funkenimp.png)<br><a href="preview-funkenimp.gif"><img src="preview-funkenimp.gif" alt="Bewegungsvorschau Funkenimp" width="192" height="192"></a> | [Wolkenwicht](sprite-wolkenwicht.png)<br><a href="preview-wolkenwicht.gif"><img src="preview-wolkenwicht.gif" alt="Bewegungsvorschau Wolkenwicht" width="192" height="192"></a> |
| Stufe 4 A (Kraft) | [Amethystgolem](sprite-amethystgolem.png)<br><a href="preview-amethystgolem.gif"><img src="preview-amethystgolem.gif" alt="Bewegungsvorschau Amethystgolem" width="192" height="192"></a> | [Wolkenriese](sprite-wolkenriese.png)<br><a href="preview-wolkenriese.gif"><img src="preview-wolkenriese.gif" alt="Bewegungsvorschau Wolkenriese" width="192" height="192"></a> |
| Stufe 4 B (Fernsicht) | [Sturmfalke](sprite-sturmfalke.png)<br><a href="preview-sturmfalke.gif"><img src="preview-sturmfalke.gif" alt="Bewegungsvorschau Sturmfalke" width="192" height="192"></a> | [Sturmschwinge](sprite-sturmschwinge.png)<br><a href="preview-sturmschwinge.gif"><img src="preview-sturmschwinge.gif" alt="Bewegungsvorschau Sturmschwinge" width="192" height="192"></a> |
| Stufe 7 A (Zorn) | [Donnerwolf](sprite-donnerwolf.png)<br><a href="preview-donnerwolf.gif"><img src="preview-donnerwolf.gif" alt="Bewegungsvorschau Donnerwolf" width="192" height="192"></a> | [Windhund](sprite-windhund.png)<br><a href="preview-windhund.gif"><img src="preview-windhund.gif" alt="Bewegungsvorschau Windhund" width="192" height="192"></a> |
| Stufe 7 B (Echo) | [Donnerkoloss](sprite-donnerkoloss.png)<br><a href="preview-donnerkoloss.gif"><img src="preview-donnerkoloss.gif" alt="Bewegungsvorschau Donnerkoloss" width="192" height="192"></a> | [Himmelsleviathan](sprite-himmelsleviathan.png)<br><a href="preview-himmelsleviathan.gif"><img src="preview-himmelsleviathan.gif" alt="Bewegungsvorschau Himmelsleviathan" width="192" height="192"></a> |

## Prüfstand

- Von 600 Zellen sind 420 belegt und 180 vollständig transparent. Die 294 Bodenbilder enden in Zeile 114. Alle 126 Flugbilder bleiben darüber.
- Die ersten vier Animationszeilen verwenden ausschließlich transparente oder deckende Pixel. Licht und Blitze bleiben innerhalb der Silhouette. Beim Vergehen löst sich die Figur innerhalb ihrer Kontur auf.
- Alle 360 GIF-Bilder wurden pixelgenau mit der jeweiligen Bewegungszeile auf Grau verglichen. Die Bildabstände betragen durchgehend 70 ms.
- Die Lesbarkeit wurde auf vier Lanekarten-Ausschnitten bei 64, 74, 88 und 128 px Zellbreite simuliert. Ein Test auf einem echten Smartphone steht aus.

Die Vorlagen stammen aus dem Amedina-Konzeptbuch vom 30. Dezember 2026. PDF-Seite 11 zeigt die sechs Grund-Elementare, Seite 12 den Wolkenriesen, Seite 13 Amethystgolem und Donnerwolf, Seite 14 den Windhund. Die Seitenansichten und Bewegungen wurden für das Spiel abgeleitet. Die visuelle Freigabe durch Marcel steht aus.
