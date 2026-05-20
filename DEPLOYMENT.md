Deployment steps — Frontend (Vercel) and Backend (Render)

Overview
- This repository contains a static frontend in `frontend/` and a Node/Express backend in `backend/`.
- Recommended deployment:
  - Frontend: Vercel (serves `frontend/` as static site)
  - Backend: Render (Node service)

What I changed
- Updated `vercel.json` to explicitly build `frontend/` as a static site, rewrite `/api/*` to the backend URL, and route all requests to `index.html`.
- Added `backend/render.yaml` which configures a simple Node web service for Render. It does not contain secrets — configure those in Render's dashboard.

Frontend — Vercel (quick)
1. In the Vercel dashboard, create a new project and import this repository.
2. In Project Settings -> Root Directory, set to `/` (the repo root) — the `vercel.json` already points Vercel to `frontend/` for static build.
3. Ensure Environment variables are not required for the static site.
4. Deploy. If you still see a blank page:
   - Open browser DevTools (Console & Network) and look for 404/JS errors.
   - Confirm that the build output lists `index.html` and `css/`, `js/`, `images/` files.

Backend — Render (quick)
1. On Render, create a new Web Service and connect this repository (select `backend` branch if you use branches).
2. Render will detect `render.yaml` and use it to build. Alternatively, set:
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
3. IMPORTANT: Add required environment variables in Render's dashboard (Settings -> Environment):
   - `GEMINI_API_KEY_AI` — (your AI key)
   - `GEMINI_API_KEY_DISEASE` — (your disease key)
   - Optionally set `GEMINI_API_URL`, `GEOCODE_URL`, `WEATHER_URL` if you override defaults.
4. Deploy; note the service URL (e.g. `https://<service-name>.onrender.com`).

Wire frontend -> backend
- `vercel.json` currently rewrites `/api/:path*` to `https://farmer-aid-backend.onrender.com/api/:path*`.
- After your Render service is deployed, replace `https://farmer-aid-backend.onrender.com` with the actual Render service URL in `vercel.json` if different.

Local testing (quick)
- Start backend locally:
```powershell
cd "C:\Users\Administrator\Desktop\Farmer aid\backend"
npm install
npm run dev
```
- Serve frontend locally:
```powershell
cd "C:\Users\Administrator\Desktop\Farmer aid\frontend"
python -m http.server 8000
# open http://localhost:8000
```

Troubleshooting tips
- If APIs fail from the browser, open DevTools -> Console/Network and check for CORS or 4xx/5xx errors.
- Confirm backend `PORT` is set by Render (Render sets this automatically). The server listens on `process.env.PORT`.
- Ensure environment variables on Render are set (the server returns helpful errors if Gemini keys are missing).

If you want, I can:
- Update the `vercel.json` rewrite after you give me the actual Render service URL.
- Help parse specific DevTools/network errors if you paste them here.

