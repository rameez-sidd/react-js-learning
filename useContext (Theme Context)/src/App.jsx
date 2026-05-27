import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
import Panel from './components/Panel'
import { themeContext } from './context/ThemeContext'

function App() {
  const [theme, setTheme] = useState('light')


  const handleChange = () => {
    if(theme === 'light') {
      setTheme('dark')
    } else {
      setTheme('light')
    }
  }

  return (
    <>
      
      <themeContext.Provider value={theme}>
          <Panel/>
          <label>
            <input type="checkbox" onChange={handleChange}/>
            Use {theme === 'dark' ? 'light' : 'dark'} mode
          </label>
      </themeContext.Provider>
    </>
  )
}

export default App
