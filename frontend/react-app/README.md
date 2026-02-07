# Farmer Aid — React Wrapper

This folder contains a minimal React + Vite wrapper that loads the original static site pages inside an iframe.

Key points:
- Vite is configured to serve the parent `frontend/` folder as the static `publicDir` (see `vite.config.js`).
- The original HTML/CSS/JS remain unchanged in `../` and are served at `/index.html`, `/weather.html`, `/diseases.html`, `/ai-assistant.html`, `/about.html`.

Run locally:

```powershell
cd frontend/react-app
npm install
npm run dev
# open http://localhost:5173 in your browser
```

Notes:
- Do not remove or rename files in the top-level `frontend/` folder — the React wrapper expects those originals to remain.
- A `.gitignore` has been added and previously committed `node_modules` folders were removed from the repository.
