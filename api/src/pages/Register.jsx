import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './auth.css'
import axios from "axios"

const Register = () => {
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
          navigate('/login')
      
    } catch (error) {
      setError(error.data)

    }

  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join us today</p>
        <form className="auth-form">
          <input name="username" onChange={handleChange} className="auth-input" type="text" placeholder="Username" />
          <input name="email" onChange={handleChange} className="auth-input" type="email" placeholder="Email" />
          <input name="password" onChange={handleChange} className="auth-input" type="password" placeholder="Password" />
          <button onClick={handleSubmit} className="auth-btn">Register</button>
          {error && <p>{error}</p>}
          <span className="auth-redirect">
            Already have an account? <Link to="/login">Login</Link>
          </span>
        </form>
      </div>
    </div>
  )
}

export default Register
