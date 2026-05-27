import React, { useContext } from 'react'
import { themeContext } from '../context/ThemeContext'
import Button from './Button';

const Panel = () => {
  const theme = useContext(themeContext)
  const className = 'panel-' + theme;
  return (
    <div className={className + ' panel-design'}>
        <h2> Welcome to my website</h2>
        <Button title='Sign Up'/>
        <Button title='Login'/>
    </div>
  )
}

export default Panel