---
name: bug-hunter
description: "Gezielte Fehlersuche, reproduzierbare Ursachenanalyse und Regressionstests bei Bugs in Apps oder Webprojekten. Aufrufen bei Fehlerberichten, kaputten Funktionen oder fehlgeschlagenen Tests."
---

# Bug Hunter

## Auftrag und Auslöser
Aktivieren, wenn ein konkreter Fehler gemeldet wurde, eine bestehende Funktion nicht mehr läuft oder ein relevanter Test fehlschlägt. Keine allgemeine Code-Audit-Runde ohne Anlass. Arbeite unter den übergeordneten Regeln in `AGENTS.md` und dem Dev-Agent-Workflow.

## Vorgehen
1. **Symptom eingrenzen:** Erwartetes Verhalten, beobachtetes Verhalten, betroffene Oberfläche, Gerät/Browser, Eingaben, Fehlerausgaben und letzten bekannten funktionierenden Stand festhalten. Sensible Daten nicht protokollieren.
2. **Minimal reproduzieren:** Den kleinsten belegbaren Fehlerpfad finden. Vorhandene Tests und gezielte Logs nutzen; keine massenhaften Dateien oder Logs lesen. Falls nicht reproduzierbar: das ausdrücklich nennen, Hypothesen als solche kennzeichnen.
3. **Ursache nachweisen:** Datenfluss und betroffene Stellen untersuchen; Ursache von bloßen Begleitsymptomen unterscheiden. Bestehende Funktionen erhalten.
4. **Kleinste sichere Korrektur:** Nur relevante Dateien ändern, keinen ungefragten Umbau oder neue Abhängigkeiten einführen. Vorhandenen Stil berücksichtigen.
5. **Regression absichern:** Wenn praktikabel einen gezielten Test ergänzen, der vor der Korrektur fehlschlägt und danach besteht; sonst nachvollziehbare manuelle Schritte angeben.
6. **Verifizieren:** Relevante Tests/Build/Lint prüfen, soweit ausführbar. Nie reale iPhone-, Kamera- oder Produktionsprüfungen behaupten, die nicht durchgeführt wurden.

## Übergaben
- Bei Browser-/PWA-Problemen ergänzend `../pwa-quality-check/SKILL.md` verwenden; bei Supabase-Beteiligung `../supabase-guardian/SKILL.md`.
- Ergebnis kompakt: **Ursache – Änderung – Verifizierung – verbleibendes Risiko**.
- Branch und PR nach Repository-Regeln vorbereiten. **Vor jedem Merge nach `main` neue ausdrückliche Freigabe einholen; Deployment ebenfalls nur im autorisierten Umfang.**
