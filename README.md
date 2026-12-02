# Muskel-Lernseite – Anatomie I

Statische Webseite (nur `index.html`, kein Build nötig) mit Muskel-Übersicht, Suchfunktionen und Quiz.

## Veröffentlichen mit GitHub Pages

1. Auf github.com ein Konto anlegen bzw. anmelden und oben rechts **+ → New repository** wählen (Name z. B. `muskel-lernseite`).
2. Im neuen Repository **uploading an existing file** wählen und den **Inhalt** des entpackten Ordners hochladen: `index.html`, `.nojekyll`, `README.md` und den Ordner `images`.
   Der Browser-Upload nimmt höchstens 100 Dateien pro Vorgang an. Mit Bildern ist das knapp, am besten `index.html`, `.nojekyll` und `README.md` zuerst hochladen und `images` danach in einem zweiten Upload. Alternativ GitHub Desktop oder `git push` nutzen.
3. **Settings → Pages**: Unter *Build and deployment* die Quelle **Deploy from a branch** wählen, Branch **main** und Ordner **/ (root)**, dann **Save**.
4. Nach ein bis zwei Minuten ist die Seite erreichbar unter `https://DEIN-NAME.github.io/muskel-lernseite/`.

## Wichtig: Bilder und Urheberrecht

Die Abbildungen im Ordner `images` stammen aus den Skripten (Prometheus-Atlas, Thieme, und den Folien der Dozentin). GitHub Pages ist bei kostenlosen Konten öffentlich. Lade den Ordner `images` deshalb nur hoch, wenn die Seite nicht öffentlich auffindbar sein soll oder du die Rechte geklärt hast. Ohne den Ordner funktioniert die Seite weiter, statt der Bilder steht dann der Verweis auf Teil und Folie im Skript.

## Hinweise

- Der Quiz-Fortschritt wird im Browser (localStorage) gespeichert und gilt pro Gerät und Browser.
- Änderungen: Datei im Repository ersetzen, nach kurzer Zeit ist die Seite aktualisiert.

## Knochen-Lernen (3D)

- Die Modelle liegen als einzelne Dateien in `models/` (die Liste der Knochen und Strukturen steht in `index.json` im Hauptordner), erzeugt aus `HumanSkelett.glb` (Z-Anatomy).
- Wegen des Ladens der Modelle muss die Seite lokal über einen Server geöffnet werden: `python3 -m http.server 8000` im Repo-Ordner, dann `http://localhost:8000`. Ein Doppelklick auf `index.html` reicht dafür nicht. Auf GitHub Pages funktioniert es ohne Zusatz.
- Z-Anatomy-Modelle stehen unter CC BY-SA 4.0: Quelle nennen (z-anatomy.com) und die Lizenz prüfen, bevor die Seite öffentlich wird.
- Die Originaldatei `HumanBodyAnatomy.glb` (155 MB) gehört nicht ins Repo (steht in `.gitignore`).

## Entwicklungsworkflow (zwei Branches)

- `main` enthält die veröffentlichte Version (GitHub Pages baut von diesem Branch).
- `dev` dient der Entwicklung. Änderungen werden zuerst dort committet und lokal getestet.
- Release: `git switch main`, `git merge --no-ff dev`, `git push origin main`, danach zurück mit `git switch dev`.
