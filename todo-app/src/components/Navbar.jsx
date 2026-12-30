import React from 'react'
import './Navbar.css'
const Navbar = () => {
  return (
    <div>
        <nav className='navbar'>
            <div className='logo'>
                <span className='logo-icon'>✦</span>
                <h2>Taskify</h2>
            </div>
            <div className='nav-right'>
                <span className='welcome-text'>
                    Stay productive ✨
                </span>

            </div>
                

        </nav>
    </div>
  )
}

export default Navbar