import React from 'react'

export default function IframePage({ srcPath }) {
  // srcPath should point to a copy of the original HTML file placed in the same public folder as this React app.
  // To preserve exact UI/JS, place index.html, weather.html, diseases.html, ai-assistant.html, about.html
  // into `frontend/react-app/public/` so they are served at `/index.html`, `/weather.html`, etc.

  return (
    <iframe
      src={srcPath}
      title="Farmer Aid"
      style={{width:'100%',height:'100%',border:0}}
      sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
    />
  )
}
