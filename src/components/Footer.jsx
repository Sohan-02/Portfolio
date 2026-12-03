
import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
  <>
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-brand">
          <a href="#home" className="footer-logo">SOHAN</a>

          <p>
            Building modern websites and meaningful
            digital experiences.
          </p>
        </div>

        <div className="footer-links">
          <a href="https://github.com/Sohan-02" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="https://www.linkedin.com/in/sohan-sanagale02" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>

          <a href="mailto:sohansangale087@gmail.com">
            Email ↗
          </a>

          <a href="#home">
            Back to top ↑
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Sohan Sanagale. All rights reserved.</p>
        <span>Designed & developed by Sohan.</span>
      </div>

    </footer>
    </>
  )
}
