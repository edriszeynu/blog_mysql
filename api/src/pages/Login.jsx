import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './auth.css'

const Login = () => {
   const [inputs,setInputs]=useState({
    username:"",
    email:"",
    password:""
  })

  const navigate=useNavigate()
const [error,setError]=useState(null)
  const handleChange=(e)=>{

    setInputs(prev=>({...prev,[e.target.name]:e.target.value}))

  }

  const handleSubmit=async(e)=>{
    e.preventDefault()
    try {
          const res=await axios.post("/api/auth/register",inputs)
          console.log(res)
          navigate('/')
      
    } catch (error) {
      setError(error.data)

    }

  }
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Sign in to your account</p>
        <form className="auth-form">
          <input className="auth-input" type="email" placeholder="email" onChange={handleChange} name="email"/>
          <input className="auth-input" type="password" placeholder="Password" onChange={handleChange} name="password" />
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
