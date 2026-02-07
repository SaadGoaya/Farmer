This folder is intended to contain the frontend app (Vite/React or static site).

Suggested move commands (PowerShell):

# Create folders
New-Item -ItemType Directory -Path frontend
New-Item -ItemType Directory -Path backend
New-Item -ItemType Directory -Path backend\routes
New-Item -ItemType Directory -Path backend\controllers
New-Item -ItemType Directory -Path backend\models
New-Item -ItemType Directory -Path backend\middleware

# Move existing static/site or Vite files into frontend (adjust patterns if you have additional files)
Move-Item .\*.html frontend\
Move-Item .\css frontend\ -Force
Move-Item .\images frontend\ -Force
Move-Item .\js frontend\ -Force

# If this is an existing Vite/React app, also move these
Move-Item .\package.json frontend\
Move-Item .\vite.config.* frontend\ -ErrorAction SilentlyContinue
Move-Item .\src frontend\ -Force
Move-Item .\public frontend\ -Force

# Initialize backend
cd backend
npm install

# Start backend (development)
npm run dev
