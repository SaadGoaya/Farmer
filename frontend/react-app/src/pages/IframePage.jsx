import React from 'react'

export default function IframePage({ srcPath }) {
  // We configure Vite to serve the original `frontend/` folder as the public directory
  // (see vite.config.js -> publicDir). That means the original pages remain untouched
  // at the root paths: `/index.html`, `/weather.html`, `/diseases.html`, `/ai-assistant.html`, `/about.html`.
  // The iframe srcPath should reference those root paths (e.g. `/index.html`).

  return (
    <iframe
      src={srcPath}
      title="Farmer Aid"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0 }}
      sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
    />
  )
}
