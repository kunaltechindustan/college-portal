const indicator = document.querySelector('#database-indicator')
const statusText = document.querySelector('#database-status')
const detailText = document.querySelector('#database-detail')
const lastChecked = document.querySelector('#last-checked')
const refreshButton = document.querySelector('#refresh-health')
const localAddress = document.querySelector('#local-address')

localAddress.textContent = window.location.host

const setDatabaseStatus = (state, label, detail) => {
    indicator.className = `status-indicator is-${state}`
    statusText.textContent = label
    detailText.textContent = detail
    lastChecked.textContent = new Date().toLocaleTimeString()
}

const refreshHealth = async () => {
    refreshButton.disabled = true
    statusText.textContent = 'Checking connection'
    detailText.textContent = 'Contacting the health endpoint.'
    indicator.className = 'status-indicator is-checking'

    try {
        const response = await fetch('/health', { cache: 'no-store' })
        const result = await response.json()

        if (!response.ok || result.database !== 'connected') {
            throw new Error('Database connection is unavailable.')
        }

        setDatabaseStatus('online', 'Connected', 'The configured database is reachable.')
    } catch (error) {
        setDatabaseStatus('offline', 'Unavailable', 'Check the server log and database configuration.')
    } finally {
        refreshButton.disabled = false
    }
}

refreshButton.addEventListener('click', refreshHealth)
refreshHealth()
