# 🚀 Quick Start Guide

## Sofort loslegen in 3 Schritten!

### ✅ Schritt 1: Lokaler Test (ERLEDIGT!)
Die Website wurde bereits in deinem Browser geöffnet. Du solltest jetzt sehen:
- Eine Deutschland-Karte
- Einen animierten Hoodie, der herumfliegt
- Klicke auf den Hoodie, um die "Paket steckt fest" Seite zu sehen!

### 📤 Schritt 2: Auf GitHub hochladen

**2a) Erstelle ein neues Repository auf GitHub:**
1. Gehe zu https://github.com/new
2. Repository-Name: `PH` (oder einen anderen Namen)
3. Öffne es **öffentlich** (Public)
4. NICHT "Initialize with README" anklicken
5. Klicke auf "Create repository"

**2b) Verknüpfe dein lokales Projekt:**
```bash
# Ersetze USERNAME mit deinem GitHub-Benutzernamen
git remote add origin https://github.com/USERNAME/PH.git

# Erstelle den ersten Commit
git commit -m "Initial commit: Interactive Hoodie Tracking Website 🚚"

# Push zum Repository
git push -u origin main
```

### 🌐 Schritt 3: GitHub Pages aktivieren

1. Gehe zu deinem Repository auf GitHub
2. Klicke auf **Settings** (oben rechts)
3. Klicke auf **Pages** (linke Sidebar)
4. Bei "Source": Wähle **"Deploy from a branch"**
5. Bei "Branch": Wähle **"main"** und **"/ (root)"**
6. Klicke auf **Save**
7. Warte ~1-2 Minuten

✨ **Fertig!** Deine Website ist jetzt live unter:
```
https://USERNAME.github.io/PH/
```

---

## 🎯 Tracking-Link später hinzufügen

Wenn du den echten DHL/Hermes/etc. Tracking-Link hast:

### Option 1: HTML bearbeiten (empfohlen)
Öffne `index.html` und suche nach Zeile ~94:
```html
<!-- 
<div class="tracking-link-section">
    <a href="YOUR_TRACKING_URL_HERE" ...>
-->
```

Entferne die `<!--` und `-->` Kommentarzeichen und ersetze `YOUR_TRACKING_URL_HERE` mit deinem Link.

### Option 2: JavaScript-Funktion
Öffne `script.js` und füge am Ende hinzu:
```javascript
// Nach Zeile 200
enableRealTracking('https://www.dhl.de/tracking/DEINE_NUMMER');
```

Dann:
```bash
git add .
git commit -m "Add real tracking link"
git push
```

Die Website wird automatisch aktualisiert! 🎉

---

## 💡 Troubleshooting

### Website wird nicht angezeigt?
- Warte 2-3 Minuten nach dem GitHub Pages aktivieren
- Prüfe, ob die URL korrekt ist: `https://USERNAME.github.io/PH/`
- Stelle sicher, dass das Repository **öffentlich (Public)** ist

### Hoodie bewegt sich nicht?
- Öffne die Browser-Konsole (F12) und prüfe auf Fehler
- Stelle sicher, dass JavaScript aktiviert ist
- Versuche, die Seite neu zu laden (Strg/Cmd + R)

### Bilder werden nicht angezeigt?
- Prüfe, ob die Dateien korrekt hochgeladen wurden
- Stelle sicher, dass `images/` Ordner beide Dateien enthält

---

## 🎮 Easter Eggs ausprobieren!

1. **Konami Code**: Gib diese Tastenkombination ein:
   ```
   ⬆️ ⬆️ ⬇️ ⬇️ ⬅️ ➡️ ⬅️ ➡️ B A
   ```
   (Pfeil-Tasten + B + A auf der Tastatur)
   
2. **Developer Console**: Drücke F12 und sieh dir die coolen Nachrichten an!

3. **Hover-Effekt**: Bewege die Maus über den fliegenden Hoodie

4. **ESC-Taste**: Drücke ESC auf der Erklärungs-Seite

---

## 📱 Teile deine Website!

Sobald live, kannst du den Link teilen:
```
https://USERNAME.github.io/PH/
```

Perfekt für:
- WhatsApp
- E-Mail
- Social Media
- Als QR-Code ausdrucken

---

**Viel Erfolg! 🎉**

Bei Fragen oder Problemen, sieh dir die ausführliche [README.md](README.md) an.
