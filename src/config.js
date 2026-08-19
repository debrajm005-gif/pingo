// Centralized API configuration.
// Prefer an environment override so the same app works in local dev, LAN testing,
// and a deployed backend without editing source files for each machine.
// Example: VITE_API_BASE_URL=http://192.168.1.44:4000
const configuredBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '')
const API_BASE_URL = configuredBaseUrl || 'http://localhost:4000'

export default API_BASE_URL
