'use client'

import React, { useEffect, useState } from 'react'
import './style.css'

export default function VizbanaProject() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const checkDarkMode = () => {
      const isDarkMode = document.body.classList.contains('dark')
      setIsDark(isDarkMode)
    }

    checkDarkMode()

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          checkDarkMode()
        }
      })
    })

    observer.observe(document.body, { attributes: true })

    return () => observer.disconnect()
  }, [])

  const screenshots = [
    {
      src: '/vizbana/1-home-form.png',
      alt: 'Vizbana home page in dark mode with the empty feedback form on the left and a pie chart of 2 Residential, 3 Commercial and 4 Industrial responses on the right',
      title: 'Home Page - Feedback Form',
      description: 'The main entry point where clients can submit their project feedback. This page features a clean, user-friendly form with real-time validation. Clients enter their company name, project location, and select their project type (Residential, Commercial, or Industrial). The form is built with React Hook Form for efficient validation and error handling. Once submitted, the data is instantly saved and reflected in the charts without any page refresh.',
      tag: 'Getting Started',
    },
    {
      src: '/vizbana/2-dashboard.png',
      alt: 'Vizbana analytics dashboard with stat cards for Residential, Commercial and Industrial projects, a project distribution pie chart with percentage bars, and Quick Stats',
      title: 'Analytics Dashboard',
      description: 'A comprehensive overview of all feedback data. This dashboard provides key metrics including total responses, votes per project type, and participation rates. The data is visualized through interactive cards, progress bars, and a dynamic pie chart. Users can quickly identify trends, such as which project type is most popular among clients.',
      tag: 'Data Analysis',
    },
    {
      src: '/vizbana/3-map.png',
      alt: 'Vizbana project map of Metro Vancouver with nine color-coded markers for Residential, Commercial and Industrial projects and a legend',
      title: 'Project Distribution Map',
      description: 'An interactive map powered by Leaflet and OpenStreetMap shows the geographic distribution of projects. Each marker is color-coded by project type (Residential, Commercial, Industrial). Click on any marker to see client name, project type, and address. The map automatically zooms to fit all locations.',
      tag: 'Geospatial',
    },
    {
      src: '/vizbana/csv.png',
      alt: 'Vizbana CSV export opened in Excel, with Client name, Project type, Project location and Submitted at columns for nine responses',
      title: 'CSV Export Feature',
      description: 'The dashboard includes an "Export to CSV" button that allows users to download all survey responses as a CSV file. This file can be opened in Excel, Google Sheets, or any data analysis tool. The export includes client names, project types, addresses, and timestamps.',
      tag: 'Data Export',
    },
    {
      src: '/vizbana/5-surveys.png',
      alt: 'Vizbana Client Feedback page listing nine responses, each with the client name, submission date and a project type badge',
      title: 'Client Feedback List',
      description: 'The Surveys page lists every submitted response, newest first. Each entry shows the client name, the submission date, and a color-coded badge for its project type. The total number of responses is shown at the top, and the full list can be exported to CSV from the same page.',
      tag: 'Responses',
    },
  ]

  const sketches = [
    { src: '/vizbana/vizbana-sketch-home.png', alt: 'Hand-drawn sketch of the Vizbana home page: a feedback form with client name, project location and project type on the left, a feedback results pie chart with legend on the right, and a CSV button below' },
    { src: '/vizbana/vizbana-sketch-surveys.png', alt: 'Hand-drawn sketch of the Vizbana Client Feedback page: a list of responses with color-coded dots and an Export to CSV button' },
    { src: '/vizbana/vizbana-sketch-dash.png', alt: 'Hand-drawn sketch of the Vizbana analytics dashboard: three stat cards for Residential, Commercial and Industrial, a pie chart with percentage bars, and a Quick Stats panel with four items' },
    { src: '/vizbana/vizbana-sketch-map.png', alt: 'Hand-drawn sketch of the Vizbana Project Map page: a map with a marker and its address and type popup, and a project types legend' },
  ]

  return (
    <div className={`project-page ${isDark ? 'dark' : ''}`}>
      <section className="project-hero">
        <div className="project-container">
          <h1>Vizbana</h1>
          <p>A feedback platform and dashboard designed to make client preferences and project locations easy to explore across construction project types. Built with Next.js, TypeScript, and Tailwind CSS, it features real-time data visualization, an interactive map, and CSV export.</p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a 
              href="https://vizbana.mahsa.website" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-btn project-btn-primary"
            >
              Live Demo
            </a>
            <a 
              href="https://github.com/mahsakhakpour/vizbana" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-btn project-btn-dark"
            >
              Source Code
            </a>

<a 
  href="/vizbana/Vizbana_Case_Study.pdf"
  target="_blank" 
  rel="noopener noreferrer" 
  className="project-btn project-btn-primary"
>
  Case Study
</a>
          </div>
        </div>
      </section>

      <div className="project-container">
        <section>
          <h2 className="project-section-title">Project <span>Walkthrough</span></h2>
          {screenshots.map((screenshot, index) => (
            <div key={index} className={`project-screenshot-item ${index % 2 === 1 ? 'reverse' : ''}`}>
              <div className="project-screenshot-image">
                <img src={screenshot.src} alt={screenshot.alt} />
              </div>
              <div className="project-screenshot-content">
                <h3>{screenshot.title}</h3>
                <p>{screenshot.description}</p>
                <span className="project-tag">{screenshot.tag}</span>
              </div>
            </div>
          ))}
        </section>

        <section>
          <h2 className="project-section-title"><span>Sketches</span></h2>
          <div className="project-sketches">
            {sketches.map((sketch, index) => (
              <img key={index} src={sketch.src} alt={sketch.alt} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="project-section-title">How It <span>Works</span></h2>
          <div className="project-features">
            <div className="project-feature-card">
              <h3>1</h3>
              <h4>Submit Feedback</h4>
              <p>Clients fill out a simple form to share their project type preference and location with real-time validation.</p>
            </div>
            <div className="project-feature-card">
              <h3>2</h3>
              <h4>Geocode Location</h4>
              <p>The address is automatically converted to coordinates using OpenStreetMap's Nominatim service (free, no API key required).</p>
            </div>
            <div className="project-feature-card">
              <h3>3</h3>
              <h4>View Analytics</h4>
              <p>Interactive charts, statistics, and a color-coded map update instantly to show client preferences and geographic distribution.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="project-section-title">Built <span>With</span></h2>
          <div className="project-tech-stack">
            {['Next.js 14', 'TypeScript', 'Tailwind CSS', 'React Query', 'Recharts', 'Leaflet', 'OpenStreetMap', 'React Hook Form', 'LocalStorage API'].map((tech, index) => (
              <span key={index} className="project-tech-item">{tech}</span>
            ))}
          </div>
        </section>

        <section>
          <div className="project-links">
            <h2>Ready to Explore?</h2>
            <p>Check out the complete source code on GitHub or try the live demo.</p>
            <div className="project-buttons">
              <a 
                href="https://vizbana.mahsa.website" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-btn project-btn-primary"
              >
                Live Demo
              </a>
              <a href="https://github.com/mahsakhakpour/vizbana" target="_blank" rel="noopener noreferrer" className="project-btn project-btn-dark">
                Source Code
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}