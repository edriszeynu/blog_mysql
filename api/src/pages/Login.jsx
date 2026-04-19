import React from 'react'
import { Link } from 'react-router-dom'
import './auth.css'

const Login = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Sign in to your account</p>
        <form className="auth-form">
          <input className="auth-input" type="text" placeholder="Username" />
          <input className="auth-input" type="password" placeholder="Password" />
          <button className="auth-btn">Login</button>
          <span className="auth-redirect">
            Don't have an account? <Link to="/register">Register</Link>
          </span>
        </form>
      </div>
    </div>
  )
}

export default Login
