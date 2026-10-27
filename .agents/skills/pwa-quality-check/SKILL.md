---
name: pwa-quality-check
description: "Gezielte Qualitätsprüfung von Progressive Web Apps auf iPhone, installiertem iOS-PWA-Modus und Desktop: Touch, Kamera, Barcode, Offline-Speicher, Synchronisierung und Service Worker."
---

# PWA Quality Check

## Auftrag und Auslöser
Verwenden bei Änderungen an PWA-Verhalten, Touch-/Kamera-/Barcode-Funktionen, Installation, Offline-Betrieb, Synchronisierung oder vor einem ausdrücklich beauftragten Release-Check. Prüfe nur die vom Auftrag betroffenen Bereiche und ihre direkten Abhängigkeiten. `AGENTS.md` und Dev-Agent-Freigaben haben Vorrang.

## Prüffelder (nur soweit relevant)
1. **Ansicht & Bedienung:** Kleine iPhone-Bildschirme, Desktop, Hoch-/Querformat, Safe Areas, Scrollen, Fokus, Onscreen-Tastatur, erreichbare Touch-Ziele, Tastaturbedienbarkeit und Reduced Motion.
2. **Gesten:** In Listen-, Aufgaben- und Notiz-Apps Long-Press-Kontextmenü, sinnvolle Wischaktionen, Randwisch-Zurück und Pull-to-Refresh nur ohne Konflikte. In Spielen/Vollbild keine konkurrierenden System-ähnlichen Gesten erzwingen.
3. **Kamera & Barcode:** HTTPS/Secure Context, Berechtigungen, Vorder-/Rückkamera, Stream-Start/Stopp, Fehlerzustände, manueller Eingabe-Fallback und Scanner-Reaktionszeit. `BarcodeDetector` nicht als überall verfügbar voraussetzen; verwendete Fallback-Bibliothek anhand des Codes prüfen.
4. **PWA & Updates:** Manifest, App-Icons, Installierbarkeit, Start-URL, Service-Worker-Registrierung, Cache-Update ohne ewige alte Oberfläche; keine versehentliche Speicherung sensibler Antworten im öffentlichen Cache.
5. **Offline & Sync:** Erstellen/Bearbeiten ohne Netz, erneute Verbindung, Mehrfach-Uploads, Konflikte, Zeitstempel, Löschungen und Fehlerhinweise prüfen. Keine unbelegten Annahmen über IndexedDB, LocalStorage oder Backend treffen.
6. **Performance:** Große Fotos vor Upload verkleinern, Ladezeiten, Rendern umfangreicher Listen, Ressourcenfreigabe beim Verlassen des Scanners.

## Testprotokoll
- Zu Beginn tatsächlichen Stack und bereits vorhandene Tests/Tools ermitteln.
- Automatisierte Checks nutzen, wenn verfügbar. Geräte-Matrix mit **iOS Safari**, **installierte iOS-PWA** und **Desktop-Browser** führen; nicht verfügbare Zielgeräte als **manuell noch zu prüfen** kennzeichnen.
- Pro Problem: Reproduktionsschritte, Schweregrad, betroffene Dateien, kleinste sinnvolle Korrektur und Prüfergebnis ausgeben.
- Für Bugs `../bug-hunter/SKILL.md`, für Supabase-Synchronisierung/RLS `../supabase-guardian/SKILL.md` hinzuziehen.
- Keine ungefragten Refactorings oder neuen Dienste. **Merge und Deployment nur nach den geltenden expliziten Freigaben.**
