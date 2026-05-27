import React, { useContext } from 'react'
import { themeContext } from '../context/ThemeContext'

const Button = ({title}) => {

  const theme = useContext(themeContext)

  const className = 'button-' + theme

  return (
    <button className={className + ' button-design'}>{title}</button>
  )
}

export default Button