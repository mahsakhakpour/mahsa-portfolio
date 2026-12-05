'use client'

import React, { useEffect, useState } from 'react'
import './style.css'

export default function HealthWellnessProject() {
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
      src: '/healthWellness/login.png',
      title: 'Sign-In',
      description: 'Sign-in uses email and password through NextAuth.js, with passwords stored as bcrypt hashes. The login form includes validation and clear error feedback for invalid credentials. Visitors can sign in with a demo account to try every feature.',
      tag: 'Security',
    },
    {
      src: '/healthWellness/dashboard.png',
      title: 'Health Dashboard',
      description: 'The central dashboard provides a quick overview of active medications, care team size, upcoming appointments, and active therapy goals. All key information is visible at a glance, and the totals update on screen as you add items. The dashboard is filled with sample data.',
      tag: 'Dashboard',
    },
    {
      src: '/healthWellness/add-medication.png',
      title: 'Medication Tracking',
      description: 'Easily add and manage medications with dosage, frequency, and purpose. The modal form captures all necessary details and updates the medication list instantly without a page reload.',
      tag: 'Medications',
    },
    {
      src: '/healthWellness/appointment.png',
      title: 'Appointment Scheduler',
      description: 'Schedule upcoming appointments with healthcare providers. The form captures appointment type, provider name, date, and time, and is designed to help families stay organized and never miss a visit.',
      tag: 'Scheduling',
    },
    {
      src: '/healthWellness/update-goals.png',
      title: 'Therapy Goal Progress',
      description: 'Track progress on therapy goals with interactive sliders. Each goal has a target percentage, and caregivers can update the current level. Progress bars update instantly to show how close each goal is to its target.',
      tag: 'Progress Tracking',
    },
    {
      src: '/healthWellness/care-team.png',
      title: 'Care Team Directory',
      description: 'Keep a directory of the healthcare providers involved in a child\'s care. Add doctors, therapists, and specialists with their names and roles.',
      tag: 'Care Team',
    },
    {
      src: '/healthWellness/edit-profile.png',
      title: 'Child Profile Management',
      description: 'View and edit the child\'s profile, including name, birth date, blood type, allergies, and diagnoses. All fields are editable through a comprehensive modal form that updates instantly.',
      tag: 'Profile',
    },
  ]

  return (
    <div className={`project-page ${isDark ? 'dark' : ''}`}>
      <section className="project-hero">
        <div className="project-container">
          <h1>NurKin</h1>
          <p>An interactive prototype of a family health record app for children with special needs, designed for UGTS. It brings medications, appointments, therapy goals, and care team members together in one dashboard. Built with Next.js, TypeScript, and Tailwind CSS.</p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a 
              href="https://health-wellness-psi.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-btn project-btn-primary"
              style={{ backgroundColor: '#0d9488', color: 'white' }}
            >
              Live Demo
            </a>
            <a 
              href="https://github.com/mahsakhakpour/health-wellness" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-btn project-btn-dark"
            >
              Source Code
            </a>
          </div>
          <p style={{ fontSize: '0.9rem', marginTop: '12px' }}>The demo uses sample data, and changes reset when you refresh the page.</p>
        </div>
      </section>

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
            {['Next.js 16', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'NextAuth.js', 'Prisma', 'SQLite', 'Lucide React'].map((tech, index) => (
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
        href="https://health-wellness-psi.vercel.app" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="project-btn project-btn-primary"
        style={{ backgroundColor: '#0d9488', color: 'white' }}
      >
        Live Demo
      </a>
      <a 
        href="https://github.com/mahsakhakpour/health-wellness" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="project-btn project-btn-dark"
      >
        Source Code
      </a>
    </div>
  </div>
</section>
      </div>
    </div>
  )
}