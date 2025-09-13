import React from 'react'
import { Link } from 'react-router-dom'
import './navbar.css'
const Navbar = () => {
  return (
    <>
    <nav className='navbar'>
      <div className="logo">
        <Link to={'/'}><img src="logo2.png" alt="logo" /></Link>
      </div>
        <ul className="nav-links">
          {/* <li><Link to='/' className=''>Home</Link></li> */}
          {/* <li><Link to='/login' className=''>Login</Link></li>
          <li><Link to='/signup' className=''>Signup</Link></li> */}
          <li><button> <Link to='/login'>Login</Link></button></li>
          <li><button> <Link to='/signup'>Signup</Link></button></li>
        </ul>
    </nav>
    </>
  )
}

export default Navbar