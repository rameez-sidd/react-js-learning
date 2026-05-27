import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Skills from './Skills'

const About = () => {
  return (
    <div>
        About

        <Routes>
            <Route path='skills' element={<Skills/>}/>

        </Routes>
    </div>
  )
}

export default About