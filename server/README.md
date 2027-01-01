# Shekarchi API

Node.js API service for the Shekarchi mobile web app.

## Endpoints
- GET /health
- GET /v1/search?q=product
- POST /v1/search/image (multipart field: file)

The API intentionally never fabricates prices. Real offers require authorized, reachable merchant data feeds or APIs. Image search requires a configured vision provider.

## Deploy
Deploy this directory as a Railway service (Root Directory: /server). Railway must build with Nixpacks and run `npm start`. Set the resulting public URL in the app's API setting.
