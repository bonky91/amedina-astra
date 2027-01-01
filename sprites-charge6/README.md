# Amedina – Die Sieben Türme

## Sprite-Charge 6 für Marcel

Licht/Zeit · Goldener Zauberer · 5 spielbare Elementare · Stand 1. Januar 2027 · Visuelle Abnahme offen

## Verbindliche Figuren-Zuordnung

Marcel hat die folgenden Formen und Entwicklungswege für Charge 6 festgelegt.

| Form | Licht/Zeit · Goldener Zauberer |
|---|---|
| Basis | Lichtmotte |
| Stufe 4 A (Kraft) | Goldgolem |
| Stufe 4 B (Fernsicht) | Strahlenlöwe |
| Stufe 7 A (Zorn) | Sonnenadler |
| Stufe 7 B (Echo) | Sonnenwächter |

## Technische Daten

Jedes transparente PNG misst **1536 × 640 px** und enthält 12 Spalten und 5 Zeilen mit Zellen von **128 × 128 px**. Innerhalb jeder Zeile läuft die Animation von links nach rechts. Unbelegte Zellen rechts sind vollständig transparent.

Der Fußpunkt liegt bei **(64, 115)** ab der linken oberen Zellkante. Die letzte Bodenpixelzeile ist **y = 114**. Goldgolem und Strahlenlöwe haben Bodenkontakt. Lichtmotte und Sonnenadler fliegen. Der geflügelte Sonnenwächter schwebt mit seinem Gewand über derselben Grundlinie. Alle Figuren blicken nach rechts. Für die Gegenrichtung die Zelle horizontal spiegeln.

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

| Form | Sprite-Sheet | Vorschau |
|---|---|:---:|
| Basis | [Lichtmotte](sprite-lichtmotte.png) | <a href="preview-lichtmotte.gif"><img src="preview-lichtmotte.gif" alt="Bewegungsvorschau Lichtmotte" width="192" height="192"></a> |
| Stufe 4 A (Kraft) | [Goldgolem](sprite-goldgolem.png) | <a href="preview-goldgolem.gif"><img src="preview-goldgolem.gif" alt="Bewegungsvorschau Goldgolem" width="192" height="192"></a> |
| Stufe 4 B (Fernsicht) | [Strahlenlöwe](sprite-strahlenloewe.png) | <a href="preview-strahlenloewe.gif"><img src="preview-strahlenloewe.gif" alt="Bewegungsvorschau Strahlenlöwe" width="192" height="192"></a> |
| Stufe 7 A (Zorn) | [Sonnenadler](sprite-sonnenadler.png) | <a href="preview-sonnenadler.gif"><img src="preview-sonnenadler.gif" alt="Bewegungsvorschau Sonnenadler" width="192" height="192"></a> |
| Stufe 7 B (Echo) | [Sonnenwächter](sprite-sonnenwaechter.png) | <a href="preview-sonnenwaechter.gif"><img src="preview-sonnenwaechter.gif" alt="Bewegungsvorschau Sonnenwächter" width="192" height="192"></a> |

## Prüfstand

- Von 300 Zellen sind 210 belegt und 90 vollständig transparent. Die 84 Bodenbilder enden in Zeile 114. Alle 126 Flug- und Schwebebilder bleiben darüber.
- Die ersten vier Animationszeilen verwenden ausschließlich transparente oder deckende Pixel. Beim Vergehen löst sich die Figur innerhalb ihrer Kontur auf.
- Alle 180 GIF-Bilder wurden pixelgenau mit der jeweiligen Bewegungszeile auf Grau verglichen. Die Bildabstände betragen durchgehend 70 ms.
- Die Lesbarkeit wurde auf vier Lanekarten-Ausschnitten bei 64, 74, 88 und 128 px Zellbreite simuliert. Ein Test auf einem echten Smartphone steht aus.

Die Vorlagen stammen aus dem Amedina-Konzeptbuch vom 30. Dezember 2026. PDF-Seite 11 zeigt Lichtmotte, Strahlenlöwe und Sonnenwächter. Goldgolem und Sonnenadler sind auf Seite 14 abgebildet. Die Seitenansichten und Bewegungen wurden für das Spiel abgeleitet. Die visuelle Freigabe durch Marcel steht aus.
