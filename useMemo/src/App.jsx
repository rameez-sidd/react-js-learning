import { useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const expensiveCalculation = (num)=> {
  console.log('Running expensive calculations....')
  // simulating expensive calculation
  for(let i=0; i<30000000000; i++){}
  return num*2
}

function App() {
  const [count, setCount] = useState(0)
  const [num, setNum] = useState(5)

  // without useMemo()
  // const val = expensiveCalculation(num)

  // with useMemo()
  const val = useMemo(()=> expensiveCalculation(num), [num])




  return (
    <>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <button onClick={() => setNum((num) => num + 1)}>
          Num is {num}
        </button>
       </div>
    </>
  )
}

export default App
