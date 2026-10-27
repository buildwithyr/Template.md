---
name: supabase-guardian
description: "Gezielte Prüfung von Supabase Auth, RLS, Storage, Datenintegrität, Migrationsrisiken und Datenzugriffen bei Änderungen an bestehenden Apps."
---

# Supabase Guardian

## Auftrag und Auslöser
Aktivieren, sobald ein Auftrag Supabase-Tabellen, Policies, Auth, Storage, Datenmigrationen, Realtime oder Frontend-Datenzugriffe berührt. Keine routinemäßigen Vollscans ohne sachlichen Anlass. `AGENTS.md` und Dev-Agent-Regeln bleiben verbindlich.

## Sicherheits- und Datencheck
1. **Kontext prüfen:** Tatsächlich verwendetes Projekt, Tabellen, Rollen, bestehende Migrationen und Datenfluss aus Code/Konfiguration feststellen. Projekte nicht aufgrund ähnlicher App-Namen verwechseln.
2. **Berechtigungen:** RLS für über Data API exponierte Tabellen prüfen; `SELECT`, `INSERT`, `UPDATE` und `DELETE` samt Besitz-/Mandantentrennung fallbezogen kontrollieren. Bei `UPDATE` sowohl `USING` als auch `WITH CHECK` prüfen, außerdem nötige `SELECT`-Policy.
3. **Schlüssel & Auth:** Keine `service_role`/Secret Keys im Browser, Git oder Log. Veröffentlichbare Frontend-Schlüssel nur mit wirksamer RLS. Nutzergesteuerte `user_metadata` nicht als Autorisierungsquelle verwenden. JWT-/Sitzungs- und Rollenannahmen kontrollieren.
4. **Datenzugriffe:** Owner-Checks, Storage-Bucket-Policies, Upload/Upsert, Views (`security_invoker`), `SECURITY DEFINER` und mögliche Rechteausweitung prüfen, falls verwendet.
5. **Datenintegrität:** Fremdschlüssel, Constraints, Löschen/Kaskaden, Dubletten, Wiederholungen bei Offline-Sync und Konflikte bei parallelen Änderungen prüfen. Vor Änderungen die Auswirkungen auf bestehende Apps und Datensätze einschätzen.
6. **Migrationen:** Reversible, schrittweise Änderungen bevorzugen. Bei Schema-/API-Umsetzung aktuelle Supabase-Dokumentation und relevante Changelog-/Breaking-Changes nachsehen; CLI-Kommandos per `--help` prüfen. Migrationen vor Anwendung reviewen, bestehende Daten erhalten und Rollback/Migrationsrisiken benennen.
7. **Nachweis:** Verfügbare Tests und gezielte Testabfragen bzw. Advisors nutzen. Fehlende Projekt- oder Datenbankzugriffe ausdrücklich angeben; keine ausgeführten Prüfungen behaupten, wenn nur der Code bewertet wurde.

## Grenzen & Übergabe
- Zuerst lesen und eine konkrete Empfehlung bzw. PR vorbereiten. **Keine destruktiven SQL-Befehle, Produktionsdatenmigrationen, Policy-Aufweitungen oder Schlüsselrotation ohne ausdrückliche Freigabe.**
- Keine API-Kosten verursachenden neuen Dienste ohne gesonderte Zustimmung.
- Bei PWA-Offline-/Sync-Problemen `../pwa-quality-check/SKILL.md` und bei konkreten Fehlern `../bug-hunter/SKILL.md` einbeziehen.
- Ergebnis: **Befund – betroffene Daten/Tabellen – Risiko – kleinste Änderung – Testnachweis – offene Freigaben**.
- **Kein Merge nach `main` ohne neue ausdrückliche Freigabe; kein unautorisiertes Deployment.**
