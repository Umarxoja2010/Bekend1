import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
<header>
    <div className="container">
<ul>
    <li> <NavLink to="/">Home</NavLink></li>
    <li><NavLink to="/login">Login</NavLink></li>
    <li> <NavLink to="/register">Register</NavLink></li>
</ul>
    </div>
</header>
  )
}

export default Header
