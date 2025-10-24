# 🚀 Ooppla Chrome Extension

**Ooohh Hoopla das war ja Prod!** 😱

Kennst du das? Du entwickelst gemütlich in der Test-Umgebung, denkst du seist sicher, und plötzlich stellst du fest - **das war ja die Produktions-Umgebung!**

## Das Problem

Als Entwickler jonglieren wir täglich zwischen verschiedenen Umgebungen:
- 🔴 **Production** - Hier ist alles live und jeder Fehler kritisch
- 🟠 **Test/Staging** - Der sichere Hafen für Experimente
- 🟢 **Local** - Unser Entwickler-Spielplatz

Aber Browser-Tabs sehen alle gleich aus! Ein falscher Klick, eine falsche URL, und schon passieren Änderungen dort, wo sie nicht hingehören.

## Die Lösung

Diese Chrome Extension zeigt einen **unübersehbaren farbigen Banner** an, der sofort klar macht, auf welcher Umgebung du dich befindest. Nie wieder Verwechslungen, nie wieder versehentliche Production-Änderungen!

**Features:**
- **Automatische Environment-Erkennung** basierend auf der URL
- **Farbkodierte Banner** (Rot = Production, Orange = Test, Grün = Local)
- **Konfigurierbare URLs** für jede Umgebung
- **Einstellungsseite** zum Anpassen der URL-Zuordnungen
- **Popup-Interface** für schnellen Zugriff auf Einstellungen

## Installation

1. Öffne Chrome und gehe zu `chrome://extensions/`
2. Aktiviere den "Entwicklermodus" (oben rechts)
3. Klicke auf "Entpackte Erweiterung laden"
4. Wähle diesen Ordner aus

## Konfiguration

### Standard-URLs

- **Production**: (keine Standard-URLs - müssen konfiguriert werden)
- **Test**: (keine Standard-URLs - müssen konfiguriert werden)
- **Local**: `localhost`, `127.0.0.1`

### URLs anpassen

1. Klicke auf das Ooppla-Icon in der Chrome-Toolbar
2. Wähle "Einstellungen öffnen"
3. Bearbeite die URLs für jede Umgebung (eine URL pro Zeile)
4. Klicke auf "Speichern"

**Wichtige Hinweise:**
- URLs ohne `http://` oder `https://` eingeben
- Eine URL pro Zeile
- Leerzeichen werden automatisch entfernt
- Mindestens eine URL pro Umgebung erforderlich

### Beispiel-Konfiguration

```
Production URLs:
ihr-domain.com
app.ihr-domain.com
www.ihr-domain.com

Test URLs:
test.ihr-domain.com
staging.ihr-domain.com
dev.ihr-domain.com

Local URLs:
localhost
127.0.0.1
localhost:3000
localhost:8080
```

## Entwicklung

### Lokale Änderungen testen

1. Änderungen an den Dateien vornehmen
2. Zu `chrome://extensions/` gehen
3. Extension mit dem Reload-Button aktualisieren
4. Seite neu laden, um Änderungen zu sehen

### Debug-Informationen

Die Extension loggt Debug-Informationen in die Browser-Konsole:
```javascript
console.debug('[Ooppla] ...');
```

Öffne die Entwicklertools (F12) und schaue in die Konsole für Details zur Environment-Erkennung.