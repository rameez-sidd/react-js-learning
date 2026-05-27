import React, { useContext } from 'react'
import { UserContext } from './context/UserContext'

const Profile = () => {
    const {user} = useContext(UserContext);
    console.log(user);
    

  return (
    <div>
        {
            user ? <span>{user?.name}</span> : <span>Login</span>
        }
    </div>
  )
}

export default Profile