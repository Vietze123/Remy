# Remy · Dein Essensplaner

Remy ist ein mobiler Essensplaner mit 650 Rezepten, davon 525 Hauptgerichte und 125 Snacks. Die App enthält eine Swipe-Ansicht, eine filterbare Rezeptliste mit CSV-Export, Wochenplan und Einkaufsliste, Kochmodus, Vorräte und Tagesbilanz.

## Auf GitHub Pages veröffentlichen

1. Entpacke das ZIP-Archiv. Auf oberster Ebene findest du `README.md`, `docs/` und `scripts/`.
2. Erstelle in GitHub Desktop über **File → New repository…** ein neues Repository, zum Beispiel `remy`. Kopiere die drei Einträge aus dem Archiv direkt in den neuen Repository-Ordner. `docs/index.html` muss relativ zum Repository-Hauptordner an genau dieser Stelle liegen.
3. Committe die Dateien auf `main` und wähle **Publish repository**. Für GitHub Pages mit GitHub Free wähle ein öffentliches Repository. Bei einem bestehenden Repository klonst du stattdessen dieses, kopierst die Dateien hinein und wählst nach dem Commit **Push origin**.
4. Öffne auf GitHub **Settings → Pages**. Wähle unter **Source** die Option **Deploy from a branch**, dann den Branch **`main`** (oder deinen Standardbranch) und den Ordner **`/docs`**. Klicke auf **Save**.
5. Sobald GitHub Pages fertig ist, steht die Adresse unter **Settings → Pages**. Bei einem normalen Projekt lautet sie sinngemäß `https://DEIN-NAME.github.io/remy/`. Die Rezeptliste ist über **Entdecken → Rezeptliste öffnen** erreichbar.

Die Dateien in `docs/` sind bereits auslieferbar. GitHub Pages benötigt dafür keine API-Schlüssel, kein Backend und keine eigenen Workflow-Dateien. `docs/.nojekyll` ist im Paket enthalten.

- [GitHub Pages aus einem Branch veröffentlichen](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Repository mit GitHub Desktop erstellen und veröffentlichen](https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop)

## Lokal ansehen

Öffne `docs/index.html` im Browser. Alternativ kannst du im Repository-Ordner mit Python einen lokalen Webserver starten.

```sh
python -m http.server 8000 --directory docs
```

Öffne danach `http://localhost:8000/`.

## Rezepte pflegen

Die Rezeptdaten liegen in `docs/recipes.js`, `docs/catalog.js`, `docs/expansion.js`, `docs/world-kitchen.js` und `docs/meat-kitchen.js`. Wenn du Rezepte, Filterregeln oder die Vorlage der Rezeptliste änderst, erzeuge die Liste mit Node.js neu.

```sh
node scripts/build-recipe-list.cjs
```

Committe anschließend auch die aktualisierte `docs/Remy-Rezeptliste.html`. Das Skript braucht keine zusätzlichen Node-Pakete.

## Gespeicherte Daten und externe Medien

Wochenplan, Favoriten, Vorräte, Filter und Tagesbilanz werden im Browser für die jeweilige Webadresse gespeichert. Beim ersten Öffnen unter `github.io` beginnt Remy mit einem eigenen Speicher. Daten der bisherigen Adresse bleiben dort im selben Browser verfügbar.

Ein Teil der älteren Rezeptbilder wird von Unsplash geladen. Die übrigen Bilder sind im Paket enthalten. Die App lädt ihre Schriftarten von Google Fonts und kann auf Systemschriften ausweichen. Die Nährwerte sind Schätzwerte pro Portion.
