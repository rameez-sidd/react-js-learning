import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './assets/components/Navbar'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './assets/components/Home'
import About from './assets/components/About'
import Contact from './assets/components/Contact'
import Users from './assets/components/Users'
import NotFound from './assets/components/NotFound'

function App() {
  const [count, setCount] = useState(0)
  



  return (
    <>
      {shouldShowNavbar && <Navbar />}
     

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about/*' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/users/:user' element={<Users/>}/>
        <Route path='*' element={<NotFound/>}/>

      </Routes>
    </>
  )
}


export default App
