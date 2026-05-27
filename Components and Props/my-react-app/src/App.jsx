import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'

const App = () => {
  return (
    <div className='page'>
      <Header siteName = 'Presenta'/>  
      <main>This is our main section</main>
      <Footer author='Rameez Siddiqui'/>
    </div>
  )
}

export default App