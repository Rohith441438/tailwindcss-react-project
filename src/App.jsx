import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Navbar } from './Navbar'
import {Grid} from './Grid'
import { DarkMode } from './DarkMode'

function App() {
  return (
    // <div className="bg-blue-200 p-10 m-5">
    //   <p className="text-xl font-semibold text-center text-green-500">Hello world</p>
    // </div>
    // <Navbar/ >
    <DarkMode />
  )
}

export default App
