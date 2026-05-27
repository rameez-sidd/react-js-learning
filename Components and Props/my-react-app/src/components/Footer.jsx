import React from 'react'
import './Footer.css'

const Footer = (props) => {
  return (
    <footer>
        Copyright &copy; 2024 by {props.author} | All Rights Reserved
    </footer>
  )
}

Footer.defaultProps = {
    author : "Author Name"
}

export default Footer