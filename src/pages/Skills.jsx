
import React from 'react'
import './Skills.css'

export default function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-content">

        <div className="skills-intro">
          <h2>My Skills</h2>

          <p>
            I work with modern web technologies to create
            responsive, interactive, and user-friendly websites.
            I continuously improve my technical knowledge through
            practical projects and hands-on learning.
          </p>
        </div>

        <div className="skills-stack">

          <h3>Technologies I Work With</h3>

          <div className="skills-list">
            <span>HTML5</span>
            <span>CSS3</span>
            <span>JavaScript</span>
            <span>Bootstrap</span>
            <span>React.js</span>
            <span>Java</span>
          </div>

        </div>

        <div className="improving-section">

          <div className="improving-heading">
            <span className="status-dot"></span>
            <h3>Currently Improving</h3>
          </div>

          <p>
            JavaScript fundamentals, React.js, responsive web
            design, problem-solving and debugging.
          </p>

        </div>

      </div>

    </section>
  )
}
