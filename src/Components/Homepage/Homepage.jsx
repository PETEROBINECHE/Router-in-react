import React from 'react'
import { useNavigate, NavLink } from 'react-router-dom';
import "./Homepage.css"


const Homepage = () => {

  const navigate = useNavigate();


  const handleSignup = () => {
    navigate("/")
  }

  const handleslogin = ()=>{
    navigate("/login")
  }

  return (
    <>
      <div className="hompage_contaner">
        <h1>Wlecome to home pages</h1>
        <div className="btn_rout">
            <button onClick={handleSignup}>Singup</button>
            <button onClick={handleslogin}>Login</button>
        </div>
      </div>
    </>
  )
}

export default Homepage
