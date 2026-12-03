
import React from 'react'
import './Projects.css'

export default function Projects() {

  const projects = [
    {
      title: "BiteBox",
      description: "A food delivery web application designed to make online food ordering simple and convenient.",
      image: "/images/bitebox.png",
      features: [
        "Responsive design for different screen sizes",
        "Interactive navigation and user interface",
        "Dynamic food menu presentation",
        "Clean and user-friendly layout"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      link: "https://github.com/Sohan-02/BiteBox"
    },

    {
      title: "Moment",
      description: "A modern web experience focused on clean design, smooth interactions and a seamless user experience.",
      image: "/images/moment.png",
      features: [
        "Responsive and modern website layout",
        "Smooth scrolling using Lenis",
        "Interactive shopping cart interface",
        "Clean and minimal user interface"
      ],
      technologies: ["React", "CSS", "JavaScript", "Lenis"],
      link: "https://github.com/Sohan-02/Moment"
    }
  ]

  return (
    <section className="projects" id="projects">

      {/* Projects Introduction */}

      <div className="projects-content">
        <h2>My Projects</h2>

        <p>
          A collection of projects where I turn ideas into
          functional digital experiences. Each project reflects
          my learning, creativity, and growing understanding
          of web development.
        </p>

        <p>
          I enjoy building responsive websites, experimenting
          with modern technologies, and improving my development
          skills through hands-on practice.
        </p>
      </div>

      {/* Project Cards */}

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <div className="project-image-container">
              <img
                src={project.image}
                alt={project.title}
                className="project-img"
              />
            </div>

            <div className="project-details">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <ul className="project-features">
                {project.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>

              <div className="project-tech">
                {project.technologies.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Project <span>↗</span>
              </a>

            </div>
          </div>
        ))}

      </div>

    </section>
  )
}
