# Amedina – Die Sieben Türme

## Charge 9 · Duell

43 Sprite-Sheets, 43 Icons und 22 Laufvorschauen für die Duell-Ansicht.

**Verwendung**  
Alle Sprite-Sheets sind transparente RGBA-PNGs mit 1536 × 640 px. Die 12 Spalten und 5 Zeilen enthalten Zellen von 128 × 128 px. Das Icon ist jeweils ein pixelgenauer Ausschnitt der ersten Idle-Zelle in Originalgröße. Die Figuren blicken nach rechts.

Der Ursprung liegt links oben in der Zelle bei (0, 0). Den Anker **(64, 115)** auf die Laufbahn oder den Turmplatz setzen. Die Spalte „Unterkante“ gibt den niedrigsten sichtbaren Pixel je Bild als lokalen y-Wert an. Bei Fliegern steht dort die gemessene Spanne über alle 42 Bilder.

| Zeile | Belegte Spalten | Einheiten | Türme | Wiedergabe |
|---|---|---|---|---|
| 1 | 1–8 | Idle | Idle | Schleife |
| 2 | 1–12 | Laufen, Schwingen, Gleiten oder Fliegen | Elementaktion | Bewegung als Schleife, Turmaktion einmal |
| 3 | 1–8 | Angriff | Verstärkter Angriff | Einmal |
| 4 | 1–4 | Treffer | Treffer | Einmal |
| 5 | 1–10 | Sterben | Einsturz | Einmal, danach ausblenden |

Nach der letzten belegten Spalte die Animation wechseln oder an den Zeilenanfang springen. Die übrigen 18 Zellen pro Sheet sind transparent.

## Teil A · 22 Einheiten

Jede Laufvorschau enthält drei vollständige Durchläufe zu je 12 Bildern bei 70 ms pro Bild. Die GIFs laufen 2,52 s und zeigen die Bewegung auf neutralem Grau (`#808080`). Jedes Quellpixel füllt 3 × 3 Pixel im 384 × 384 px großen Vorschaufenster.

| Objekt | Icon · 128 × 128 | Sheet · 1536 × 640 | Lauf-GIF | Fußpunkt | Unterkante |
|---|---|---|---|---|---|
| Sumpfkoloss · Natur | [![Icon](icon-sumpfkoloss.png)<br>icon-sumpfkoloss.png](icon-sumpfkoloss.png) | [sprite-sumpfkoloss.png](sprite-sumpfkoloss.png) | [preview-sumpfkoloss.gif](preview-sumpfkoloss.gif) | (64, 115) | y = 114 |
| Lianen-Affe ✈ · Natur | [![Icon](icon-lianen-affe.png)<br>icon-lianen-affe.png](icon-lianen-affe.png) | [sprite-lianen-affe.png](sprite-lianen-affe.png) | [preview-lianen-affe.gif](preview-lianen-affe.gif) | (64, 115) | y = 88–104 |
| Blütenfee · Natur | [![Icon](icon-bluetenfee.png)<br>icon-bluetenfee.png](icon-bluetenfee.png) | [sprite-bluetenfee.png](sprite-bluetenfee.png) | [preview-bluetenfee.gif](preview-bluetenfee.gif) | (64, 115) | y = 114 |
| Voltkäfer · Blitz | [![Icon](icon-voltkaefer.png)<br>icon-voltkaefer.png](icon-voltkaefer.png) | [sprite-voltkaefer.png](sprite-voltkaefer.png) | [preview-voltkaefer.gif](preview-voltkaefer.gif) | (64, 115) | y = 114 |
| Kettengeist · Blitz | [![Icon](icon-kettengeist.png)<br>icon-kettengeist.png](icon-kettengeist.png) | [sprite-kettengeist.png](sprite-kettengeist.png) | [preview-kettengeist.gif](preview-kettengeist.gif) | (64, 115) | y = 114 |
| Sturmkrähe ✈ · Blitz | [![Icon](icon-sturmkraehe.png)<br>icon-sturmkraehe.png](icon-sturmkraehe.png) | [sprite-sturmkraehe.png](sprite-sturmkraehe.png) | [preview-sturmkraehe.gif](preview-sturmkraehe.gif) | (64, 115) | y = 91–107 |
| Gewitterhexe · Blitz | [![Icon](icon-gewitterhexe.png)<br>icon-gewitterhexe.png](icon-gewitterhexe.png) | [sprite-gewitterhexe.png](sprite-gewitterhexe.png) | [preview-gewitterhexe.gif](preview-gewitterhexe.gif) | (64, 115) | y = 114 |
| Sturmbrecher · Blitz | [![Icon](icon-sturmbrecher.png)<br>icon-sturmbrecher.png](icon-sturmbrecher.png) | [sprite-sturmbrecher.png](sprite-sturmbrecher.png) | [preview-sturmbrecher.gif](preview-sturmbrecher.gif) | (64, 115) | y = 114 |
| Tiefsee-Angler · Wasser | [![Icon](icon-tiefsee-angler.png)<br>icon-tiefsee-angler.png](icon-tiefsee-angler.png) | [sprite-tiefsee-angler.png](sprite-tiefsee-angler.png) | [preview-tiefsee-angler.gif](preview-tiefsee-angler.gif) | (64, 115) | y = 114 |
| Schaumkrabbe · Wasser | [![Icon](icon-schaumkrabbe.png)<br>icon-schaumkrabbe.png](icon-schaumkrabbe.png) | [sprite-schaumkrabbe.png](sprite-schaumkrabbe.png) | [preview-schaumkrabbe.gif](preview-schaumkrabbe.gif) | (64, 115) | y = 114 |
| Strudelbeschwörer · Wasser | [![Icon](icon-strudelbeschwoerer.png)<br>icon-strudelbeschwoerer.png](icon-strudelbeschwoerer.png) | [sprite-strudelbeschwoerer.png](sprite-strudelbeschwoerer.png) | [preview-strudelbeschwoerer.gif](preview-strudelbeschwoerer.gif) | (64, 115) | y = 114 |
| Mirage-Dschinn · Sand/Sonne | [![Icon](icon-mirage-dschinn.png)<br>icon-mirage-dschinn.png](icon-mirage-dschinn.png) | [sprite-mirage-dschinn.png](sprite-mirage-dschinn.png) | [preview-mirage-dschinn.gif](preview-mirage-dschinn.gif) | (64, 115) | y = 114 |
| Sonnenfalke ✈ · Sand/Sonne | [![Icon](icon-sonnenfalke.png)<br>icon-sonnenfalke.png](icon-sonnenfalke.png) | [sprite-sonnenfalke.png](sprite-sonnenfalke.png) | [preview-sonnenfalke.gif](preview-sonnenfalke.gif) | (64, 115) | y = 90–105 |
| Oasenwächter · Sand/Sonne | [![Icon](icon-oasenwaechter.png)<br>icon-oasenwaechter.png](icon-oasenwaechter.png) | [sprite-oasenwaechter.png](sprite-oasenwaechter.png) | [preview-oasenwaechter.gif](preview-oasenwaechter.gif) | (64, 115) | y = 114 |
| Dünenwurm · Sand/Sonne | [![Icon](icon-duenenwurm.png)<br>icon-duenenwurm.png](icon-duenenwurm.png) | [sprite-duenenwurm.png](sprite-duenenwurm.png) | [preview-duenenwurm.gif](preview-duenenwurm.gif) | (64, 115) | y = 114 |
| Zeitläufer · Licht/Zeit | [![Icon](icon-zeitlaeufer.png)<br>icon-zeitlaeufer.png](icon-zeitlaeufer.png) | [sprite-zeitlaeufer.png](sprite-zeitlaeufer.png) | [preview-zeitlaeufer.gif](preview-zeitlaeufer.gif) | (64, 115) | y = 114 |
| Zeitdieb · Licht/Zeit | [![Icon](icon-zeitdieb.png)<br>icon-zeitdieb.png](icon-zeitdieb.png) | [sprite-zeitdieb.png](sprite-zeitdieb.png) | [preview-zeitdieb.gif](preview-zeitdieb.gif) | (64, 115) | y = 114 |
| Uhrwerk-Wächter · Licht/Zeit | [![Icon](icon-uhrwerk-waechter.png)<br>icon-uhrwerk-waechter.png](icon-uhrwerk-waechter.png) | [sprite-uhrwerk-waechter.png](sprite-uhrwerk-waechter.png) | [preview-uhrwerk-waechter.gif](preview-uhrwerk-waechter.gif) | (64, 115) | y = 114 |
| Chronomant · Licht/Zeit | [![Icon](icon-chronomant.png)<br>icon-chronomant.png](icon-chronomant.png) | [sprite-chronomant.png](sprite-chronomant.png) | [preview-chronomant.gif](preview-chronomant.gif) | (64, 115) | y = 114 |
| Sturmrufer · Wind/Wolken | [![Icon](icon-sturmrufer.png)<br>icon-sturmrufer.png](icon-sturmrufer.png) | [sprite-sturmrufer.png](sprite-sturmrufer.png) | [preview-sturmrufer.gif](preview-sturmrufer.gif) | (64, 115) | y = 114 |
| Geist (Federgeist / Nebelgeist) ✈ · Wind/Wolken | [![Icon](icon-geist.png)<br>icon-geist.png](icon-geist.png) | [sprite-geist.png](sprite-geist.png) | [preview-geist.gif](preview-geist.gif) | (64, 115) | y = 93–108 |
| Splitterfalke ✈ · Kristall | [![Icon](icon-splitterfalke.png)<br>icon-splitterfalke.png](icon-splitterfalke.png) | [sprite-splitterfalke.png](sprite-splitterfalke.png) | [preview-splitterfalke.gif](preview-splitterfalke.gif) | (64, 115) | y = 90–106 |

### Zuordnung zum Konzeptbuch

Grundlage ist das Konzeptbuch vom 30. Dezember 2026, Kapitel 6, insbesondere die fünf Elementarblätter auf den Seiten 12–14 und das Kristallblatt auf Seite 14. Bei mehreren unbeschrifteten Motiven folgt die Zuordnung den Rollen und Erkennungsmerkmalen aus dem Auftrag.

- **Natur und Blitz** · Der moosbewachsene Sumpfkoloss, die Gewitterhexe, der gehörnte Sturmbrecher und der Voltkäfer folgen Blatt 1. Lianen-Affe, Blütenfee, Kettengeist und Sturmkrähe folgen Blatt 3.
- **Wasser und Sand** · Schaumkrabbe und Strudelbeschwörer stammen von Blatt 1, Dünenwurm und Mirage-Dschinn von Blatt 2. Blatt 4 liefert Tiefsee-Angler, Sonnenfalke und das Oasenmotiv. Beim Oasenwächter erscheinen die Palme und das Schild gemäß Auftrag.
- **Licht und Wind** · Die Rüstung mit Uhr im Brustpanzer auf Blatt 2 bildet die Grundlage des laufenden Uhrwerk-Wächters. Zeitläufer, Zeitdieb, Chronomant, Sturmrufer und Geist folgen Blatt 5. Der Zeitdieb trägt die im Auftrag genannte Sanduhr. Federgeist und Nebelgeist nutzen gemeinsam `sprite-geist.png`.
- **Kristall** · Auf dem vorhandenen Kristallblatt ist kein einzelner Splitterfalke abgebildet. Der Falke verwendet die hellen, irisierenden Splitter und das cyanfarbene Leuchten dieses Blatts. Ein exakter Vergleich mit einer eigenen Falkenvorlage steht aus.

Die fünf Flieger sind Lianen-Affe, Sturmkrähe, Sonnenfalke, Geist und Splitterfalke. Bei den übrigen Einheiten reicht ein Körperteil oder das zugehörige Element bis y = 114. Beim Kettengeist ist es die Kette, beim Tiefsee-Angler die untere Flosse und beim Sturmrufer die Windhose.

## Teil B · 21 Duelltürme

Die drei Stufen jeder Familie messen in der Idle-Zeile **98, 105 und 111 Pixel**. Das entspricht rund 77 %, 82 % und 87 % der Zellenhöhe. Die erste Stufe zeigt den Grundkörper, die zweite vergrößert die seitlichen Verstärkungen und die dritte erweitert die Krone und die äußeren Aufbauten. In Zeile 4 reißen die Oberflächen auf. In Zeile 5 brechen die Aufbauten auseinander, während der Sockel an Ort und Stelle bleibt.

Die Vorlagen stehen in Kapitel 5 des Konzeptbuchs. Blatt 1 auf Seite 8 zeigt den smaragdenen, topasenen, azurenen und amethystenen Turm. Blatt 2 auf Seite 9 zeigt den silbernen und den goldenen Turm sowie Castrum Nocturnus. Für die neutrale Kristallfraktion gibt es auf diesen Seiten keine eigene Turmabbildung. Die drei Kristallstufen sind daher aus den weißen Splittern des Kristallblatts auf Seite 14 und den Stufenmerkmalen aus dem Auftrag abgeleitet. Ihre exakte Übereinstimmung mit einem separaten Turmblatt ist offen.

| Element | Erkennungsmerkmale und Ausbau | Aktion |
|---|---|---|
| Kristall | Helles Prisma, seitliche Splitter, vielteilige Kristallkrone | Einzelne Splitter und gefächerte Salven |
| Natur | Gewundene Stämme, Moos, Holzgalerien, Laternen, Smaragdkrone | Eine Ranke oder zwei peitschende Ranken |
| Blitz | Dunkles Mauerwerk mit Spitzbögen, Flanken und Amethystspitzen | Blitz und verzweigter Mehrfachschlag |
| Wasser | Heller Stein, blaue Kristallkrone, Wasserauslässe und seitliche Türmchen | Wasserstrahl und stärkerer Schwall |
| Sand/Sonne | Runde Sandsteinstufen, Topase, aufrechte Sonnenscheibe | Gebündelter Sonnenstrahl und seitliche Strahlen |
| Licht/Zeit | Weiß und Gold, Uhrscheibe, barocke Säulen und flankierende Kuppeln | Rotierender Zeitimpuls mit einem oder zwei Ringen |
| Wind/Wolken | Silberne Wendeltreppe, rotierende Windradsegel, seitliche Spitzen | Böe und mehrschichtiger Wirbel |

| Objekt | Icon · 128 × 128 | Sheet · 1536 × 640 | Fußpunkt | Unterkante |
|---|---|---|---|---|
| Kristall · Stufe 1 | [![Icon](icon-turm-kristall-1.png)<br>icon-turm-kristall-1.png](icon-turm-kristall-1.png) | [sprite-turm-kristall-1.png](sprite-turm-kristall-1.png) | (64, 115) | y = 114 |
| Kristall · Stufe 2 | [![Icon](icon-turm-kristall-2.png)<br>icon-turm-kristall-2.png](icon-turm-kristall-2.png) | [sprite-turm-kristall-2.png](sprite-turm-kristall-2.png) | (64, 115) | y = 114 |
| Kristall · Stufe 3 | [![Icon](icon-turm-kristall-3.png)<br>icon-turm-kristall-3.png](icon-turm-kristall-3.png) | [sprite-turm-kristall-3.png](sprite-turm-kristall-3.png) | (64, 115) | y = 114 |
| Natur · Stufe 1 | [![Icon](icon-turm-natur-1.png)<br>icon-turm-natur-1.png](icon-turm-natur-1.png) | [sprite-turm-natur-1.png](sprite-turm-natur-1.png) | (64, 115) | y = 114 |
| Natur · Stufe 2 | [![Icon](icon-turm-natur-2.png)<br>icon-turm-natur-2.png](icon-turm-natur-2.png) | [sprite-turm-natur-2.png](sprite-turm-natur-2.png) | (64, 115) | y = 114 |
| Natur · Stufe 3 | [![Icon](icon-turm-natur-3.png)<br>icon-turm-natur-3.png](icon-turm-natur-3.png) | [sprite-turm-natur-3.png](sprite-turm-natur-3.png) | (64, 115) | y = 114 |
| Blitz · Stufe 1 | [![Icon](icon-turm-blitz-1.png)<br>icon-turm-blitz-1.png](icon-turm-blitz-1.png) | [sprite-turm-blitz-1.png](sprite-turm-blitz-1.png) | (64, 115) | y = 114 |
| Blitz · Stufe 2 | [![Icon](icon-turm-blitz-2.png)<br>icon-turm-blitz-2.png](icon-turm-blitz-2.png) | [sprite-turm-blitz-2.png](sprite-turm-blitz-2.png) | (64, 115) | y = 114 |
| Blitz · Stufe 3 | [![Icon](icon-turm-blitz-3.png)<br>icon-turm-blitz-3.png](icon-turm-blitz-3.png) | [sprite-turm-blitz-3.png](sprite-turm-blitz-3.png) | (64, 115) | y = 114 |
| Wasser · Stufe 1 | [![Icon](icon-turm-wasser-1.png)<br>icon-turm-wasser-1.png](icon-turm-wasser-1.png) | [sprite-turm-wasser-1.png](sprite-turm-wasser-1.png) | (64, 115) | y = 114 |
| Wasser · Stufe 2 | [![Icon](icon-turm-wasser-2.png)<br>icon-turm-wasser-2.png](icon-turm-wasser-2.png) | [sprite-turm-wasser-2.png](sprite-turm-wasser-2.png) | (64, 115) | y = 114 |
| Wasser · Stufe 3 | [![Icon](icon-turm-wasser-3.png)<br>icon-turm-wasser-3.png](icon-turm-wasser-3.png) | [sprite-turm-wasser-3.png](sprite-turm-wasser-3.png) | (64, 115) | y = 114 |
| Sand/Sonne · Stufe 1 | [![Icon](icon-turm-sand-1.png)<br>icon-turm-sand-1.png](icon-turm-sand-1.png) | [sprite-turm-sand-1.png](sprite-turm-sand-1.png) | (64, 115) | y = 114 |
| Sand/Sonne · Stufe 2 | [![Icon](icon-turm-sand-2.png)<br>icon-turm-sand-2.png](icon-turm-sand-2.png) | [sprite-turm-sand-2.png](sprite-turm-sand-2.png) | (64, 115) | y = 114 |
| Sand/Sonne · Stufe 3 | [![Icon](icon-turm-sand-3.png)<br>icon-turm-sand-3.png](icon-turm-sand-3.png) | [sprite-turm-sand-3.png](sprite-turm-sand-3.png) | (64, 115) | y = 114 |
| Licht/Zeit · Stufe 1 | [![Icon](icon-turm-licht-1.png)<br>icon-turm-licht-1.png](icon-turm-licht-1.png) | [sprite-turm-licht-1.png](sprite-turm-licht-1.png) | (64, 115) | y = 114 |
| Licht/Zeit · Stufe 2 | [![Icon](icon-turm-licht-2.png)<br>icon-turm-licht-2.png](icon-turm-licht-2.png) | [sprite-turm-licht-2.png](sprite-turm-licht-2.png) | (64, 115) | y = 114 |
| Licht/Zeit · Stufe 3 | [![Icon](icon-turm-licht-3.png)<br>icon-turm-licht-3.png](icon-turm-licht-3.png) | [sprite-turm-licht-3.png](sprite-turm-licht-3.png) | (64, 115) | y = 114 |
| Wind/Wolken · Stufe 1 | [![Icon](icon-turm-wind-1.png)<br>icon-turm-wind-1.png](icon-turm-wind-1.png) | [sprite-turm-wind-1.png](sprite-turm-wind-1.png) | (64, 115) | y = 114 |
| Wind/Wolken · Stufe 2 | [![Icon](icon-turm-wind-2.png)<br>icon-turm-wind-2.png](icon-turm-wind-2.png) | [sprite-turm-wind-2.png](sprite-turm-wind-2.png) | (64, 115) | y = 114 |
| Wind/Wolken · Stufe 3 | [![Icon](icon-turm-wind-3.png)<br>icon-turm-wind-3.png](icon-turm-wind-3.png) | [sprite-turm-wind-3.png](sprite-turm-wind-3.png) | (64, 115) | y = 114 |

## Selbstprüfung

- Alle 43 Sheets wurden nach dem PNG-Export erneut eingelesen. 2580 Zellen geprüft, davon 1806 belegt und 774 vollständig transparent. Oben, links und rechts bleibt in jeder Zelle ein transparenter Rand.
- Die 38 bodengebundenen Motive erreichen in jedem belegten Bild y = 114. Die fünf Flieger enden in allen 210 Bildern spätestens bei y = 108. Die Zeilen 115 bis 127 sind überall transparent.
- Alle 43 Icons stimmen in Farbe und Alpha mit der ersten Idle-Zelle überein. Alle 792 dekodierten GIF-Bilder wurden auf neutralem Grau mit der vergrößerten Laufzeile verglichen. Es gab keine Pixelabweichung.
- Die 21 Türme erreichen in den ersten vier Zeilen mindestens 96 px Höhe. In Zeile 5 sinken sie beim Einsturz bis auf die Trümmer zusammen.

Die Prüfung erfolgte an den exportierten Grafiken. Die Einbindung und der Test im laufenden Spiel sind separat vorgesehen.
