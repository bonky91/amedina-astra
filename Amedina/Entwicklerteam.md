# Amedina – Die Sieben Türme
## Entwicklerteam · Alpha 0.16.7 · 31.12.2026

Ich koordiniere die drei Fachrollen, prüfe die Ergebnisse und führe Änderungen zusammen. Die Kampagne mit sieben Kapiteln hat Vorrang. Unendlichkeit und Online-Duell bleiben zurückgestellt.

| Rolle | Erster Prüfauftrag | Folgeaufgabe |
| --- | --- | --- |
| Technik und Integration | Build und Archiv abgleichen | Änderungen zusammenführen und Gesamtprüfung wiederholen |
| grafik | Übergang von den Drei Meereshöhlen zum nächsten Spielfeld prüfen | G01 · Steinerner Leuchtturm |
| balance | 70 Missionen simulieren und Ausreißer identifizieren | B01 · Kapitel 7 |
| qa | Start und Bedienung auf PC und Mobilgeräten prüfen | Q01 · Gerätetest |

## Ausgangsstand

Der Neubau in einer Arbeitskopie stimmt bytegenau mit der vorhandenen HTML-Datei überein. Alle 105 Einträge des Quellarchivs stimmen mit den Arbeitsdateien überein. Die JavaScript-Syntaxprüfung war erfolgreich.

## Offene Aufgaben

### B01 · Schwierigkeit in Kapitel 7 vergleichen

Die Simulation mit einer Strategie endete in 7-2 mit 9 und in 7-6 mit 7 von 20 Lebenspunkten. Beide Missionen ergaben einen Stern. Alle 70 Missionen, 50 Medaillen und der Reisepass-Test bestanden.

Der Balance-Agent vergleicht 7-1 bis 7-3 und 7-5 bis 7-7 mit zwei festen Baufolgen. Er protokolliert Baufolge, Verluste pro Welle, Restleben und Sterne. Eine Anpassung kommt infrage, wenn beide Strategien am selben Abschnitt deutlich einbrechen.

### G01 · Steinerner Leuchtturm in 3-3

Der Grafik-Agent nutzt 3-2 als Referenz. Er prüft, wie sich die sieben Bauplätze ins Küstenmotiv einfügen, wie bewegtes Wasser den Eingang markiert und wie das Leuchtfeuer bei der Orientierung hilft. Der Vorschlag beruht auf einer Codeprüfung. Wegverlauf und Reichweiten bleiben erhalten.

QA prüft mit und ohne Weghilfe, ob alle sieben Plätze einzeln anwählbar und die Gegner auch im Licht des Leuchtfeuers erkennbar sind.

### Q01 · Layout und Bedienung zuerst prüfen

Die statische Prüfung weist bei 1920 × 1080 auf möglichen horizontalen Überlauf hin. Bei 390 × 844 greift das einspaltige Layout. Der lokale Chromium-Starter fand keine Browserdatei. Ein Live-Test steht aus.

QA öffnet auf beiden Bildschirmgrößen Mission 1-1 im DEV-Modus, baut einen Turm, pausiert und setzt das Spiel fort. Alle Bedienelemente sollen ohne seitliches Scrollen erreichbar bleiben. Vorher und nachher den Kampagnenstand vergleichen. Browser, Gerät, Bildschirmgröße und Ergebnis je Schritt protokollieren.

## Zusammenarbeit

Grafik und Balance benennen vor parallelen Änderungen an `game.js` die betroffenen Funktionen. Die technische Leitung koordiniert Überschneidungen und erzeugt die HTML-Datei mit `python3 build.py` im Projektordner. QA prüft anschließend den gemeinsamen Build. Vor einem Versionswechsel den regulären Reisepass sichern.

Die aktuelle Simulation `runall16` im übergeordneten Arbeitsbereich enthält eine Kopie des Spielcodes. Vor neuen Tests diese Kopie mit dem aktuellen Stand abgleichen und bei Änderungen aktualisieren.
