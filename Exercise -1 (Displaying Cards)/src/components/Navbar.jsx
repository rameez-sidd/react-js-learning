import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='container'>
        <div>Logo</div>
        <div className='links-container'>
            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Gallery</a>
        </div>
    </div>
  )
}

export default Navbar