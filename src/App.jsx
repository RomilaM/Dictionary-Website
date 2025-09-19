import React, { useState } from 'react'

import "./index.css"
import Navbar from './components/navbar'
import WordOfDay from './components/WordOfDay'

import Result from './components/Result'
const App = () => {
  
  return (
    <>
    <div className="dic">
        <Navbar/>
      </div>
      <div className="container">
        <WordOfDay/>
        <div className="res">
          <Result/>
        </div>
      </div>
     </> 
    
  )
}

export default App
