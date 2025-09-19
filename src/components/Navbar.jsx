import React, { useState } from 'react'
import { LuSunMoon } from "react-icons/lu";
import "./Navbar.css" 
  
const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () =>{
    document.body.classList.toggle("dark-theme")
    setDarkMode(!darkMode);
  }
  return (
    <>
    <div className="navbar">
      <div></div>
      <h1>Dictinary 📖</h1>
      
      <div className="icon">
        <button className="btn" onClick={toggleTheme}><LuSunMoon /></button>
    </div>
    </div>
    
     
    </>
  )
}

export default Navbar
