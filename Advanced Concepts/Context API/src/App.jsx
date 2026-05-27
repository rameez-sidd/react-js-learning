import React from 'react'
import Navbar from './Navbar'
import { UserProvider } from './context/UserContext'

const App = () => {
  return (
    <div>
      <UserProvider>
        <Navbar/>

      </UserProvider>
    </div>
  )
}

export default App