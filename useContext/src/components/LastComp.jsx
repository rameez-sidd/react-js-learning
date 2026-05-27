import React, { useContext } from 'react'
import { myContext } from '../context/myContext'

const LastComp = () => {

  const countVal = useContext(myContext)
  
  return (
    <div>LastComp
        <p>{countVal}</p>
        
    </div>
  )
}

export default LastComp