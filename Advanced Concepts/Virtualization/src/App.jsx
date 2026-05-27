import React from 'react'
import ListItem from './ListItem'
import VirtualizedList from './VirtualizedList'

const App = () => {
  return (
    <div className='container'>
      <h2>List</h2>
      <VirtualizedList height={600} width={1024} itemHeight={50} />
      <footer>footer</footer>
    </div>
  )
}

export default App