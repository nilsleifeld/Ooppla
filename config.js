/**
 * Konfiguration für verschiedene Umgebungen
 */
const OOPPLA_CONFIG = {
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
            urls: [
                'localhost',
                '127.0.0.1'
            ]
        }
    }
};

/**
 * Lädt die gespeicherte Konfiguration aus Chrome Storage
 * @returns {Promise<Object>}
 */
async function loadConfig() {
    try {
        const result = await chrome.storage.sync.get(['oopplaConfig']);
        if (result.oopplaConfig) {
            // Merge mit Default-Konfiguration
            return mergeConfig(OOPPLA_CONFIG, result.oopplaConfig);
        }
    } catch (error) {
        console.debug('[Ooppla] Fehler beim Laden der Konfiguration:', error);
    }
    return OOPPLA_CONFIG;
}

/**
 * Speichert die Konfiguration in Chrome Storage
 * @param {Object} config 
 */
async function saveConfig(config) {
    try {
        await chrome.storage.sync.set({ oopplaConfig: config });
        console.debug('[Ooppla] Konfiguration gespeichert');
    } catch (error) {
        console.debug('[Ooppla] Fehler beim Speichern der Konfiguration:', error);
    }
}

/**
 * Merged zwei Konfigurationsobjekte
 * @param {Object} defaultConfig 
 * @param {Object} userConfig 
 * @returns {Object}
 */
function mergeConfig(defaultConfig, userConfig) {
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