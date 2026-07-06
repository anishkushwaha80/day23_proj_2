import React, { useState } from 'react'
import Login from "./Login"

function Work() {
    const [name, setName] = useState("");
    const [pass1, setPass1] = useState("");
    const [pass2, setPass2] = useState("");
  return (
    <>
    <input
     type="text"
     placeholder="Enter Your Name"
     onChange={(e) => {
        setName(e.target.value);
     }}
     />
     <input
       type="password"
       placeholder="confirm Your Password"
       onClick={(e) => {
        setPass1(e.target.value);
       }}
       />
       <input
       type="password"
       placeholder="confirm Your passwod"
       onClick={(e) =>{
        setPass2(e.target.value)
       }}
       />
     <h1>Good Morning{name}</h1>
     <p>
        Password:{pass1} <br /> confirm: {pass2}
     </p>
     <h2>
        {pass1=== pass2 ? "Password Matched" : "Password Do Not Matched"}
     </h2>
     Conditional Re-Rendering
     {name === "Admin" && pass1 === "Admin1234" ? <Home /> : <Login />}
    </>
    
  );
}

export default Work;