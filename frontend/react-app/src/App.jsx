import React from 'react'
import IframePage from './pages/IframePage'

export default function App() {
  // Render the original site inside a full-viewport iframe so the original
  // HTML/CSS/JS control navigation and scrolling (prevents duplicate navbars
  // and double scrollbars introduced by a parent nav).
  return <IframePage srcPath="/index.html" />
}
