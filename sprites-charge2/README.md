# Amedina – Die Sieben Türme

## Sprite-Charge 2 für Marcel

Schattenwesen · Gegner · 10 Figuren · Stand 1. Januar 2027 · Abnahme offen

Jedes transparente PNG enthält 12 Spalten und 5 Zeilen mit Zellen von **128 × 128 px**. Das gesamte Sheet misst 1536 × 640 px. Die Bilder laufen von links nach rechts. Unbelegte Zellen rechts sind transparent.

Der Fußpunkt liegt bei **(64, 115)** ab der linken oberen Zellkante. Die letzte Bodenpixelzeile ist y = 114. Die Schattenfledermaus schwebt über derselben Grundlinie. Alle Figuren blicken nach rechts. Für die Gegenrichtung die Zelle horizontal spiegeln.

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

| Schattenwesen 1–5 | Schattenwesen 6–10 |
|:---:|:---:|
| [Schattenwicht](sprite-schattenwicht.png)<br><a href="preview-schattenwicht.gif"><img src="preview-schattenwicht.gif" alt="Laufvorschau Schattenwicht" width="192" height="192"></a> | [Kristalldieb](sprite-kristalldieb.png)<br><a href="preview-kristalldieb.gif"><img src="preview-kristalldieb.gif" alt="Laufvorschau Kristalldieb" width="192" height="192"></a> |
| [Schattenläufer](sprite-schattenlaeufer.png)<br><a href="preview-schattenlaeufer.gif"><img src="preview-schattenlaeufer.gif" alt="Laufvorschau Schattenläufer" width="192" height="192"></a> | [Schattenpriester](sprite-schattenpriester.png)<br><a href="preview-schattenpriester.gif"><img src="preview-schattenpriester.gif" alt="Laufvorschau Schattenpriester" width="192" height="192"></a> |
| [Schattenbrut](sprite-schattenbrut.png)<br><a href="preview-schattenbrut.gif"><img src="preview-schattenbrut.gif" alt="Laufvorschau Schattenbrut" width="192" height="192"></a> | [Schildschatten](sprite-schildschatten.png)<br><a href="preview-schildschatten.gif"><img src="preview-schildschatten.gif" alt="Laufvorschau Schildschatten" width="192" height="192"></a> |
| [Schattenfledermaus](sprite-schattenfledermaus.png)<br><a href="preview-schattenfledermaus.gif"><img src="preview-schattenfledermaus.gif" alt="Flugvorschau Schattenfledermaus" width="192" height="192"></a> | [Nebelschleicher](sprite-nebelschleicher.png)<br><a href="preview-nebelschleicher.gif"><img src="preview-nebelschleicher.gif" alt="Laufvorschau Nebelschleicher" width="192" height="192"></a> |
| [Spalter](sprite-spalter.png)<br><a href="preview-spalter.gif"><img src="preview-spalter.gif" alt="Laufvorschau Spalter" width="192" height="192"></a> | [Riss-Spinne](sprite-riss-spinne.png)<br><a href="preview-riss-spinne.gif"><img src="preview-riss-spinne.gif" alt="Laufvorschau Riss-Spinne" width="192" height="192"></a> |

## Besonderheiten für die Abnahme

- **Spalter** – In Zeile 5 öffnet sich der Körper entlang eines leuchtenden Risses. In den Bildern 5 bis 8 sind zwei verkleinerte Schattenwichte zu sehen. Beide vergehen in den Bildern 9 und 10.
- **Nebelschleicher** – Alle sichtbaren Pixel im PNG haben in allen fünf Zeilen einen Alphawert von 128/255. Nur das GIF ist auf Grau zusammengesetzt.
- **Grundlinie** – Beim Vergehen bleibt der Fußpunkt unverändert. Die letzten Lichtpartikel dürfen sich vom Boden lösen.

Die zehn Vorlagen stammen aus dem Amedina-Konzeptbuch vom 30. Dezember 2026, PDF-Seite 15. Die Seitenansichten und Bewegungsabläufe wurden für die Sprites daraus abgeleitet. Die visuelle Freigabe liegt bei Marcel.
