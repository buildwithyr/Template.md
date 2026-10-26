# Impeccable für neue Projekte

Impeccable von Paul Bakaus unterstützt UI-Design, Designreviews und Feinschliff.
Der vollständige Codex-Skill liegt in [.agents/skills/impeccable](../.agents/skills/impeccable).
Claude Code findet denselben Skill über einen relativen Symlink in
`.claude/skills/impeccable`. Beide greifen damit auf denselben Stand zu.

## Übernahme

1. `.agents/skills/impeccable/` und `third-party/impeccable/` vollständig ins Zielprojekt kopieren.
2. Für Claude Code zusätzlich `.claude/skills/impeccable` samt Symlink übernehmen.
   Unterstützt der Checkout keine Symlinks (etwa unter Windows), stattdessen den
   vollständigen Ordner aus `.agents/skills/impeccable/` nach `.claude/skills/impeccable/` kopieren.
3. Arbeitsregeln aus AGENTS.md/CLAUDE.md mit den bestehenden Projektregeln zusammenführen.
4. Coding-Werkzeug neu laden. Codex: `$impeccable init`; Claude Code: `/impeccable init`.
   Die tatsächliche Befehlsanzeige hängt vom Werkzeug ab; alternativ Impeccable im Auftrag ausdrücklich nennen.

`init` erfasst den Produktkontext in PRODUCT.md. Bei bestehenden Apps hält
`document` die tatsächliche Gestaltung in DESIGN.md fest. Bei neuen Apps werden
Farben, Typografie, Abstände und Komponenten passend zum jeweiligen Projekt bestimmt.
Dieses Template legt keinen Feenland-Stil für andere Apps fest.

## Typische Aufträge

| Befehl | Zweck |
| --- | --- |
| `critique` | Gestaltung und Verständlichkeit beurteilen |
| `audit` | Barrierefreiheit, Responsivität und technische UI-Qualität prüfen |
| `polish` | Bestehende Gestaltung verfeinern |
| `distill` | Überladene Oberflächen vereinfachen |
| `animate` | Passende, zurückhaltende Bewegungen ergänzen |
| `extract` | Gemeinsame Komponenten und Designwerte herausarbeiten |
| `adapt` | Oberfläche für andere Bildschirmgrößen anpassen |

Beispiel: „Nutze Impeccable critique für die Startseite. Zuerst nur bewerten.“
Für Änderungen: „Nutze Impeccable polish; bestehende Funktionen und die visuelle Identität erhalten.“

## Ausführung und Grenzen

- Dieses Repository speichert den Skill; es installiert ihn nicht automatisch in ChatGPT
  und überträgt ihn nicht automatisch in bestehende Projekte.
- Der mitgelieferte Launcher lädt bei erster tatsächlicher Ausführung eine versionierte
  Engine aus den offiziellen GitHub-Releases herunter. Netzwerk und passende Ausführungsrechte
  sind dafür erforderlich. Bei blockierter Ausführung sieht der Skill einen manuellen Fallback vor.
- Automatische Hooks wurden nicht eingerichtet. Live-Browser-Funktionen benötigen zusätzliche
  lokale Voraussetzungen; siehe die mitgelieferten Referenzen.
- Impeccable selbst ist Open Source. Die Nutzung des Coding-Assistenten unterliegt dessen
  Tarif und Kontingent. Externe Generierungsdienste oder sonstige kostenpflichtige Aufrufe
  nur nach ausdrücklicher Freigabe; deren Verfügbarkeit wird hier nicht zugesichert.
- Projektvorgaben und der konkrete Auftrag bestimmen den Umfang. Bei Verwaltungs- und
  Notiz-Apps haben ruhige Bedienung und vertraute iOS-Muster Vorrang vor dekorativen Effekten.

## Herkunft und Aktualisierung

- Quelle: https://github.com/pbakaus/impeccable
- Übernommener Commit: `3671d50f0ac9a662ce0615e85a256110c9cd720b`
- Importdatum: 2026-10-26
- Lizenz: [Apache-2.0](../third-party/impeccable/LICENSE)
- Weitere Hinweise: [NOTICE.md](../third-party/impeccable/NOTICE.md)
- Inspiration für die Auswahl: Christopher P. Holders Feenland Mathezauber.
  Es wurden keine Feenland-Bilder, Figuren oder App-Dateien übernommen.

Aktualisierungen bewusst aus dem offiziellen Repository übernehmen, denselben
Skill-Ordner samt Referenzen und Skripten aktualisieren, Herkunfts-Commit nachführen
und den Diff prüfen. Lokale Kopien für Claude Code bei Bedarf ebenfalls aktualisieren.
