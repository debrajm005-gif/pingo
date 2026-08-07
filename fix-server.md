# Fix "Unable to reach the server" - Tracking

## Diagnosis
- Backend server: NOT running (nothing on port 4000)
- MongoDB: OK (MONGO_OK)
- CORS: broken (only allows localhost:5173, blocks Capacitor app)
- Server binds default (localhost) - device can't reach
- Error handling hides real error

## Steps
- [x] server/index.js - CORS allow all/origins, bind 0.0.0.0, add logging, centralized error handling
- [x] src/components/AuthPage.jsx - surface real error, add logging, add request timeout
- [x] src/config.js - document LAN IP correctly
- [x] Start server on 0.0.0.0:4000 and verify with curl
- [x] Verified: health OK, CORS `*` OK, signup OK (created user), login OK
- [x] Update fix-server-error-TODO.md

