import React, { useContext } from 'react'
import Profile from './Profile'
import { ThemeContext } from './context/ThemeContext';

const Navbar = () => {
    const {theme, toggleTheme} = useContext(ThemeContext);

    

    return (
        <div style={{
            background: theme === "light" ? "#fff" : "#333",
            color: theme === "light" ? "#000" : "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "8px",
            borderBottom: theme === "light" ? "1px solid #ccc" : "1px solid #555"
        }}>
            <p>Logo</p>
            <Profile />

            <button onClick={toggleTheme}>{theme === "light" ? "dark" : "light"}</button>
        </div>
    )
}

export default Navbar