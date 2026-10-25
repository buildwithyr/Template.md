# Projekt-Template für Codex/ChatGPT und Claude Code

Arbeitsregeln, Codeübersicht und wiederverwendbarer Design-Skill für Yannicks Projekte.

## Bestandteile

- [AGENTS.md](./AGENTS.md): gemeinsame Arbeitsregeln und Codeübersicht.
- [CLAUDE.md](./CLAUDE.md): Claude-Code-Einstieg mit Import von AGENTS.md.
- [PRODUCT.md](./PRODUCT.md): Vorlage für Produkt, Zielgruppe und Rahmenbedingungen.
- [DESIGN.md](./DESIGN.md): Vorlage für Bildwelt, Farben, Schrift, Komponenten und Bedienung.
- [.agents/skills/impeccable/SKILL.md](./.agents/skills/impeccable/SKILL.md):
  Impeccable 4.6.0 für Designarbeit und Oberflächenprüfung.
- [Herkunft und technische Grenzen](./docs/impeccable-source.md).

## In einem Projekt verwenden

1. AGENTS.md, bei Claude Code zusätzlich CLAUDE.md, PRODUCT.md, DESIGN.md und den
   vollständigen Ordner `.agents/skills/impeccable/` übernehmen.
2. Vorhandene Projektdateien integrieren, nicht blind ersetzen.
3. Produkt- und Designvorlagen aus dem tatsächlichen Projekt ausfüllen.
4. Bei UI-Aufgaben den Design-Skill verwenden; ansonsten nur relevante Arbeitsregeln lesen.
5. Dokumentation bei relevanten Änderungen im selben Commit/PR aktualisieren.

Beispielaufträge: „Prüfe diese Ansicht mit Impeccable critique“,
„Verbessere die mobilen Abstände mit adapt“ oder „Gib dieser Ansicht einen polish-Durchgang“.
Diese Begriffe sind Skill-Arbeitsweisen; ihre Anzeige als Slash-Commands hängt vom Werkzeug ab.

Der Launcher kann beim ersten Aufruf die gepinnte Engine herunterladen.
Automatische Hooks sind nicht vorinstalliert. In eingeschränkten Umgebungen stehen die
Markdown-Anleitungen zur Verfügung; Engine und Live-Funktionen sind separat zu prüfen.
Es sind keine Bilder, Feen-Farbpaletten, bezahlten APIs oder Anwendungsframeworks vorgegeben.

Änderungen an diesem Template werden nicht automatisch in bestehende Projekte übertragen.
Dieses Repository enthält keinen Anwendungscode.

*Aktualisiert: 2026-10-25*
