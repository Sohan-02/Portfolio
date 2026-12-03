
import React from 'react'
import './Contact.css'

export default function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-content">

        {/* Left Side */}

        <div className="contact-info">

          <h2>Let's Connect</h2>

          <p>
            Have a project idea, collaboration opportunity,
            or a potential role in mind? I'd be happy to connect
            and discuss how we can work together.
          </p>

          <div className="contact-details">

            <div>
              <span>Email</span>
              <a href="mailto:sohansangale087@gmail.com">
                sohansangale087@gmail.com  |  +91 7977430072
              </a>
            </div>

            <div>
              <span>Location</span>
              <p>Mumbai, Maharashtra</p>
            </div>

          </div>

          <div className="social-links">
            <a href="https://www.linkedin.com/in/sohan-sanagale02" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>

            <a href="https://github.com/Sohan-02" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>

        </div>

        {/* Right Side - Contact Form */}

        <form
          className="contact-form"
          action="https://formsubmit.co/sohansangale087@gmail.com"
          method="POST"
        >

          <input
            type="hidden"
            name="_subject"
            value="New Portfolio Contact Message"
          />

          <input
            type="hidden"
            name="_captcha"
            value="false"
          />

          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Write your message..."
              rows="5"
              required
            ></textarea>
          </div>

          <button type="submit" className="contact-btn">
            Send Message <span>↗</span>
          </button>

        </form>

      </div>

    </section>
  )
}
