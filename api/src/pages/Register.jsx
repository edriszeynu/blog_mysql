import React from 'react'
import { Link } from 'react-router-dom'
import './auth.css'

const Register = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join us today</p>
        <form className="auth-form">
          <input className="auth-input" type="text" placeholder="Username" />
          <input className="auth-input" type="email" placeholder="Email" />
          <input className="auth-input" type="password" placeholder="Password" />
          <button className="auth-btn">Register</button>
          <span className="auth-redirect">
            Already have an account? <Link to="/login">Login</Link>
          </span>
        </form>
      </div>
    </div>
  )
}

export default Register
