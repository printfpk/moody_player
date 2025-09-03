import React, { useState } from 'react'

import FacialExpression from './components/FacialExpression'

import "./facialExpression.css"

import './App.css'

function App() {
   const [Songs, setSongs] = useState([
        {
            title:"test_title",
            artist:"test_artist",
            url:"test_url",

        },
        {
            title:"test_title_2",
            artist:"test_artist_2",
            url:"test_url_2",
        }

    ])
  
  return (
    <>
      <FacialExpression setSongs={setSongs} />
      <MoodSongs Songs={Songs} />
    </>
  )
}

export default App