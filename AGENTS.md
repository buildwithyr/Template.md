# Projektanweisungen und Codeübersicht

Diese Datei ist der gemeinsame Einstieg für Codex/ChatGPT und Claude Code.
Lies sie zu Beginn einer Aufgabe. Die Übersicht beschreibt den tatsächlichen Code;
prüfe bei Unklarheiten die relevanten Quelldateien.

## Zusammenarbeit

- Antworte auf Deutsch, sachlich, direkt und knapp. Codebezeichner bleiben Englisch.
- Sei Sparringpartner: benenne konkrete Probleme und schlage bei Bedarf eine einfachere Lösung vor.
- Arbeite innerhalb des Auftrags selbstständig bis zum überprüften Ergebnis.
- Triff sinnvolle, reversible Annahmen. Frage nur bei wesentlicher Unklarheit,
  fehlendem Zugriff oder riskanten, nicht autorisierten Entscheidungen nach.
- Bestehende Funktionen, Designs, Animationen und Daten erhalten, sofern der Auftrag
  keine Änderung daran verlangt.
- Ändere nur, was für die Aufgabe erforderlich ist. Keine ungefragten Nebenprojekte,
  umfassenden Umbauten, neuen Dienste oder Abhängigkeiten.

## Effizientes Arbeiten und Codequalität

- Nutze vorhandenen Kontext und lies gezielt nur relevante Dateien.
- Suche mit `rg`; vermeide wiederholtes Einlesen und unnötige Recherchen.
- Bevorzuge einfache, lesbare Lösungen und vorhandene Projektkonventionen.
- Keine Abstraktionen oder Optimierungen für hypothetische Anforderungen.
- Prüfe die betroffene Funktion und führe passende vorhandene Checks aus.
  Erweitere Tests bei relevanten Fehlern oder komplexer Logik; keine Tests,
  die nur triviale Dokumentationsänderungen oder die Implementierung nachbauen.
- Melde knapp: Ergebnis, Prüfung und verbleibende konkrete Einschränkungen.
  Behaupte keine Prüfung, Speicherung oder Veröffentlichung ohne Nachweis.
- Keine Zugangsdaten, Tokens, privaten Nutzerdaten oder Secret-Werte in Code,
  Dokumentation oder Ausgaben. Umgebungsvariablen nur mit Namen und Zweck beschreiben.
- Committe zusammengehörige Änderungen gemeinsam. Nutze Branch/PR gemäß Auftrag
  und Repository-Regeln. Merge und Deployment nur im autorisierten Umfang.

## Dokumentation aktuell halten — Pflicht bei jeder Aufgabe

1. Vergleiche zu Beginn die untenstehende Übersicht gezielt mit dem betroffenen
   Code. Ersetze bei der ersten Nutzung alle relevanten Platzhalter durch belegte
   Projektinformationen; Unbekanntes ausdrücklich kennzeichnen.
2. Prüfe vor Abschluss jeder Aufgabe, ob sich Zweck, Funktionen, Architektur,
   wichtige Dateien, Datenfluss, Speicherung, Abhängigkeiten, Start-/Testbefehle,
   Deployment oder bekannte Einschränkungen geändert haben.
3. Aktualisiere die betroffenen Abschnitte im selben Commit/PR wie den Code.
   Korrigiere dabei erkannte veraltete Angaben und entferne erledigte Probleme.
4. Halte die Übersicht grob und kompakt: wenige Sätze pro Bereich, wichtige
   Einstiegspunkte statt vollständiger Dateilisten oder Funktionskataloge.
5. Passe das Datum „Codeübersicht geprüft“ erst nach tatsächlicher Prüfung an.
   Bei reinen Detailänderungen ohne Einfluss auf die Übersicht genügt die Prüfung;
   erzeuge keine künstlichen Dokumentationsänderungen.
6. Bewahre Regeln und Codeübersicht hier zentral auf. `CLAUDE.md` verweist darauf;
   kopiere keine zweite Fassung. `README.md` beschreibt die Nutzung des Projekts.

Die Pflege erfolgt bei der Arbeit am Repository. Diese Anweisung allein startet
keinen zeitgesteuerten Hintergrundlauf und aktualisiert keine anderen Repositories.

## Design-Skill

- Für beauftragte UI-Arbeiten ist Impeccable unter `.agents/skills/impeccable/SKILL.md`
  verfügbar. Lade nur die für den Auftrag relevanten Referenzen.
- Einrichtung und Grenzen: [docs/impeccable.md](./docs/impeccable.md).
- Bestehende Identität und Funktionen erhalten, sofern kein Redesign beauftragt ist.
  Der Skill allein erweitert den Auftrag nicht und erlaubt keine kostenpflichtigen Aufrufe.
- Für Listen-, Notiz- und Verwaltungs-Apps ruhige, vertraute iOS-Bedienmuster bevorzugen;
  Gesten nicht pauschal auf Spiele übertragen. Reduced Motion und Tastaturbedienung beachten.

## Spezialisierte Entwicklungs-Skills

- **Bug Hunter** (`.agents/skills/bug-hunter/SKILL.md`): Bei reproduzierbaren Bugs, Regressionen oder fehlgeschlagenen Tests gezielt Ursachen finden und Absicherung vorbereiten.
- **PWA Quality Check** (`.agents/skills/pwa-quality-check/SKILL.md`): Bei Änderungen an iPhone-/Desktop-Bedienung, Kamera/Barcode, Service Worker oder Offline-/Sync-Verhalten prüfen.
- **Supabase Guardian** (`.agents/skills/supabase-guardian/SKILL.md`): Bei Supabase-Datenzugriffen, Auth, RLS, Storage oder Schema-/Migrationsänderungen Risiken kontrollieren.
- Der Dev-Agent bzw. ausführende Coding-Agent lädt **nur die für den konkreten Auftrag relevanten** Skills. Kombinationen bei Überschneidungen sind erlaubt; keine pauschalen Vollprüfungen bei jeder Kleinigkeit.
- Diese Skill-Dateien sind Arbeitsanweisungen, keine selbstlaufenden Agenten und keine automatisch aktivierten GitHub-Actions. Bestehende Projekte bekommen neue Skills nicht ohne Übernahme der Dateien.
- Die bestehenden Regeln bleiben unverändert: **Vor jedem Merge nach `main` neue ausdrückliche Freigabe**, Deployment nur im autorisierten Umfang, keine riskanten/destruktiven Änderungen ohne Freigabe.

## Codeübersicht

> Vorlage: Beim Einsatz in einem Projekt anhand des vorhandenen Codes ausfüllen.
> Dieses Template-Repository enthält Markdown-Vorlagen und Impeccable samt Referenzen und Hilfsskripten, keinen App-Code.

**Projekt:** [Name]  
**Zweck:** [Was macht die Anwendung, für wen?]  
**Technik:** [Sprachen, Frameworks, wichtige Dienste; Build-Schritt oder kein Build]  
**Codeübersicht geprüft:** [JJJJ-MM-TT nach Prüfung im Zielprojekt]

### Funktionen

- [Die wichtigsten vorhandenen Funktionen in 3–6 Punkten]

### Architektur und wichtige Dateien

| Datei / Bereich | Aufgabe |
| --- | --- |
| [Einstiegspunkt] | [Start der Anwendung / zentrale Oberfläche] |
| [Kernlogik] | [Wichtigste Module und ihre Verantwortung] |
| [Darstellung / Assets] | [Styles, Bilder, Animationen] |
| [Daten / Backend] | [Speicherung, API, Authentifizierung; falls vorhanden] |
| [Konfiguration / Tests] | [Wichtige Einstellungen und Prüfungen] |

### Datenfluss und Speicherung

[In wenigen Sätzen: Eingabe → Verarbeitung → Darstellung/Speicherung.
Welche Daten liegen lokal oder im Backend? Wie hängen zentrale Module zusammen?
Bei PWA/Offlinebetrieb Cache- und Synchronisationsverhalten kurz erklären.]

### Entwicklung und Prüfung

- **Lokal starten:** [Tatsächlicher Befehl bzw. Vorgehen]
- **Build:** [Tatsächlicher Befehl oder „statische Dateien, kein Build“]
- **Produktionsbranch:** [Tatsächlicher Branch oder „kein Produktivdeployment“]
- **Nach Projekttyp:** Bei statischen Seiten lokale URL und Linkprüfung nennen. Bei Web-Apps Installationsbefehl und Test-/Build-Skripte aus `package.json` angeben. Bei PWAs zusätzlich den Offline-Ablauf dokumentieren.
- **Tests / Checks:** [Vorhandene Befehle bzw. manuelle Prüfung; fehlende Tests benennen]
- **Build:** [Befehl oder „kein Build-Schritt“]
- **Deployment:** [Dienst, veröffentlichter Branch und Vorgehen, sofern belegt]
- **Konfiguration:** [Erforderliche Variablennamen und Zweck, niemals Secret-Werte]

### Wichtige Entscheidungen und Einschränkungen

- [Nur aktuelle, für weitere Änderungen relevante Entscheidungen oder bekannte Probleme]
- [Besonders zu erhaltende Funktionen / projektspezifische Anforderungen]

*Template-Regeln aktualisiert: 2026-10-27*
