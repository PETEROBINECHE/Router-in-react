import React from 'react'
import "./Forgetpassword.css"
import { useState } from "react";
import { LuEyeClosed, LuEye } from "react-icons/lu";
import { AiOutlineGoogle } from "react-icons/ai";

const Forgetpassword = () => {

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
    
      const handlecilck = () => {
        console.log(userName, fristName, lastName, email, password, cfmpassword);
      };

  return (
    <div>
      <div className="forgot_contaner">
        <div className="forgot_rapper">
            <div className="forgot_tex">
                <p>Forgot Password</p>
            </div>

            <div className="inputrapper1">
                        <label for="Email">Enter Old Password</label>
                        <input
                          type="Email"
                          name=""
                          placeholder="Old Password"
                          value={email}
                          id="Email"
                          className="input_style12"
                          onChange={(e) => {
                            setEmail(e.target.value);
                          }}
                        />
            
                        <label for="Password">New Password</label>
                        <div className="for_eye00">
                          <input
                            type={eyePassword ? "text" : "password"}
                            name=""
                            placeholder="New Password"
                            value={password}
                            id="password"
                            className="input_style222"
                            onChange={(e) => {
                              setPassword(e.target.value);
                            }}
                          />
            
                          {eyePassword ? (
                            <LuEyeClosed
                              className="EyeClosed"
                              onClick={handleeyePassword}
                            />
                          ) : (
                            <LuEye className="EyeClosed" onClick={handleeyePassword} />
                          )}
                        </div>
            
                        <label for="password">Comfirm Password</label>
                        <div className="for_eye00">
                          <input
                            type={cloedPassword ? "text" : "password"}
                            name=""
                            placeholder="Comfirm New Password"
                            value={cfmpassword}
                            id="password"
                            className="input_style222"
                            onChange={(e) => {
                              setCfmPassword(e.target.value);
                            }}
                          />
                          {cloedPassword ? (
                            <LuEyeClosed
                              className="EyeClosed"
                              onClick={handlecloedPassword}
                            />
                          ) : (
                            <LuEye className="EyeClosed" onClick={handlecloedPassword} />
                          )}
                        </div>
                      </div>


            <div className="forgot_button_contaner">
                <button onClick={handlecilck} className="forgot_btn1">
                  Reset Password
                </button>
            </div>

            <div className="log_contaner">
                <div className="log_text">
                <span>Back to Login</span>
                </div>
            </div>

        </div>
      </div>
    </div>
  )
}

export default Forgetpassword
