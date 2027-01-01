# Amedina – Die Sieben Türme

## Sprite-Charge 4 für Marcel

Sand/Sonne und Wasser · 10 spielbare Elementare · Stand 1. Januar 2027 · Visuelle Abnahme offen

## Verbindliche Figuren-Zuordnung

Marcel hat die folgenden Formen und Entwicklungswege für Charge 4 festgelegt.

| Form | Sand/Sonne · Topasener Zauberer | Wasser · Azurener Zauberer |
|---|---|---|
| Basis | Sandskarabäus | Tropfenkobold |
| Stufe 4 A (Kraft) | Sandgolem | Wellenross |
| Stufe 4 B (Fernsicht) | Dünenfuchs | Nebelqualle |
| Stufe 7 A (Zorn) | Glutskorpion | Gezeitenhai |
| Stufe 7 B (Echo) | Sonnensphinx | Tidenriese (reines Wasser-Elementar) |

Der Tidenriese ist die reine Wasserform mit türkisblauer Welle, hellem Schaum, Korallen und hellblauen Augen. Er trägt keine Schattenrisse und hat keine violetten Augen. Die verdorbene Bossvariante aus Charge 3 ist ein eigenes Asset.

## Technische Daten

Jedes transparente PNG misst **1536 × 640 px** und enthält 12 Spalten und 5 Zeilen mit Zellen von **128 × 128 px**. Innerhalb jeder Zeile läuft die Animation von links nach rechts. Unbelegte Zellen rechts sind vollständig transparent.

Der Fußpunkt liegt bei **(64, 115)** ab der linken oberen Zellkante. Die letzte Bodenpixelzeile ist **y = 114**. Die Nebelqualle schwebt und der Gezeitenhai schwimmt über derselben Grundlinie. Alle Figuren blicken oder bewegen sich nach rechts. Für die Gegenrichtung die Zelle horizontal spiegeln.

| Zeile von oben | Animation | Bilder | Wiedergabe |
|---|---|---:|---|
| 1 | Idle | 8 | Schleife |
| 2 | Laufen / Schwimmen / Schweben | 12 | Schleife mit 70 ms pro Bild |
| 3 | Angriff | 8 | einmal |
| 4 | Treffer | 4 | einmal |
| 5 | Sterben / Vergehen | 10 | einmal, danach ausblenden |

Die GIFs zeigen drei Durchläufe der zweiten Zeile auf neutralem Grau. Ein Durchlauf dauert 0,84 Sekunden, die Vorschau 2,52 Sekunden. Jedes Pixel ist auf 3 × 3 Pixel vergrößert. Die Vorschau misst 384 × 384 px.

## Figuren und Vorschauen

Der Name öffnet das Sprite-Sheet, die Animation die GIF-Vorschau.

| Form | Sand/Sonne | Wasser |
|:---:|:---:|:---:|
| Basis | [Sandskarabäus](sprite-sandskarabaeus.png)<br><a href="preview-sandskarabaeus.gif"><img src="preview-sandskarabaeus.gif" alt="Bewegungsvorschau Sandskarabäus" width="192" height="192"></a> | [Tropfenkobold](sprite-tropfenkobold.png)<br><a href="preview-tropfenkobold.gif"><img src="preview-tropfenkobold.gif" alt="Bewegungsvorschau Tropfenkobold" width="192" height="192"></a> |
| Stufe 4 A (Kraft) | [Sandgolem](sprite-sandgolem.png)<br><a href="preview-sandgolem.gif"><img src="preview-sandgolem.gif" alt="Bewegungsvorschau Sandgolem" width="192" height="192"></a> | [Wellenross](sprite-wellenross.png)<br><a href="preview-wellenross.gif"><img src="preview-wellenross.gif" alt="Bewegungsvorschau Wellenross" width="192" height="192"></a> |
| Stufe 4 B (Fernsicht) | [Dünenfuchs](sprite-duenenfuchs.png)<br><a href="preview-duenenfuchs.gif"><img src="preview-duenenfuchs.gif" alt="Bewegungsvorschau Dünenfuchs" width="192" height="192"></a> | [Nebelqualle](sprite-nebelqualle.png)<br><a href="preview-nebelqualle.gif"><img src="preview-nebelqualle.gif" alt="Bewegungsvorschau Nebelqualle" width="192" height="192"></a> |
| Stufe 7 A (Zorn) | [Glutskorpion](sprite-glutskorpion.png)<br><a href="preview-glutskorpion.gif"><img src="preview-glutskorpion.gif" alt="Bewegungsvorschau Glutskorpion" width="192" height="192"></a> | [Gezeitenhai](sprite-gezeitenhai.png)<br><a href="preview-gezeitenhai.gif"><img src="preview-gezeitenhai.gif" alt="Bewegungsvorschau Gezeitenhai" width="192" height="192"></a> |
| Stufe 7 B (Echo) | [Sonnensphinx](sprite-sonnensphinx.png)<br><a href="preview-sonnensphinx.gif"><img src="preview-sonnensphinx.gif" alt="Bewegungsvorschau Sonnensphinx" width="192" height="192"></a> | [Tidenriese](sprite-tidenriese.png)<br><a href="preview-tidenriese.gif"><img src="preview-tidenriese.gif" alt="Bewegungsvorschau Tidenriese" width="192" height="192"></a> |

## Prüfstand

- Alle 420 belegten Zellen und 180 freien Zellen wurden auf Belegung, Transparenz und Zellgrenzen geprüft. Die 336 Bilder der bodengebundenen Figuren enden auf y = 114. Die 84 Bilder von Nebelqualle und Gezeitenhai bleiben darüber.
- Alle 360 GIF-Bilder wurden mit der jeweiligen Bewegungszeile auf Grau pixelgenau verglichen. Die Bildabstände betragen durchgehend 70 ms.
- Die Lesbarkeit wurde auf vier Lanekarten-Ausschnitten bei 64, 74, 88 und 128 px Zellbreite simuliert. Ein Test auf einem echten Smartphone steht aus.

Die Seitenansichten und Bewegungen wurden aus dem Amedina-Konzeptbuch vom 30. Dezember 2026 abgeleitet. Die sechs Grund-Elementare sind auf PDF-Seite 11 zu sehen, die Nebelqualle auf Seite 12, Sandgolem, Glutskorpion und Gezeitenhai auf Seite 13. Die visuelle Freigabe durch Marcel steht aus.
