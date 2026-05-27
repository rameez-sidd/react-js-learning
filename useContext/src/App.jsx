import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Component1 from './components/Component1'
import { myContext } from './context/myContext'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <myContext.Provider value={count}>
        <div>{count}</div>
        <button onClick={()=> {setCount(count+1)}}>CLick here</button>
        <Component1/>
      </myContext.Provider>
      

    </>
  )
}

export default App
