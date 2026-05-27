import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [form, setForm] = useState({})

  const handleClick = () => {
    alert('Button is CLicked')
  }

  const handleMouseOver = (e) => {
    e.target.classList.toggle('green')
  }

  const handleChange = (e) => {
    setForm({...form, [e.target.name] : e.target.value })
  }

  return (
    <>
      <button onClick={handleClick}>CLick me</button>

      <div className='myDiv red' onMouseOver={handleMouseOver}>Hey I am a Box</div>


      {/* handling multiple inputs change */}
      <input type='text' name='name' value={form.name? form.name: ''} onChange={handleChange}></input>
      <input type='email' name='email' value={form.email? form.email: ''} onChange={handleChange}></input>

      {/* Event Bubbling */}
      <div className='bubbleDiv' onClick={()=> {alert('Div is clicked')}}>
        <button onClick={(e)=>{
          e.stopPropagation()   // stops event bubbling or propagation
          alert('button inside div is clicked')}}>Button inside div</button>
      </div>
    </>
  )
}

export default App
