# Amedina – Die Sieben Türme

Alpha 0.17.0 · Phase 1 · Storykampagne

Im entpackten Ordner mit Python 3 `python3 build.py` ausführen und die erzeugte Amedina.html im Browser öffnen. Die HTML-Datei läuft offline. Vor einem Versionswechsel den Reisepass sichern. Über DEV können die Missionen ohne Fortschritt in der regulären Kampagne getestet werden.

## Grafik

Die 70 Missionen nutzen ortsbezogene Animationen und Effekte. 3-3 hat ein neues Küstenbild mit animiertem Leuchtturm und einer Brücke entlang der bestehenden Route. Die anderen Karten nutzen ihre bisherigen Hintergrundbilder. Die zusätzlichen statischen Wegdetails werden beim Laden der Karte gezeichnet. Die Funktionen earlyScenery, coastalLights und lateScenery ergänzen die Animationen unter den Spielfiguren.

## Prüfungen

Beide Tests lesen die aktuelle game.js direkt ein. Node.js genügt.

- `node tests/board.cjs` vergleicht Wege und Plätze mit Alpha 0.16.7 und simuliert Eingaben auf zwei Spielfeldgrößen mit und ohne Weghilfe.
- `node tests/campaign.cjs` simuliert alle 70 Missionen und prüft Medaillen und Reisepass.

Die Mittelpunkte der Bauplätze sind eindeutig anwählbar. Bei 1-1 und 1-2 überlappen sich am Rand jeweils zwei Trefferflächen wie im Ausgangsstand. Live-Tests auf PC und Smartphone stehen aus. Phase 2 betrifft die Balance, vor allem 7-2 und 7-6.
