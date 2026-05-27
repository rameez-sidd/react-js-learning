import { useCallback, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('Rameez')

  const [me, setMe] = useState(0)


  // Without useCallback()
  // const changeName = () => {
  //   console.log('Function re-created')
  //   setName('Sairish')
  // }

  // With useCallback()
  const changeName = useCallback(() => {
    console.log('function called')
  }, [me])

  return (
    <>
      <Navbar name={name} changeName={changeName}/>

      <button onClick={()=> setMe((me)=> me+3)}>Change Me</button>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        
      </div>
     
    </>
  )
}

export default App
