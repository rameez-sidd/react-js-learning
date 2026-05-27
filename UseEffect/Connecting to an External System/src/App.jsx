import { useState, useEffect } from 'react'
import { createConnection } from './components/Chat'
import './App.css'

function ChatRoom({roomID}){
  const [serverURL, setServerURL] = useState('https://localhost:1234');

  useEffect(() => {
    const connection = createConnection(serverURL, roomID);
    connection.connect();

    return () => {
      connection.disconnect();
    }
  }, [roomID, serverURL])

  return (
    <>
      <label>
        Server URL :
        <input value={serverURL} onChange={e => setServerURL(e.target.value)} />
      </label>
      <h1>Welcome to the {roomID} room</h1>
    </>
  )
} 

function App() {
  const [roomID, setRoomID] = useState("general")
  const [show, setShow] = useState(false)


  return (
    <>
      <label>
        Choose the chat room :  
        <select value={roomID} onChange={e => setRoomID(e.target.value)}>
          <option value="general"></option>
          <option value="travel"></option>
          <option value="music"></option>
        </select>
      </label>

      <button onClick={() => setShow(!show)}>
        {show ? 'Close Chat' : 'Open Chat'}
      </button>
      {show && <hr/>}
      {show && <ChatRoom roomID={roomID}/>}

    </>
  )
}

export default App
