import React, { useRef, useState } from 'react'

const Example2 = () => {
  const timerRef = useRef(null)
  const [count, setCount] = useState(0)

  const startTimer = () => {
    // timerRef.current holds the setInterval ID so we can clear it with clearInterval
    timerRef.current = setInterval(() => {
        setCount(prevCount => prevCount + 1)
    }, 1000)
  }

  const stopTimer = () => {
    clearInterval(timerRef.current)
  }
  
  // Storing a mutable value
  return (
    <div>
      <p> Timer : {count} seconds</p>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>

    </div>
  )
}

export default Example2