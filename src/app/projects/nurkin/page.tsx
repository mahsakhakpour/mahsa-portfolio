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
      title: 'Sign In',
      alt: 'NurKin sign-in screen with email and password fields and two demo account options',
      description: 'Sign in with email and password, or use one of two demo accounts: a parent who manages the record, and a caregiver who only sees what the parent has shared. Google sign-in and account creation are designed flows; in the demo they explain that they are not available.',
    },
    {
      src: '/nurkin/dashboard.png',
      title: 'Health Dashboard',
      alt: 'NurKin health dashboard with the emergency card, summary counts, next appointment, open tasks and recent changes',
      description: 'One screen shows what needs attention: medications, care team, upcoming appointments and therapy goals, plus the next appointment, open tasks and recent changes. The emergency card sits at the top, one tap away.',
    },
    {
      src: '/nurkin/emergency.png',
      title: 'Emergency Info',
      alt: 'Emergency info screen listing diagnoses, allergies, medications, the emergency plan and contacts with Call buttons',
      description: 'Everything a caregiver or paramedic needs in one place: diagnoses, allergies, current medications, the care card number, the doctor\'s emergency plan, and contacts in the order to call, each with a Call button.',
    },
    {
      src: '/nurkin/emergency-full-screen.png',
      title: 'Full Screen for Paramedics',
      alt: 'High-contrast full-screen emergency view with large text and a reminder to call 911 first',
      description: 'A high-contrast, large-text view of the essentials, made to be read at a glance in a stressful moment. It reminds the reader to call 911 first.',
    },
    {
      src: '/nurkin/records.png',
      title: 'Records',
      alt: 'Records screen listing the child\'s profile, medications, therapy goals, school and daycare, routines and emergency plan',
      description: 'All of the child\'s information in one list: profile, medications, therapy goals, school and daycare, routines and the emergency plan.',
    },
    {
      src: '/nurkin/medications.png',
      title: 'Medications with Undo',
      alt: 'Medications screen with current and past medications and a confirmation message with an Undo button',
      description: 'Edit a dose or stop a medication, while past medications stay on record. Every change shows a confirmation with an Undo button, so mistakes are easy to reverse.',
    },
    {
      src: '/nurkin/therapy-goals.png',
      title: 'Therapy Goals',
      alt: 'Therapy goals with progress bars showing current progress and the therapist\'s target',
      description: 'Each goal shows current progress and the therapist\'s target on the same bar, so families can see at a glance how close each goal is.',
    },
    {
      src: '/nurkin/calendar.png',
      title: 'Calendar',
      alt: 'Month calendar highlighting today and appointment days, with upcoming and past appointments below',
      description: 'A month view highlights today and appointment days, with upcoming and past appointments below. New appointments can include a location and a reminder.',
    },
    {
      src: '/nurkin/care-team.png',
      title: 'Care Team',
      alt: 'Care team screen with emergency contacts, doctors, therapists and caregivers, each with a Call button',
      description: 'Emergency contacts in order, doctors and therapists, and daily caregivers, each with a Call button.',
    },
    {
      src: '/nurkin/who-can-see-what.png',
      title: 'Who Can See What',
      alt: 'Sharing settings showing which parts of the record each person can see',
      description: 'Parents decide which parts of the record each person can see, such as emergency info, routines or schedule, and can change it at any time.',
    },
    {
      src: '/nurkin/invite.png',
      title: 'Invite Someone',
      alt: 'Invite form for a caregiver, educator or doctor with choices for what they can see',
      description: 'Invite a caregiver, educator or doctor and choose exactly what they can see before they join. In the demo, no email is sent.',
    },
    {
      src: '/nurkin/caregiver-home.png',
      title: 'Caregiver View',
      alt: 'Caregiver home screen with today\'s schedule, the emergency card and shared sections',
      description: 'A caregiver signs in to a simpler home: today\'s schedule, the emergency card, and only the parts the parent shared. Sections that are not shared are clearly marked.',
    },
    {
      src: '/nurkin/routines.png',
      title: 'Routines and What Helps',
      alt: 'Routines screen with the daily routine, what helps and what to avoid',
      description: 'The daily routine, what helps and what to avoid, so a new caregiver or educator can support the child the way the family does.',
    },
  ]

  const techStack = ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'NextAuth.js', 'Prisma', 'SQLite', 'Lucide React']

  return (
    <div className={`project-page nurkin-page ${isDark ? 'dark' : ''}`}>
      {/* Header: the same structure as the Vizbana header */}
      <section className="project-hero">
        <div className="project-container">
          <h1>NurKin</h1>
          <p>
            An interactive prototype of a family health record app for children with special needs, designed with input from a community organization that supports their families. It brings medications, appointments, therapy goals, and care team members together in one dashboard.
            <br /><br />
            Try the live demo or read the source code on GitHub. The demo uses sample data, and changes reset when you refresh the page.
          </p>
          {/* Header buttons: the same three as on the Vizbana header, in the same order */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a
              href="https://nurkin.mahsa.website"
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn project-btn-primary nurkin-btn-demo"
            >
              Live Demo
            </a>
            <a
              href="https://github.com/mahsakhakpour/nurkin"
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn project-btn-dark nurkin-btn-github"
            >
              Source Code
            </a>
            <a
              href="/nurkin/NurKin-UX-Case-Study.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn project-btn-primary nurkin-btn-case"
              aria-label="Case Study (PDF, opens in a new tab)"
            >
              Case Study
            </a>
          </div>
        </div>
      </section>

      <div className="project-container">
        <section>
          <h2 className="project-section-title">Two Views, <span>One Record</span></h2>
          <p className="nurkin-intro">
            Parents manage the full record. Caregivers see only what parents choose to share. Try both views in the live demo.
          </p>
          <div className="project-features nurkin-two-col">
            <div className="project-feature-card nurkin-view-card">
              <h4>Parent</h4>
              <p>parent@example.com<br />NurKinDemo2026</p>
              <p>Full record, sharing and invites</p>
            </div>
            <div className="project-feature-card nurkin-view-card">
              <h4>Caregiver</h4>
              <p>caregiver@example.com<br />NurKinDemo2026</p>
              <p>Routines, schedule and emergency info</p>
            </div>
          </div>
          <div className="project-links nurkin-demo-actions">
            <div className="project-buttons">
              <a
                href="https://nurkin.mahsa.website"
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn project-btn-primary nurkin-btn-demo"
              >
                Try the Live Demo
              </a>
            </div>
          </div>
        </section>

        <section>
          <h2 className="project-section-title">Project <span>Walkthrough</span></h2>
          <div className="nurkin-walk-grid">
            {screenshots.map((screenshot, index) => (
              <article key={index} className="nurkin-walk-card">
                {/* Focusable so keyboard users can scroll through the screenshot too */}
                <div
                  className="nurkin-walk-frame"
                  tabIndex={0}
                  role="group"
                  aria-label={`${screenshot.title} screenshot`}
                >
                  <img src={screenshot.src} alt={screenshot.alt} />
                </div>
                <h3>{screenshot.title}</h3>
                <p>{screenshot.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="project-section-title">How It <span>Works</span></h2>
          <div className="project-features nurkin-two-col">
            <div className="project-feature-card">
              <h3>1</h3>
              <h4>Sign In</h4>
              <p>Sign in with a demo account, as a parent or as a caregiver.</p>
            </div>
            <div className="project-feature-card">
              <h3>2</h3>
              <h4>Manage the Record</h4>
              <p>Add medications, appointments, goals and care team members from the dashboard.</p>
            </div>
            <div className="project-feature-card">
              <h3>3</h3>
              <h4>Share Only What's Needed</h4>
              <p>Choose what each person can see, and invite them.</p>
            </div>
            <div className="project-feature-card">
              <h3>4</h3>
              <h4>Caregivers Get Their Own View</h4>
              <p>Caregivers see a focused view with routines, schedule and the emergency card.</p>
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
            <p>Check out the complete source code on GitHub or try the live demo.</p>
            <div className="project-buttons">
              <a
                href="https://nurkin.mahsa.website"
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn project-btn-primary nurkin-btn-demo"
              >
                Live Demo
              </a>
              <a
                href="https://github.com/mahsakhakpour/nurkin"
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn project-btn-dark nurkin-btn-github"
              >
                Source Code
              </a>
              <a
                href="/nurkin/NurKin-UX-Case-Study.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn project-btn-primary nurkin-btn-case"
                aria-label="Case Study (PDF, opens in a new tab)"
              >
                Case Study
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}