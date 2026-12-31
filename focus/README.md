# Amedina – Die Sieben Türme · Alpha 0.18.3

Spielstand der Entwicklung vom 31.12.2026 auf Grundlage der Alpha 0.18.2. Die 101 eingebetteten Medien bleiben unverändert. Die Version lässt sich offline als einzelne HTML-Datei starten.

## Erstellung und Tests

Im entpackten Ordner erzeugt `python3 build.py` die Datei Amedina.html. Python 3 benötigt keine Zusatzpakete. Für die Tests wurden Node.js 24, @napi-rs/canvas 0.1.100 und FFmpeg mit libx264 verwendet.

```sh
node tests/board.cjs
node tests/campaign.cjs
node tests/warnings.cjs
mkdir -p frames
seq 0 69 | xargs -n 4 node tests/motion.cjs frames
```

Der letzte Test erzeugt JPEGs, Messwerte und 70 stumme MP4-Dateien. Der Befehl `python3 audit.py` erzeugt daraus den Abnahmebogen. Der gesondert ausgelieferte Abnahmebogen lässt sich im selben Verzeichnis mit `node tests/audit.cjs` auf die Auswahl der 70 Videos und 292 Standbilder prüfen. Die fünf Belastungsbilder stammen aus Alpha 0.18.1.

## Visuelle Prüfung

In Einstellungen oder Pause schaltet „Umgebung“ zwischen normaler Geschwindigkeit, 35 Prozent und Stillstand um. Ohne eigene Auswahl gilt bei systemweit reduzierter Bewegung „Still“. Die Kampfzeit läuft unabhängig davon. Die Umgebung hält bei Pause und in ausgeblendeten Tabs an. Die Himmels- und Landschaftseffekte werden vor den Wegmarken gezeichnet.

70 Missionen wurden simuliert. Der Vergleich der ortsspezifischen Effektebene bei 0 und 1,7 Sekunden belegt Bewegung, keine künstlerische Freigabe. Die Randbereiche zweier Bauplätze überschneiden sich in 1-1 und 1-2. Die Auswahl nach geringstem Abstand bestand die Koordinatentests. Auf Touchscreens gezielt die Zwischenräume prüfen.

Für die endgültige Abnahme je Mission den Kampf samt Warnungen unter Last sichten und im DEV-Gerätetest mit Maus und Touch auf echten Geräten prüfen. Den Spielstand vor und nach dem Test vergleichen. Protokolle im Abnahmebogen importieren, Befund dokumentieren und JSON exportieren. Phase 2 bleibt bis zur vollständigen Einzelabnahme gesperrt.

## Auswahl und Bossanzeigen in 0.18.3

Beim Drücken zeigen türkise Ecken den nächsten eigenen Platz innerhalb der bisherigen Trefferfläche. Die goldenen Ecken kennzeichnen die bestätigte Auswahl. Nach dem Fokussieren des Spielfelds wechseln die Pfeiltasten in der Reihenfolge von oben nach unten, bei gleicher Höhe von links nach rechts. Tab führt zu den Aktionen. Der DEV-Gerätetest wertet weiterhin ausschließlich reale Maus- oder Touch-Eingaben.

Alle 70 Ausschnitte der ausgewählten Plätze und die sieben Kopfzeilen der Bosswellen wurden am Canvas-Bild verglichen. Die Stichprobe zeigt je einen der zwei am engsten benachbarten Plätze und die erste Bossphase. In 4-10 bleiben die fünf Ladungen links neben der Kopfzeile frei. Die Prüfung umfasst keine physische Tastatur, kein reales Touchgerät und keinen vollständigen Durchlauf aller Bossphasen im Browser.

Die Datei audit-template.html ist ein Zwischenstand für den Generator. Nur den fertigen Abnahmebogen öffnen.
