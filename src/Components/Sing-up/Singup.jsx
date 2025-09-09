import "./Sing-up.css"
import React, { useState } from "react";
import { LuEyeClosed, LuEye } from "react-icons/lu";
import { AiOutlineGoogle } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

const Singup = () => {

   const [userName, setUserName] = useState("");
  const [fristName, setFristName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cfmpassword, setCfmPassword] = useState("");

  const [eyePassword, setEyePassword] = useState(false);
  const [cloedPassword, setCloedPassword] = useState(false);

  const handleeyePassword = () => {
    setEyePassword(!eyePassword);
  };
  const handlecloedPassword = () => {
    setCloedPassword(!cloedPassword);
  };

  const navigate = useNavigate();

  const movetohomepage =()=>{
    navigate("./homepage")
  }

  const handlecilck = () => {
    console.log(userName, fristName, lastName, email, password, cfmpassword);
  };

  return (
    <div>
       <div className="singup_container">
        <div className="singup_rapper">
          <div className="singup_text">
            <h3>Create Account</h3>
          </div>
          <div className="inputrapper">
            <label For="UserName">UserName</label>
            <input
              type="text"
              name=""
              placeholder="UserName"
              value={userName}
              id="UserName"
              className="input_style"
              onChange={(e) => {
                setUserName(e.target.value);
              }}
            />

            <label for="FristName">FristName</label>
            <input
              type="text"
              name=""
              placeholder="joe"
              value={fristName}
              id="FristName"
              className="input_style"
              onChange={(e) => {
                setFristName(e.target.value);
              }}
            />

            <label for="LastName">LastName</label>
            <input
              type="text"
              name=""
              placeholder="dom"
              value={lastName}
              id="LastName"
              className="input_style"
              onChange={(e) => {
                setLastName(e.target.value);
              }}
            />

            <label for="Email">Email</label>
            <input
              type="Email"
              name=""
              placeholder="example@email.com"
              value={email}
              id="Email"
              className="input_style"
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />

            <label for="Password">Password</label>
            <div className="for_eye2">
              <input
                type={eyePassword ? "text" : "password"}
                name=""
                placeholder="Password"
                value={password}
                id="password"
                className="input_style3"
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />

              {eyePassword ? (
                <LuEyeClosed
                  className="EyeClosed2"
                  onClick={handleeyePassword}
                />
              ) : (
                <LuEye className="EyeClosed" onClick={handleeyePassword} />
              )}
            </div>

            <label for="password">Comfirm Password</label>
            <div className="for_eye2">
              <input
                type={cloedPassword ? "text" : "password"}
                name=""
                placeholder="Comfirm Password"
                value={cfmpassword}
                id="password"
                className="input_style3"
                onChange={(e) => {
                  setCfmPassword(e.target.value);
                }}
              />
              {cloedPassword ? (
                <LuEyeClosed
                  className="EyeClosed2"
                  onClick={handlecloedPassword}
                />
              ) : (
                <LuEye className="EyeClosed" onClick={handlecloedPassword} />
              )}
            </div>
          </div>

          <div className="fgpassword_contaner">
            <div className="fgpassword_text">
              <span>Forgot Password</span>
            </div>
          </div>

          <div className="Google_contaner">
            <div className="Google_text">
              <AiOutlineGoogle />
              <span>Sign in with Google</span>
            </div>
          </div>

          <button onClick={movetohomepage} className="btn">
            Sign up
          </button>
        </div>
      </div>
    </div>
  )
}

export default Singup
