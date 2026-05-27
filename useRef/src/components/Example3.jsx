import React, { useRef } from 'react'

const Example3 = () => {
  const inputRef = useRef(null)

  const focusInput = () => {
    inputRef.current.focus();
  }

  // Accessing a DOM Element
  return (
    <div>
        <input ref={inputRef} type="text" />
        <button onClick={focusInput}>Focus</button>
    </div>
  )
}

export default Example3