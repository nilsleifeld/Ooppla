log('🚀 Lade Ooppla Chrome Extension ...');

let currentConfig = null;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

async function init() {
    try {
        currentConfig = await loadConfig();
        setTimeout(() => {
            createBanner();
            log('✅ Ooppla Chrome Extension geladen.');
        }, 10);
    } catch (error) {
        log('❌ Fehler beim Laden der Konfiguration: ' + error.message);
        // Fallback auf Standard-Konfiguration
        setTimeout(() => {
            createBanner();
            log('✅ Ooppla Chrome Extension mit Standard-Konfiguration geladen.');
        }, 10);
    }
}

function createBanner() {
    const bannerId = 'ooppla-banner';
    if (document.getElementById(bannerId)) {
        return;
    }
    const env = getEnv();
    if (!env) {
        log('⚠️ Environment konnte nicht ermittelt werden. Kein Banner wird angezeigt.');
        return;
    }
    log(`🌍 Aktuelles Environment: ${env}`);

    const banner = document.createElement('div');
    banner.id = bannerId;
    banner.classList.add('ooppla-banner');
    banner.classList.add('ooppla-banner--' + env.toLowerCase());
    
    document.body.insertBefore(banner, document.body.firstChild);
}

/**
 * @typedef {'PROD' | 'LOCAL' | 'TEST'} Env
 */


/**
 * @returns {Env | null}
 */
function getEnv() {
    const hostname = window.location.hostname;
    log(`🔍 Ermittele Environment für Hostname: ${hostname}`);

    // Verwende geladene Konfiguration oder Fallback
    const config = currentConfig || OOPPLA_CONFIG;
    
    // Prüfe alle Environments
    for (const [envKey, envConfig] of Object.entries(config.environments)) {
        for (const url of envConfig.urls) {
            if (hostname.includes(url)) {
                log(`✅ Environment gefunden: ${envKey} (${url})`);
                return envKey;
            }
        }
    }
    
    log(`⚠️ Kein passendes Environment für ${hostname} gefunden`);
    return null;
}

function log(message) {
    console.debug(`[Ooppla] ${message}`);
}