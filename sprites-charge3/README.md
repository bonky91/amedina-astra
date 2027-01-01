# Amedina – Die Sieben Türme

## Sprite-Charge 3 für Marcel

Kapitelbosse · Level 1-10 bis 7-10 · 7 Figuren · Stand 1. Januar 2027 · Abnahme offen

Jedes transparente PNG misst **1536 × 640 px** und enthält 12 Spalten und 5 Zeilen mit Zellen von **128 × 128 px**. Die Animation läuft in jeder Zeile von links nach rechts. Unbelegte Zellen am rechten Rand sind vollständig transparent.

Der Fußpunkt liegt bei **(64, 115)** relativ zur linken oberen Zellkante. Die letzte Bodenpixelzeile ist y = 114. Der Himmelsleviathan fliegt über dieser Linie. Alle Bosse blicken nach rechts. Für die Gegenrichtung die Zelle horizontal spiegeln.

| Zeile von oben | Animation | Bilder | Wiedergabe |
|---|---|---:|---|
| 1 | Idle | 8 | Schleife |
| 2 | Laufen / Fliegen | 12 | Schleife mit 70 ms pro Bild |
| 3 | Angriff | 8 | einmal |
| 4 | Treffer | 4 | einmal |
| 5 | Sterben / Vergehen | 10 | einmal, danach ausblenden |

Die GIFs zeigen jeweils drei Durchläufe der zweiten Zeile auf neutralem Grau. Ein Durchlauf dauert 0,84 Sekunden, die Vorschau 2,52 Sekunden. Für die Prüfung sind die Pixel dreifach auf 384 × 384 px vergrößert.

## Figuren

Der Name öffnet das Sprite-Sheet. Die Animation öffnet die Lauf- oder Flugvorschau.

| Level | Boss | Vorschau |
|:---:|---|:---:|
| 1-10 | [Verdorbener Baumhüter](sprite-boss-baumhueter.png) | <a href="preview-boss-baumhueter.gif"><img src="preview-boss-baumhueter.gif" alt="Laufvorschau Verdorbener Baumhüter" width="192" height="192"></a> |
| 2-10 | [Schatten-Sphinx](sprite-boss-sphinx.png) | <a href="preview-boss-sphinx.gif"><img src="preview-boss-sphinx.gif" alt="Laufvorschau Schatten-Sphinx" width="192" height="192"></a> |
| 3-10 | [Verdorbener Tidenriese](sprite-boss-tidenriese.png) | <a href="preview-boss-tidenriese.gif"><img src="preview-boss-tidenriese.gif" alt="Laufvorschau Verdorbener Tidenriese" width="192" height="192"></a> |
| 4-10 | [Donnerkoloss](sprite-boss-donnerkoloss.png) | <a href="preview-boss-donnerkoloss.gif"><img src="preview-boss-donnerkoloss.gif" alt="Laufvorschau Donnerkoloss" width="192" height="192"></a> |
| 5-10 | [Himmelsleviathan](sprite-boss-himmelsleviathan.png) | <a href="preview-boss-himmelsleviathan.gif"><img src="preview-boss-himmelsleviathan.gif" alt="Flugvorschau Himmelsleviathan" width="192" height="192"></a> |
| 6-10 | [Schatten-Ich](sprite-boss-schatten-ich.png) | <a href="preview-boss-schatten-ich.gif"><img src="preview-boss-schatten-ich.gif" alt="Laufvorschau Schatten-Ich" width="192" height="192"></a> |
| 7-10 | [Der namenlose Ritter](sprite-boss-namenloser-ritter.png) | <a href="preview-boss-namenloser-ritter.gif"><img src="preview-boss-namenloser-ritter.gif" alt="Laufvorschau Der namenlose Ritter" width="192" height="192"></a> |

## Besonderheiten für die Abnahme

- **Füllhöhe** – Die 294 belegten Zellen enthalten jeweils 109 bis 113 sichtbare Pixelzeilen zwischen Ober- und Unterkante der Figur (85,2 bis 88,3 %). In der letzten Zeile löst sich die Figur innerhalb ihrer Silhouette auf.
- **Himmelsleviathan** – Die Unterkante liegt je nach Flugphase bei y = 111 bis 113. Das Sheet enthält keinen Bodenschatten.
- **Schatten-Ich** – Je Bild ist ein Lehrling mit Stab und goldenen Zeitrissen zu sehen. Die Teilung bleibt im Spiel.
- **Der namenlose Ritter** – Rüstung, Schwert und Umhang sind vollständig in Graustufen gehalten. Nur das geschlossene Visier zeigt einen schwachen violetten Schimmer.

Grundlage sind die Bosskampf-Konzepte auf Seite 18 und die Figuren- und Schattenblätter auf den Seiten 3, 4, 11, 13 und 15 des Amedina-Konzeptbuchs vom 30. Dezember 2026. Die Seitenansichten und Bewegungen sind daraus abgeleitet. Glyphen, Siegel und Wasserspiegelungen bleiben außerhalb der Sheets.

Die Lesbarkeit wurde auf vier Lanekarten in einer Simulation geprüft. Geräteprüfung und visuelle Freigabe durch Marcel stehen aus.
