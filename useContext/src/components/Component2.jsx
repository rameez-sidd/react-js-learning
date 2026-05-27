import React, { useContext } from 'react'
import LastComp from './LastComp'
import { myContext } from '../context/myContext'

const Component2 = () => {

  const count = useContext(myContext)
  return (
    <div>Component2
        <p>{count}</p>
        <LastComp/>
    </div>
  )
}

export default Component2