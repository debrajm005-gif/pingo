// Centralized API configuration.
// Points the installed APK at the backend running on your machine.
// Your PC's LAN IP is 192.168.1.44 and the server listens on port 4000.
// To point the APK at a hosted backend, set this to e.g.:
//   const API_BASE_URL = 'https://pingo-backend.example.com'
const API_BASE_URL = 'http://192.168.1.44:4000'

export default API_BASE_URL
