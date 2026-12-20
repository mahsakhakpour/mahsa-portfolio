'use client'

import React, { useEffect, useState } from 'react'
import './style.css'

export default function NurKinProject() {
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
      src: '/nurkin/login.png',
      title: 'Sign-In',
      description: 'Sign-in uses email and password through NextAuth.js, with passwords stored as bcrypt hashes. The login form includes validation and clear error feedback for invalid credentials. Visitors can sign in with a demo account to try every feature.',
      tag: 'Security',
    },
    {
      src: '/nurkin/dashboard.png',
      title: 'Health Dashboard',
      description: 'The central dashboard provides a quick overview of active medications, care team size, upcoming appointments, and active therapy goals. All key information is visible at a glance, and the totals update on screen as you add items. The dashboard is filled with sample data.',
      tag: 'Dashboard',
    },
    {
      src: '/nurkin/add-medication.png',
      title: 'Medication Tracking',
      description: 'Easily add and manage medications with dosage, frequency, and purpose. The modal form captures all necessary details and updates the medication list instantly without a page reload.',
      tag: 'Medications',
    },
    {
      src: '/nurkin/appointment.png',
      title: 'Appointment Scheduler',
      description: 'Schedule upcoming appointments with healthcare providers. The form captures appointment type, provider name, date, and time, and is designed to help families stay organized and never miss a visit.',
      tag: 'Scheduling',
    },
    {
      src: '/nurkin/update-goals.png',
      title: 'Therapy Goal Progress',
      description: 'Track progress on therapy goals with interactive sliders. Each goal has a target percentage, and caregivers can update the current level. Progress bars update instantly to show how close each goal is to its target.',
      tag: 'Progress Tracking',
    },
    {
      src: '/nurkin/care-team.png',
      title: 'Care Team Directory',
      description: 'Keep a directory of the healthcare providers involved in a child\'s care. Add doctors, therapists, and specialists with their names and roles.',
      tag: 'Care Team',
    },
    {
      src: '/nurkin/edit-profile.png',
      title: 'Child Profile Management',
      description: 'View and edit the child\'s profile, including name, birth date, blood type, allergies, and diagnoses. All fields are editable through a comprehensive modal form that updates instantly.',
      tag: 'Profile',
    },
  ]

  const techStack = ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'NextAuth.js', 'Prisma', 'SQLite', 'Lucide React']

  return (
    <div className={`project-page nurkin-page ${isDark ? 'dark' : ''}`}>
      {/* Hero: same structure and spacing as the MCCP hero, in NurKin purple */}
      <div className="project-container">
        <section className="nurkin-hero">
          <div className="nurkin-hero-content">
            <h1>NurKin</h1>
            <p className="nurkin-hero-description">
              An interactive prototype of a family health record app for children with special needs, designed with input from a community organization that supports their families. It brings medications, appointments, therapy goals, and care team members together in one dashboard. Built with Next.js, TypeScript, and Tailwind CSS.
              <br /><br />
              Try the{' '}
              <a
                href="https://nurkin.mahsa.website"
                target="_blank"
                rel="noopener noreferrer"
                className="nurkin-hero-link"
              >
                live demo
              </a>
              {' '}or read the{' '}
              <a
                href="https://github.com/mahsakhakpour/nurkin"
                target="_blank"
                rel="noopener noreferrer"
                className="nurkin-hero-link"
              >
                source code on GitHub
              </a>
              . The demo uses sample data, and changes reset when you refresh the page.
            </p>
            <div className="nurkin-hero-actions">
              <a
                href="/nurkin/NurKin-UX-Case-Study.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="nurkin-hero-cta"
                aria-label="Read the UX case study (PDF, opens in a new tab)"
              >
                Read the UX case study
              </a>
            </div>
            <div className="nurkin-hero-tags">
              {techStack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="project-container">
        <section>
          <h2 className="project-section-title">Project <span>Walkthrough</span></h2>
          {screenshots.map((screenshot, index) => (
            <div key={index} className={`project-screenshot-item ${index % 2 === 1 ? 'reverse' : ''}`}>
              <div className="project-screenshot-image">
                <img src={screenshot.src} alt={screenshot.title} />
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
          <h2 className="project-section-title">How It <span>Works</span></h2>
          <div className="project-features">
            <div className="project-feature-card">
              <h3>1</h3>
              <h4>Sign In</h4>
              <p>Sign in with email and password. Visitors can use the demo account to try every feature.</p>
            </div>
            <div className="project-feature-card">
              <h3>2</h3>
              <h4>Manage Health Records</h4>
              <p>Add medications, schedule appointments, track therapy goals, and update the child's profile from a single dashboard interface.</p>
            </div>
            <div className="project-feature-card">
              <h3>3</h3>
              <h4>Monitor Progress</h4>
              <p>Progress bars and stats update on screen as soon as a form is submitted, so changes are easy to see at a glance.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="project-section-title">Built <span>With</span></h2>
          <div className="project-tech-stack">
            {techStack.map((tech, index) => (
              <span key={index} className="project-tech-item">{tech}</span>
            ))}
          </div>
        </section>

<section>
  <div className="project-links">
    <h2>Ready to Explore?</h2>
    <p>Check out the complete source code on GitHub, try the live demo, or read the full case study.</p>
    <div className="project-buttons">
      <a 
        href="https://nurkin.mahsa.website" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="project-btn project-btn-primary"
      >
        Live Demo
      </a>
      <a 
        href="https://github.com/mahsakhakpour/nurkin" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="project-btn project-btn-dark"
      >
        Source Code
      </a>
      <a 
        href="/nurkin/NurKin-UX-Case-Study.pdf" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="project-btn"
        aria-label="Full Case Study (PDF, opens in a new tab)"
      >
        Full Case Study
      </a>
    </div>
  </div>
</section>
      </div>
    </div>
  )
}