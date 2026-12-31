# Amedina – Die Sieben Türme · Alpha 0.18.4

Die Version baut auf Alpha 0.18.3 auf. Phase 1 ist offen. Der Grafikstandard gilt für jede Einzelmission.

## Offline starten und prüfen

Mit Python 3 erzeugt `python3 build.py` die spielbare Datei Amedina.html. Die Medien sind eingebettet. Für die automatisierten Prüfungen werden Bash, Node.js 24, @napi-rs/canvas 0.1.100, FFmpeg mit libx264 und Python 3 benötigt. `bash verify.sh` startet die Prüfläufe und erzeugt den Abnahmebogen. Das Skript überschreibt lokale Prüfbilder und Protokolle im entpackten Testordner. Die im ZIP enthaltenen JSON-Messwerte und Protokolle dokumentieren die ausgelieferte Fassung.

## Änderungen

- In Bossphasen 2 und 3 sind Siegel, Restzeit und eine abnehmende Zeitleiste auf der Karte sichtbar. Das Aktionsfeld zum Brechen bleibt außerhalb der scrollenden Liste. Die Kosten bleiben bei 20 Mana.
- Für reguläre Gegner werden Lebensbalken gesammelt und nach den Figuren gezeichnet. Bei Platzmangel wird der Balken verkürzt oder versetzt. Der dargestellte Anteil bleibt proportional zur Gesundheit. Die Weggeometrie, Bauplätze und Spielbalance bleiben unverändert.
- Pro Mission gibt es im Abnahmebogen eine dichte Schlusswelle. Für die sieben Enden gibt es zusätzlich drei Ansichten der späteren Bossphasen. Der Bogen enthält 378 aktuelle Standbilder sowie 70 dreisekündige Clips. Die fünf alten künstlich bestückten Szenen wurden ersetzt.
- Die Pfeiltasten wechseln nach Fokus auf die Karte zwischen eigenen Plätzen. Die Vorschau erscheint türkis und die Auswahl goldfarben. Das Pausenmenü steuert die Umgebungsgeschwindigkeit unabhängig vom Spieltempo.

## Prüfgrenzen und nächste Schritte

Die Prüfung der Schlusswellen nimmt unter DEV-Schutz im Sekundenabstand 16 Stichproben je Mission. Sie vergleicht die Rechtecke der neu erfassten Lebensbalken innerhalb desselben Bildes vor und nach ihrer Platzierung. 11.526 Balken in 1.120 Stichproben ergaben 1.221 überlappende Paare vor und null nach der Platzierung. Spezialobjekte und Fremdüberdeckungen etwa durch Geschosse sind darin nicht enthalten. Die Messung belegt keine vollständige Lesbarkeit in Bewegung. In 3-9 sind lange Gruppen besonders eng. In 2-10 und 3-10 die Nähe zum Boss, in 4-10 das Ladungssymbol prüfen.

Die Phasentests setzen die Bossgesundheit auf 55 und 25 Prozent. Der Code löst die Übergänge aus. Auf Reise und Meister wurden die Fristen, die Mana-Schwelle, erfolgreiches Brechen sowie Ablauf ohne Eingriff geprüft. Die 70 Auswahlszenen und alle 70 dichten Wellen liegen im Bogen vor. Die Sichtung der Übersicht ist keine endgültige Freigabe. Der Abnahmebogen exportiert Eingaben als JSON.

Als Nächstes sind die zeitliche Stabilität der Balken, die Lesbarkeit unter Beschuss, die Aktionsliste auf kleinen Bildschirmen und die reale Bedienung zu prüfen. Für 1-1 und 1-2 auch Zwischenräume der Bauplätze kontrollieren. Es gab keinen echten Browser- oder Gerätelauf. Die drei bisherigen Vorprüfungen im Bogen bleiben vorläufig.
