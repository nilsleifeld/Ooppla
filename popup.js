document.addEventListener('DOMContentLoaded', async () => {
    await loadCurrentStatus();
    
    document.getElementById('openOptions').addEventListener('click', () => {
        chrome.runtime.openOptionsPage();
        window.close();
    });
    
    document.getElementById('refreshPage').addEventListener('click', async () => {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        chrome.tabs.reload(tab.id);
        window.close();
    });
});

async function loadCurrentStatus() {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        const url = new URL(tab.url);
        const hostname = url.hostname;
        
        // Konfiguration laden (vereinfachte Version für Popup)
        const config = await loadConfigForPopup();
        const env = detectEnvironment(hostname, config);
        
        const statusDiv = document.getElementById('currentStatus');
        
        if (env) {
            const envConfig = config.environments[env];
            statusDiv.className = `status ${env.toLowerCase()}`;
            statusDiv.innerHTML = `
                <div class="env-name">${envConfig.name}</div>
                <div class="env-url">${hostname}</div>
            `;
        } else {
            statusDiv.className = 'status unknown';
            statusDiv.innerHTML = `
                <div class="env-name">Unbekannt</div>
                <div class="env-url">${hostname}</div>
            `;
        }
        
    } catch (error) {
        console.error('[Ooppla Popup] Fehler:', error);
        const statusDiv = document.getElementById('currentStatus');
        statusDiv.className = 'status unknown';
        statusDiv.innerHTML = `
            <div class="env-name">Fehler</div>
            <div class="env-url">Kann nicht ermittelt werden</div>
        `;
    }
}

async function loadConfigForPopup() {
    try {
        const result = await chrome.storage.sync.get(['oopplaConfig']);
        if (result.oopplaConfig) {
            return mergeConfigForPopup(getDefaultConfig(), result.oopplaConfig);
        }
    } catch (error) {
        console.debug('[Ooppla Popup] Fehler beim Laden der Konfiguration:', error);
    }
    return getDefaultConfig();
}

function getDefaultConfig() {
    return {
        environments: {
            PROD: {
                name: 'Production',
                urls: []
            },
            TEST: {
                name: 'Test',
                urls: []
            },
            LOCAL: {
                name: 'Local',
                urls: ['localhost', '127.0.0.1']
            }
        }
    };
}

function mergeConfigForPopup(defaultConfig, userConfig) {
    const merged = JSON.parse(JSON.stringify(defaultConfig));
    
    if (userConfig.environments) {
        Object.keys(userConfig.environments).forEach(env => {
            if (merged.environments[env]) {
                merged.environments[env] = {
                    ...merged.environments[env],
                    ...userConfig.environments[env]
                };
            }
        });
    }
    
    return merged;
}

function detectEnvironment(hostname, config) {
    for (const [envKey, envConfig] of Object.entries(config.environments)) {
        for (const url of envConfig.urls) {
            if (hostname.includes(url)) {
                return envKey;
            }
        }
    }
    return null;
}