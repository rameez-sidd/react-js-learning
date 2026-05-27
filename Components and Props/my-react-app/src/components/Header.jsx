import React from 'react'
import PropTypes from 'prop-types'
import './Header.css'

const Header = (props) => {
  return (
    <header>
      <div className='logo'>{props.siteName}</div>
      <nav>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  )
}

// Setting the prop Types
Header.propTypes = {
  siteName : PropTypes.string,
}

// Default props
Header.defaultProps = {
  siteName : 'Site Title'
}

export default Header