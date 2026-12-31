# Amedina – Die Sieben Türme

**Vollständiger Workspace für Merlin · Vergleichsstand 0.18.4**

Dieser Branch enthält ein Git-Bundle in 87 Teilen. Darin liegen die 3.402 unveränderten Projekteinträge und die zusätzliche README.md mit Ordnerstruktur und Dateiliste. Die vier gesicherten Ergänzungen aus 0.18.5 liegen separat im Hauptverzeichnis. Auf `main` ist eine Auswahl direkt einsehbar.

## Arbeitsstand wiederherstellen

Git und ein Dateisystem mit Unterscheidung zwischen Groß- und Kleinschreibung verwenden, z. B. das Linux-Dateisystem in WSL. Unter Windows können `Lanes.jpg` und `lanes.jpg` sonst kollidieren. Im Terminal in einem neuen Ordner ausführen.

```bash
git clone --depth 1 --single-branch --branch workspace-bundle https://github.com/bonky91/amedina-astra.git transport
cat transport/parts/part-??? > Amedina.bundle
git clone -b main Amedina.bundle Amedina
git -C Amedina rev-parse HEAD
git -C Amedina ls-tree -r --name-only HEAD | wc -l
```

Der lokale Branch `main` im Ordner `Amedina` enthält den vollständigen Stand aus dem Bundle. Der Ordner `transport` enthält die Übertragungsdateien.

| Prüfung | Sollwert |
| --- | --- |
| Commit | `48ff1bfffa44ad19ae515e3822b9c1e505cb78c6` |
| Git-Baum | `17dd8b2206bf1f66dd63a3ce6ebf43637e2371c5` |
| Einträge | 3.403 einschließlich README.md |
| Bundle | 933.522.086 Bytes |
| SHA-256 des Bundles | `524e2e0c509133c4e16071c12ecdf91d0abd5057fd6eddec216667dfbec263e5` |

## Start und Vergleich

`Amedina/siege/Amedina-0.18.4.html` lokal im Browser öffnen. Die visuelle Prüfung liegt in `Amedina/siege/Amedina-Abnahme-0.18.4.html`. Die Entwicklungsreihenfolge und vollständige Dateiliste stehen in `Amedina/README.md`. Für den unveränderten Vergleich zuerst den Git-Baum prüfen und Tests in einer separaten Kopie ausführen.
