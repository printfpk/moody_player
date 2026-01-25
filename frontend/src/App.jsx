import React, { useState } from 'react'
import FacialExpression from './components/FacialExpression'
import MoodSongs from './components/MoodSongs'
import './App.css'

function App() {
  const [Songs, setSongs] = useState([])
  
  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <div className="logo-icon">🎵</div>
          <h1>Moody Player</h1>
        </div>
      </header>
      
      <main className="app-main">
        <FacialExpression setSongs={setSongs} />
        <MoodSongs Songs={Songs} />
      </main>
    </div>
  )
}

export default App