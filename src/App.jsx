import React from 'react'
import { Routes, Route } from 'react-router-dom'
import './app.css'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Resume from './pages/Resume'
import Navbar from './components/Navbar'
import Hero from './pages/Hero'

export default function App() {
  return (
    <>
    <Navbar />

      <Hero />
       <Routes>
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    </>
  )
}
