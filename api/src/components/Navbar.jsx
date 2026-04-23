import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='navabar'>
      <div className='container'>
        <div>
          <img src="/log.png" alt="logo" />

        </div>
        <div>
          <Link to='/?cat=art'>ART</Link>
          <Link to='/?cat=art'>SCIENCE</Link>
           <Link to='/?cat=art'>TECHNOLOGY</Link>          
          <Link to='/?cat=art'>cINEMA</Link>
          <Link to='/?cat=art'>DESIGN</Link>
          <Link to='/?cat=art'>FOOD</Link>
          <span>Jhon</span>
          <span>Logout</span>
          <span>
            <Link to="/writes">Write</Link>
          </span>
        </div>
      </div>
    </div>
  )
}

export default Navbar