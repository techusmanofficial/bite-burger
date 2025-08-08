import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/frontend_assets/assets'

const LoginPopup = (props) => {

    const [currState, setCurrState] = useState('Sign up')
    const { setShowLogin } = props

    return (
        <div className='login-popup'>
            <div className='login-container'>
                <div className='login-title'>
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} />
                </div>
                <div className='login-inputs'>
                    {currState === 'Login' ? <></> : <input type='text' placeholder='Your name' required />}
                    <input type='email' placeholder='Your email' required />
                    <input type='password' placeholder='Password' required />
                </div>
                <button>{currState === 'Sign up' ? "Create a account" : "Login"}</button>
                <div className='login-condition'>
                    <input type='checkbox' required />
                    <p>By continuing, i agree to the terms of use & policy</p>
                </div>
                {currState === 'Login' ? <p>Create a new account? <span onClick={()=>setCurrState('Sign up')}>Click here</span> </p> : <p>Already have an account? <span onClick={()=>setCurrState('Login')}>Click here</span> </p>}
            </div>
        </div>
    )
}

export default LoginPopup