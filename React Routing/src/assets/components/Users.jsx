import React from 'react'
import { useParams } from 'react-router-dom'

const Users = () => {
  const params = useParams()
  return (
    <div>User is {params.user}</div>
  )
  
}

export default Users