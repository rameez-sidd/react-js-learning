import React, { useEffect, useRef, useState } from 'react'

// Storing a mutable value which persists even after re-render
const Example1 = () => {
  const [count, setCount] = useState(0);
  const myRef = useRef(0);
  const prevCountRef = useRef();
  
  
  useEffect(() => {
    myRef.current = myRef.current + 1;
    alert(`value of myRef ${myRef.current}`)
  })

  useEffect(()=>{
    prevCountRef.current = count;
  }, [count])

  return (
    <div>
      <p>count is {count}</p>
      <p>Previous Count is {prevCountRef.current}</p>
      <button onClick={()=>setCount(count+1)}>Click Me</button>
    </div>

    // Everytime the value of count changes the component re-renders and every time the component re-renders the first useEffect setup code runs and inside that we are incrementing the value of myRef current property by 1. Note that even the component re-renders every time the value of myRef persists even after that. If i would have declared it as a normal variable then it re-declared everytime the component renders.
  )
}

export default Example1
