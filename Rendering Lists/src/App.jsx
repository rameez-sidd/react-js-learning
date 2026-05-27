import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const people = [
    {
      id: 0,
      name: 'ShahRukh Khan',
      desc: 'ShahRukh Khan is an Indian Actor. The most popular actor in the world'
    },
    {
      id : 1,
      name: 'Virat Kohli',
      desc: 'Virat Kohli is an Indian Cricketer. One of the best cricketers we have in our country'
    },
    {
      id: 2,
      name: 'Narendra Modi',
      desc: 'Narendra Modi is the Prime Minister of India'
    },
    {
      id: 3,
      name: 'APJ Abdul Kalam',
      desc: 'APJ Abdul Kalam was a great scientist from our country. He has some of the greatest contributions in the space researches.'
    }
  ]

  // const listItems = people.map((person) => <div key={person.id} className='divs'>
  //   <h3>{person.name}</h3>
  //   <p>{person.desc}</p>
  // </div>)

  return (
    <>
      <ul>
        {/* {listItems} */}

        
        {people.map((person) => <div key={person.id} className='divs'>
          <h3>{person.name}</h3>
          <p>{person.desc}</p>
        </div>)}

        
      </ul>
      
    </>
  )
}

export default App
