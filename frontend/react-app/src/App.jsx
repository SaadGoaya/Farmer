import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import IframePage from './pages/IframePage'

export default function App() {
  return (
    <div style={{height:'100vh',display:'flex',flexDirection:'column'}}>
      <nav style={{padding:'8px 16px',background:'#fff',boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>
        <Link to="/" style={{marginRight:12}}>Home</Link>
        <Link to="/weather" style={{marginRight:12}}>Weather & Crop Advisory</Link>
        <Link to="/diseases" style={{marginRight:12}}>Diseases</Link>
        <Link to="/ai-assistant" style={{marginRight:12}}>AI Assistant</Link>
        <Link to="/about">About</Link>
      </nav>

      <div style={{flex:1}}>
        <Routes>
          <Route path="/" element={<IframePage srcPath="/index.html" />} />
          <Route path="/weather" element={<IframePage srcPath="/weather.html" />} />
          <Route path="/diseases" element={<IframePage srcPath="/diseases.html" />} />
          <Route path="/ai-assistant" element={<IframePage srcPath="/ai-assistant.html" />} />
          <Route path="/about" element={<IframePage srcPath="/about.html" />} />
        </Routes>
      </div>
    </div>
  )
}
