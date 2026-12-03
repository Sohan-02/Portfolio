
import React from 'react'
import './Resume.css'

export default function Resume() {
  return (
    <section className="resume" id="resume">

      <div className="resume-content">

        <h2>My Resume</h2>

        <p>
          I am a BSc IT graduate interested in web development
          and building practical digital solutions. My academic
          background and full-stack development training have
          helped me build a foundation in programming and
          web technologies.
        </p>

        <p>
          I am eager to apply my knowledge, gain industry
          experience, and continue growing as a developer.
        </p>

        <div className="resume-details">

          <div className="resume-item">
            <h3>Education</h3>
            <p>
              Bachelor of Science in Information Technology (BSc IT)
            </p>
          </div>

          <div className="resume-item">
            <h3>Career Interest</h3>
            <p>Full Stack Developer / Web Developer</p>
          </div>

        </div>

        <a
          href="/resume.pdf"
          download="Sohan_Sanagale_Resume.pdf"
          className="resume-btn"
        >
          Download Resume <span>↓</span>
        </a>

      </div>

    </section>
  )
}
