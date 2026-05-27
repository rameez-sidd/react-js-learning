import React, {memo} from 'react'


const Navbar = (props) => {
    console.log('Navbar Re-rendered')
  return (

    <div>
        I am a Navbar from {props.name}
        <button onClick={props.changeName}>Change Name</button>
    </div>
  )
}


//  We have used memo here, still the Navbar is re-rendering even if the props doesnt change
//  It is happening bacause we are passing a function as prop to the Navbar, which gets re-created every time the parent component re-renders even tho the function remains exactly the same. So what we can do is we can wrap that function inside useCallback()
export default memo(Navbar)