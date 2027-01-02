# Amedina – Die Sieben Türme

## Mini-Charge 8 · Stationäre Boss-Objekte

| Kapitel · Level | Objekt | Sprite-Sheet | Idle-Vorschau |
|---|---|---|---|
| 1 · 10 | Schattenwurzel | [sprite-schattenwurzel.png](sprite-schattenwurzel.png) | [preview-schattenwurzel.gif](preview-schattenwurzel.gif) |
| 6 · 10 | Uhrwerk | [sprite-uhrwerk.png](sprite-uhrwerk.png) | [preview-uhrwerk.gif](preview-uhrwerk.gif) |

| Schattenwurzel | Uhrwerk |
|:---:|:---:|
| ![Dunkles Wurzelgeflecht mit pulsierenden violetten Rissen](preview-schattenwurzel.gif) | ![Goldenes Uhrwerk mit gegenläufigen Zahnrädern und schwingendem Pendel](preview-uhrwerk.gif) |

Die Schattenwurzel blockiert einen Bauplatz. Ihre Rinde und die violetten Risse greifen die Farben des Verdorbenen Baumhüters aus Charge 3 auf. Der kleinere Knoten hat kein Gesicht und keinen Stamm. Das Uhrwerk übernimmt die weißen Säulen, die vergoldeten Verzierungen und das warme Licht des Goldenen Turms.

## Raster und Platzierung

Beide PNGs messen **1536 × 640 px** und enthalten **12 Spalten × 5 Zeilen** mit je **128 × 128 px**. Die Koordinaten beginnen links oben in jeder Zelle bei (0, 0). Den Fußpunkt **(64, 115)** auf den Bauplatz setzen. Die letzte sichtbare Pixelzeile liegt bei **y = 114**.

Die Bildzahlen entsprechen den bisherigen Chargen. Je Zeile von links nach rechts nur die belegten Bilder abspielen. Beide Objekte stehen fest. Zeile 2 enthält deshalb eine Aktion. Nur die Idle-Zeile läuft als Endlosschleife.

| Zeile | Animation | Belegte Spalten | Schattenwurzel | Uhrwerk |
|---|---|---|---|---|
| 1 | Idle | 1–8 | Der Knoten schwillt leicht an und die Risse pulsieren. | Drei Zahnräder greifen ineinander, das Pendel schwingt. |
| 2 | Aktion | 1–12 | Eine Ranke holt aus, peitscht nach rechts und zieht sich zurück. | Die Zeiger leuchten auf und drehen sich schnell. Ein goldener Impuls breitet sich aus. |
| 3 | Angriff | 1–8 | Zwei Ranken schlagen gemeinsam nach rechts. | Ein stärkerer Zeitimpuls erzeugt einen zweiten Lichtbogen. |
| 4 | Treffer | 1–4 | Das Holz erzittert, Risse brechen auf und Splitter fliegen. | Das Gehäuse ruckt, Zifferblatt und Säulen bekommen Risse. |
| 5 | Sterben | 1–10 | Das Leuchten erlischt. Die Wurzeln knicken ein und verdorren. | Das Pendel stoppt. Die Räder springen heraus, die Säulen brechen und das Zifferblatt kippt. |

Nach Zeile 2, 3 oder 4 kann die Idle-Schleife wieder einsetzen. Zeile 5 endet mit den erloschenen Resten am Boden. Das Objekt anschließend ausblenden.

## Selbstprüfung

- **Raster und Transparenz** · Alle 60 Zellen je Sheet geprüft. 42 sind belegt, die 18 freien Zellen rechts sind vollständig transparent. Die Außenkanten oben, links und rechts bleiben frei.
- **Bodenkontakt** · Alle 84 belegten Zellen haben bei (64, 114) einen sichtbaren Pixel. Die Zeilen 115 bis 127 sind durchgehend transparent.
- **Höhe** · In den Zeilen 1 bis 4 misst die Schattenwurzel 90–99 px, das Uhrwerk 109–111 px einschließlich der Effekte. In der Idle-Zeile sind es 92–94 px und 109 px. Beim Zerfallen sinkt die Höhe im Schlussbild auf 46 px und 58 px.
- **Vorschauen** · Beide GIFs zeigen die acht Idle-Bilder dreimal auf neutralem Grau (`#808080`). Jedes Quellpixel bildet ein Quadrat von 3 × 3 px. Alle 24 Bilder pro GIF wurden mit der ersten PNG-Zeile verglichen und stimmen pixelgenau überein.

| GIF · 384 × 384 px | Je Bild | Je Durchlauf | Drei Durchläufe |
|---|---:|---:|---:|
| Schattenwurzel | 180 ms | 1,44 s | 4,32 s |
| Uhrwerk | 150 ms | 1,20 s | 3,60 s |
