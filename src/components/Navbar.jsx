import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <>
    <header className="nav">
    <a href="#top" className='brand'>SS</a>
    <nav className='navbar'>
      <Link className='nav-link' to="/about">About</Link>
      <Link className='nav-link' to="/projects">Projects</Link>
      <Link className='nav-link' to="/skills">Skills</Link>
      <Link className='nav-link' to="/resume">Resume</Link>
      <Link className='nav-link' to="/contact">Contact</Link>
      <Link className='nav-link' to="/">Home</Link>
    </nav>
    </header>
    </>
  )
}