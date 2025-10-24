document.addEventListener('DOMContentLoaded', async () => {
    await loadOptions();
    
    document.getElementById('configForm').addEventListener('submit', saveOptions);
    document.getElementById('resetBtn').addEventListener('click', resetOptions);
});

async function loadOptions() {
    try {
        const config = await loadConfig();
        
        // URLs in die Textfelder laden
        document.getElementById('prodUrls').value = 
            config.environments.PROD.urls.join('\n');
        document.getElementById('testUrls').value = 
            config.environments.TEST.urls.join('\n');
        document.getElementById('localUrls').value = 
            config.environments.LOCAL.urls.join('\n');
            
        console.debug('[Ooppla Options] Konfiguration geladen');
    } catch (error) {
        showStatus('Fehler beim Laden der Konfiguration: ' + error.message, 'error');
    }
}

async function saveOptions(event) {
    event.preventDefault();
    
    try {
        // URLs aus den Textfeldern lesen und verarbeiten
        const prodUrls = parseUrlsFromText(document.getElementById('prodUrls').value);
        const testUrls = parseUrlsFromText(document.getElementById('testUrls').value);
        const localUrls = parseUrlsFromText(document.getElementById('localUrls').value);
        
        // Validation
        if (prodUrls.length === 0) {
            throw new Error('Mindestens eine Production URL ist erforderlich');
        }
        if (testUrls.length === 0) {
            throw new Error('Mindestens eine Test URL ist erforderlich');
        }
        if (localUrls.length === 0) {
            throw new Error('Mindestens eine Local URL ist erforderlich');
        }
        
        // Konfiguration erstellen
        const config = {
            environments: {
                PROD: {
                    name: 'Production',
                    urls: prodUrls
                },
                TEST: {
                    name: 'Test',
                    urls: testUrls
                },
                LOCAL: {
                    name: 'Local',
                    urls: localUrls
                }
            }
        };
        
        await saveConfig(config);
        showStatus('Einstellungen erfolgreich gespeichert!', 'success');
        
    } catch (error) {
        showStatus('Fehler beim Speichern: ' + error.message, 'error');
    }
}

async function resetOptions() {
    if (confirm('Möchten Sie wirklich alle Einstellungen auf die Standardwerte zurücksetzen?')) {
        try {
            await chrome.storage.sync.remove(['oopplaConfig']);
            await loadOptions();
            showStatus('Einstellungen wurden zurückgesetzt', 'success');
        } catch (error) {
            showStatus('Fehler beim Zurücksetzen: ' + error.message, 'error');
        }
    }
}

function parseUrlsFromText(text) {
    return text
        .split('\n')
        .map(url => url.trim())
        .filter(url => url.length > 0)
        .filter(url => {
            // Basis-URL-Validation
            if (url.includes('http://') || url.includes('https://')) {
                return false; // Keine Protokolle erlaubt
            }
            if (url.includes(' ')) {
                return false; // Keine Leerzeichen
            }
            return true;
        });
}

function showStatus(message, type) {
    const statusDiv = document.getElementById('status');
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    statusDiv.style.display = 'block';
    
    // Status nach 5 Sekunden ausblenden
    setTimeout(() => {
        statusDiv.style.display = 'none';
    }, 5000);
}