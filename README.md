# Projekt-Template für Codex/ChatGPT und Claude Code

Kompakte Arbeitsanweisungen und eine laufend gepflegte Codeübersicht für Yannicks Projekte.

## Dateien

- [AGENTS.md](./AGENTS.md): zentrale Arbeitsregeln und Vorlage für die grobe Codeübersicht.
- [CLAUDE.md](./CLAUDE.md): Claude-Code-Einstieg mit Import von AGENTS.md.

Der bisherige Dateiname `Claude.md` wurde auf `CLAUDE.md` vereinheitlicht.

Dieses Repository enthält Dokumentationsvorlagen und den wiederverwendbaren Impeccable-Design-Skill samt Hilfsskripten, keinen Anwendungscode.

## Design-Skill Impeccable

- Vollständiger Skill unter `.agents/skills/impeccable/`.
- Claude Code nutzt denselben Stand über `.claude/skills/impeccable`.
- [Einrichtung, Befehle und Herkunft](./docs/impeccable.md).
- Lizenz und Dritthinweise unter `third-party/impeccable/`.

## In einem Projekt verwenden

1. AGENTS.md und bei Nutzung von Claude Code CLAUDE.md ins Projekt übernehmen.
   Bestehende projektspezifische Anweisungen integrieren und erhalten.
2. Die Platzhalter in AGENTS.md anhand des tatsächlichen Codes ausfüllen.
3. Bei jeder Entwicklungsaufgabe die betroffenen Angaben prüfen und bei relevanten
   Änderungen im selben Commit/PR aktualisieren.

Die Übersicht enthält Zweck, Funktionen, Architektur, wichtige Dateien,
Datenfluss, Speicherung, Entwicklung, Prüfungen und aktuelle Einschränkungen.
Sie bleibt kurz und beschreibt den aktuellen Stand.

Die Aktualisierung geschieht während der Entwicklungsarbeit. Es ist kein
zeitgesteuerter Hintergrunddienst eingerichtet. Änderungen an diesem Template
werden nicht automatisch in bestehende Projekte übertragen.

*Aktualisiert: 2026-10-26*
