# OFFPISTE

Ein Snowboard-Spiel für iPhone und Desktop. Vanilla HTML, CSS, JavaScript und Canvas; keine externen Assets, Laufzeitpakete, Konten oder API-Schlüssel.

## Starten

Node.js 20 oder neuer:

```sh
npm start
```

Der Entwicklungsserver verwendet Port `3000`, alternativ `PORT=8080 npm start`. Kein `npm install` und kein Build nötig. Er liefert ausschließlich die statischen Web-Dateien aus.

Zum Spielen am iPhone die **erreichbare Adresse des Servers** in Safari öffnen. Bei einem lokalen Rechner im gleichen WLAN ist das `http://<IP-des-Rechners>:3000`. Eine Cloud-Umgebung benötigt eine vom Anbieter unterstützte Port-Freigabe oder ein Deployment. Der Ordner lässt sich auch bei einem beliebigen statischen Webhost veröffentlichen; dafür werden `index.html`, `style.css`, `game.js`, `model.js`, `render.js` und `icon.svg` benötigt.

## Steuerung

- Links oder rechts auf dem Bildschirm **halten** zum Lenken; loslassen zum Geradeausfahren.
- Orange markierte Schanzen springen automatisch.
- **In der Luft horizontal wischen:** kurz für 180°, weiter für 360°. Beide Richtungen funktionieren; ein längerer Wisch erweitert den begonnenen 180er zum 360er.
- Goldene Münzen sammeln, Bäumen und Felsen ausweichen. Tricks zählen bei der Landung, aufeinanderfolgende Tricks bringen bis zu ×3 Punkte.
- Pause rechts oben; ein App-Wechsel pausiert ebenfalls automatisch. Ton ist zunächst ausgeschaltet. Der persönliche Rekord bleibt lokal im Browser gespeichert, sofern der Browser dies erlaubt.

Desktop: `←` / `→` oder `A` / `D` halten; in der Luft neu drücken für 180°, mit `Shift` für 360°. `Leertaste` / `Escape` pausiert oder setzt fort.

## Prüfen

```sh
npm test
```

Die Tests prüfen Lenkung, Sprünge, Trick-Wertung, Combos, Kollisionen, Münzen, Pause und Gestenerkennung. Die Oberfläche verwendet Pointer Events, Safe-Area-Abstände und eine an den sichtbaren Bildschirm angepasste Höhe. Ein Test auf einem echten iPhone bleibt für gerätespezifische Safari-Eigenheiten sinnvoll.

Die ursprünglichen Projektstandards stehen in `Claude.md`.
