import { Link } from 'react-router-dom'
import './footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-logo">✍️ BlogApp</span>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/write">Write</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} BlogApp. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
