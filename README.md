# 🚚 Hoodie Tracking Website

Ein interaktives Web-Erlebnis, das einen Polo Ralph Lauren Hoodie auf seiner abenteuerlichen Reise durch Deutschland verfolgt!

## 📦 Über das Projekt

Diese Website wurde als unterhaltsame und kreative Methode entwickelt, um den Versandstatus eines Geschenks zu visualisieren. Der Hoodie "reist" kreuz und quer durch Deutschland, während er sich im berühmten Paketstau befindet.

### ✨ Features

- **Interaktive Deutschland-Karte**: Der Hoodie bewegt sich automatisch zwischen deutschen Städten
- **Smooth Animationen**: Flüssige CSS3-Transitions mit GPU-Beschleunigung
- **Responsive Design**: Funktioniert perfekt auf Desktop, Tablet und Mobile
- **Humorvolle Status-Seite**: Zeigt auf witzige Weise, dass das Paket unterwegs ist
- **Easter Egg**: Konami Code für Express-Modus! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA
- **Zukunftssicher**: Vorbereitet für Integration mit echtem Tracking-Link

## 🛠️ Technologie

- **Vanilla JavaScript** - Keine Framework-Abhängigkeiten
- **CSS3 Animationen** - Moderne, performante Animationen
- **SVG Graphics** - Skalierbare Vektorgrafiken für die Karte
- **GitHub Pages** - Einfaches, kostenloses Hosting

## 📁 Projektstruktur

```
/
├── index.html              # Haupt-HTML-Datei mit beiden Ansichten
├── styles.css              # Alle Styles und Animationen
├── script.js               # Animation-Logik und Interaktivität
├── images/
│   ├── hoodie.png         # Optimiertes Hoodie-Bild (68KB)
│   └── germany-map.svg    # Deutschland-Karte SVG
└── README.md              # Diese Datei
```

## 🚀 Lokales Testen

1. Klone oder lade dieses Repository herunter
2. Öffne `index.html` direkt in einem modernen Browser
3. Oder starte einen lokalen Server:

```bash
# Mit Python 3
python3 -m http.server 8000

# Mit Node.js (http-server)
npx http-server

# Mit PHP
php -S localhost:8000
```

4. Öffne `http://localhost:8000` im Browser

## 🌐 GitHub Pages Deployment

### Option 1: Über GitHub UI

1. Erstelle ein neues Repository auf GitHub
2. Pushe alle Dateien zum Repository
3. Gehe zu Settings → Pages
4. Wähle Source: "Deploy from a branch"
5. Wähle Branch: "main" (oder "master"), Ordner: "/ (root)"
6. Klicke auf "Save"
7. Deine Website ist jetzt verfügbar unter: `https://<username>.github.io/<repository-name>/`

### Option 2: Über Git Command Line

```bash
# 1. Initialisiere Git Repository
git init

# 2. Füge alle Dateien hinzu
git add .

# 3. Erstelle ersten Commit
git commit -m "Initial commit: Hoodie Tracking Website"

# 4. Verbinde mit GitHub Repository
git remote add origin https://github.com/<username>/<repository-name>.git

# 5. Push zum main Branch
git branch -M main
git push -u origin main

# 6. Aktiviere GitHub Pages in den Repository-Settings
```

## 🎨 Anpassungen

### Tracking-Link hinzufügen

Wenn du den echten Tracking-Link hast, bearbeite [index.html](index.html):

1. Finde den Kommentar-Block mit `<!-- tracking-link-section -->`
2. Entferne die Kommentarzeichen (`<!--` und `-->`)
3. Ersetze `YOUR_TRACKING_URL_HERE` mit dem echten Tracking-Link

Oder nutze die JavaScript-Funktion in [script.js](script.js):

```javascript
// In script.js (Zeile ~200)
enableRealTracking('https://www.dhl.de/de/privatkunden/pakete-empfangen/verfolgen.html?piececode=YOUR_NUMBER');
```

### Städte anpassen

Bearbeite das `cities` Array in [script.js](script.js):

```javascript
const cities = [
    { name: 'Deine Stadt', x: 50, y: 50 },
    // Koordinaten in % der Kartenbreite/höhe
];
```

### Farben ändern

Bearbeite die CSS-Variablen in [styles.css](styles.css):

```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --accent-color: #e74c3c;
    /* ... weitere Farben */
}
```

### Animations-Geschwindigkeit

Bearbeite die Config in [script.js](script.js):

```javascript
const config = {
    animationDuration: 4000,      // Dauer der Bewegung (ms)
    intervalBetweenMoves: 5000,   // Pause zwischen Bewegungen (ms)
    rotationVariation: 15         // Rotationswinkel (Grad)
};
```

## 🎯 Browser-Kompatibilität

- ✅ Chrome/Edge (neueste Version)
- ✅ Firefox (neueste Version)
- ✅ Safari (neueste Version)
- ✅ Mobile Browser (iOS Safari, Chrome Mobile)

## 🐛 Bekannte Features (Easter Eggs)

1. **Konami Code**: Gib die Konami-Code-Sequenz ein für Express-Lieferung!
   - Tastatur: ⬆️ ⬆️ ⬇️ ⬇️ ⬅️ ➡️ ⬅️ ➡️ B A

2. **Hover-Effekte**: Bewege die Maus über den Hoodie für einen coolen Effekt

3. **Escape-Taste**: Drücke ESC auf der Erklärungs-Seite, um zur Karte zurückzukehren

## 📝 Code-Dokumentation

Alle Funktionen sind mit JSDoc-Kommentaren dokumentiert:

- **[index.html](index.html)**: Semantisches HTML5 mit zwei Ansichten
- **[styles.css](styles.css)**: Vollständig kommentiertes CSS mit Abschnitten
- **[script.js](script.js)**: Ausführliche Funktionsdokumentation

## 🔮 Zukünftige Erweiterungen

Mögliche Verbesserungen:

- [ ] Echte Paket-API-Integration
- [ ] WebSocket für Live-Updates
- [ ] Sound-Effekte (optional aktivierbar)
- [ ] Dark Mode
- [ ] Mehrsprachige Unterstützung (EN, DE)
- [ ] Social Media Sharing-Buttons
- [ ] PWA (Progressive Web App) Features
- [ ] Export-Funktion für Reiseroute

## 🤝 Beitragen

Verbesserungsvorschläge sind willkommen! Fühle dich frei, Issues zu erstellen oder Pull Requests einzureichen.

## 📄 Lizenz

Dieses Projekt ist frei verfügbar für private und kommerzielle Nutzung.

## 🎁 Credits

- **Design & Entwicklung**: Erstellt mit Claude Code
- **Hoodie-Bild**: Polo Ralph Lauren
- **Inspiration**: Die legendären deutschen Paketstaus 📦🚧

---

**Viel Spaß beim Tracken! 🎉**

Made with ❤️ and ☕ in Germany
