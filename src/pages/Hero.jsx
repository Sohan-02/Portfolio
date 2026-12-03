import React from 'react'
import './Hero.css'

export default function Hero() {
  return (
    <>
    <section className="hero">
        <div className="hero-text">
            <p className="hello">Hello , I'm</p>
            <h2 className="my-name">Sohan Sanagale</h2>
            <br />
            <p className='intro-para'>BSc IT graduate passionate about web development and creating modern, user-friendly digital experiences.</p>
        
<div className="hero-buttons">
    <a href="#projects" className="btn-primary">
  View Projects
</a>
    {/* <button className="btn-outline">Download Resume</button> */}
</div>

        </div>
    </section>
    </>
  )
}
