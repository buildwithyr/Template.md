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

## Gestaltung und Design-Skill

- Bei UI-Aufgaben `PRODUCT.md` und `DESIGN.md` gezielt lesen; Platzhalter vor Nutzung
  anhand des Projekts ausfüllen. Vorhandene Identität und freigegebene Referenzen erhalten.
- Für Gestaltung, Designkritik, mobile Anpassung oder Feinschliff den lokalen Skill
  `.agents/skills/impeccable/SKILL.md` lesen und nur die passende Referenz nachladen.
  Keine vollständigen Referenzsammlungen ohne Bedarf einlesen.
- Skill-Discovery ist umgebungsabhängig. Wenn der Skill nicht automatisch erkannt wird,
  seine Markdown-Anweisungen direkt verwenden. Fehlende Engine-/Browser-/Hook-Funktionen
  offen benennen; keine Ausführung behaupten.
- Der Skill autorisiert keine kostenpflichtigen Bild-/Modellaufrufe, Veröffentlichungen
  oder Änderungen außerhalb des Nutzerauftrags. Projektregeln und Nutzerauftrag gelten weiter.
- Bildwelt und Komponenten pro Projekt abstimmen. Kein pauschaler Feenland-Look.
  Ruhige Verwaltungsoberflächen und ausdrucksstarke Spiele unterschiedlich gestalten.
- Bei relevanten Gestaltungsänderungen DESIGN.md und betroffene Surface-Briefings mitpflegen.

## Codeübersicht

> Vorlage: Beim Einsatz in einem Projekt anhand des vorhandenen Codes ausfüllen.
> Dieses Template-Repository enthält Arbeits- und Designvorlagen sowie den vendorten
> Impeccable-Skill mit Referenzen und Hilfsskripten, aber keinen App-Code.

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
- **Tests / Checks:** [Vorhandene Befehle bzw. manuelle Prüfung; fehlende Tests benennen]
- **Build:** [Befehl oder „kein Build-Schritt“]
- **Deployment:** [Dienst, veröffentlichter Branch und Vorgehen, sofern belegt]
- **Konfiguration:** [Erforderliche Variablennamen und Zweck, niemals Secret-Werte]

### Wichtige Entscheidungen und Einschränkungen

- [Nur aktuelle, für weitere Änderungen relevante Entscheidungen oder bekannte Probleme]
- [Besonders zu erhaltende Funktionen / projektspezifische Anforderungen]

*Template-Regeln aktualisiert: 2026-10-25*
