# Amedina – Die Sieben Türme

Alpha 0.18.0 · Phase 1 läuft · 70 Storymissionen

Im entpackten Projektordner mit Python 3 `python3 build.py` ausführen und die erzeugte Amedina.html im Browser öffnen. Die HTML-Datei läuft offline. Vor einem Versionswechsel den Reisepass sichern. Über DEV können die Missionen ohne Fortschritt in der regulären Kampagne getestet werden.

## Gestaltung

Der Grafikstandard gilt auch für spätere Überarbeitungen. Die Einzelabnahme bleibt offen, bis alle fünf Kriterien in jeder Mission erfüllt und dokumentiert sind. Für 28 Orte wurden die Hintergrundbilder gegenüber Alpha 0.17.0 ersetzt. Die statischen Details entstehen in groundFinish und crossingFinish beim Aufbau des Spielfelds. firstFinish und placeMotion ergänzen die Animationen. Alle Wege, Positionen, Reichweiten und Schwierigkeitswerte bleiben unverändert.

## Prüfungen

- `node tests/board.cjs` vergleicht Wege und Plätze mit Alpha 0.16.7 und simuliert Eingaben auf zwei Spielfeldgrößen mit und ohne Weghilfe. Für die überlappenden Trefferflächen in 1-1 und 1-2 sind beide Seiten der Mittellinie geprüft. Die Wahl fällt auf den nächstgelegenen eigenen Platz.
- `node tests/campaign.cjs` simuliert alle 70 Missionen und prüft Medaillen und Reisepass.
- `node tests/scenes.cjs bilder 0 1 2 3 4 5 6 7 8 9` rendert das erste Kapitel. Dafür einen Ausgabeordner bilder anlegen und das Node-Paket @napi-rs/canvas bereitstellen. Für weitere Kapitel die Indizes in Zehnergruppen bis einschließlich 69 einsetzen. Die Bildsätze enthalten freie Karte, erste Welle, Weghilfe und gegebenenfalls Boss. Die Simulation prüft auch den regulären Speicherstand nach Verlassen des DEV-Modus.

Die Tests verwenden die aktuellen Projektdateien. Ein erfolgreicher simulierter Durchlauf ist keine Endabnahme. Reale Eingabe und Darstellung auf PC und Smartphone stehen aus. Phase 2 hat noch nicht begonnen.
