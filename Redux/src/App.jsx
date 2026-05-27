import './App.css'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, incrementByAmount } from './redux/features/counter/counterSlice'

function App() {
  const count = useSelector((state)=>state.counter.value)
  const dispatch = useDispatch()

  const [amt, setAmt] = useState(0)

  const handleChange = (e)=> {
    const value = e.target.value
    value === '' ? setAmt('') : (!isNaN(parseInt(value) && setAmt(parseInt(value))))
    console.log(amt)
  }

  return (
    <>
     <div className='container'>
      <button onClick={()=> dispatch(decrement())}>-</button>
      <span>{count} </span>
      <button onClick={()=> dispatch(increment())}>+</button>
     </div>

     <div>
       <input type="number" name="number" id="" value={amt} onChange={handleChange} />
       <button onClick={()=> dispatch(incrementByAmount(amt))}>GO</button>
     </div>
     
    </>
  )
}

export default App
