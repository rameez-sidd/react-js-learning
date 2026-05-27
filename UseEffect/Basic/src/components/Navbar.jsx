import React, { useEffect, useState } from 'react'

const Navbar = ({color}) => {
    
    // Case 1 : Run on every render
    useEffect(() => {
        alert("Hey, I will run on every render");
    })

    // Case 2 : Run on first render only
    useEffect(() => {
        alert("Hey, I run on only the first render");
    }, [])

    // Case 3 : Run everytime the dependencies change
    useEffect(() => {
        alert("Hey, I am running because color was changed");
    }, [color]);

    return (
        <div style={{width : '100%', backgroundColor : 'red'}}>
            This is the navbar of color {color}
        </div>
    )
}

export default Navbar