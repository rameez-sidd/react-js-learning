import { createContext, useEffect, useState } from "react";

// context creation
export const UserContext = createContext();

// provider creation
export const UserProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const fetchUser = async (id) => {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(res => res.json())

        console.log(response)
        setUser(response);
        
    }

    useEffect(() => {
        // fetchUser(1);
    }, [])

    return <UserContext.Provider value={{user}}>
        {children}
    </UserContext.Provider>
}

import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Home() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div style={{ 
      background: theme === "light" ? "#fff" : "#333", 
      color: theme === "light" ? "#000" : "#fff",
      height: "100vh"
    }}>
      <h1>{theme.toUpperCase()} MODE</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}

export default Home;



