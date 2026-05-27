import React, { useState } from 'react'
import './App.css'

const App = () => {
  const handleOnChange = (e) => {
    setText(e.target.value);
  }

  const convToUpper = () => {
    let newText = text.toUpperCase();
    setText(newText);
  }

  const [text, setText] = useState('Rhis');
  return (
    <div className='page'>
      <textarea name="text" id="text" cols='100' rows='10' placeholder='Enter Text Here' value={text} onChange={handleOnChange}></textarea>
      <button onClick={convToUpper}>Convert to Uppercase</button>
      <div>
        <p>Words : {text.split(' ').length}</p>
        <p>Characters : {text.length}</p>
      </div>

      <div>
        <h2>Preview</h2>
        <p>{text}</p>
      </div>
      
    </div>
  )
}

export default App