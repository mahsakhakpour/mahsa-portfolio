import "./style.css";

// Key Features: shown like the Vizbana "Project Walkthrough" (image and text
// side by side, alternating sides)
const features = [
  {
    src: "/kanbas-images/dashboard.png",
    alt: "Dashboard",
    title: "Personalized Dashboard",
    description:
      "Customized course overview with quick navigation, recent activity feed, and course cards for easy access to enrolled courses.",
  },
  {
    src: "/kanbas-images/module.png",
    alt: "Modules",
    title: "Modules & Content",
    description:
      "Organize course materials into structured modules with lessons, assignments, and resources. Features drag-and-drop reordering, publish/unpublish controls, and sequential navigation.",
  },
  {
    src: "/kanbas-images/assignments.png",
    alt: "Assignments",
    title: "Assignments System",
    description:
      "Create and manage assignments with due dates, points, submission tracking, grading functionality, and late submission handling.",
  },
  {
    src: "/kanbas-images/grades.png",
    alt: "Grades",
    title: "Grade Management",
    description:
      "The grading system automatically calculates scores and displays real-time progress. Instructors can create assessments while students track their performance through an integrated grade book.",
  },
];

const techStack = [
  { title: "Front-End", items: ["React.js", "Redux", "Bootstrap", "HTML/CSS"] },
  { title: "Back-End", items: ["Node.js", "Express.js", "RESTful API"] },
  { title: "Database", items: ["MongoDB", "NoSQL"] },
];

// Kanbas has no live demo or case study: its links are the two source code
// repos, used where Vizbana has "Source Code"
const repos = [
  { label: "Front-End", href: "https://github.com/mahsakhakpour/kanbas-react-web-app-webdevelopment" },
  { label: "Back-End", href: "https://github.com/mahsakhakpour/kanbas-node-server-app" },
];

export default function KanbasPage() {
  return (
    <div className="project-page kanbas-page">
      {/* Header: the same structure as the Vizbana header */}
      <section className="project-hero">
        <div className="project-container">
          <h1>
            Kanbas
            <span>Comprehensive LMS Web Application</span>
          </h1>
          <p>
            Kanbas is a learning management web app designed around the people who use it every day. A personalized dashboard brings course cards and recent activity together, course modules keep lessons and assignments organized with drag-and-drop ordering, and an integrated grade book shows progress in real time. Students, faculty, and administrators each get the tools their role needs. Behind the interface, a Node.js and Express REST API with a MongoDB database handles course content, submissions, and automated grading.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
            {repos.map((repo) => (
              <a
                key={repo.href}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`project-btn project-btn-dark ${repo.label === "Front-End" ? "btn-try" : "btn-case"}`}
              >
                {repo.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="project-container">
        <section>
          <h2 className="project-section-title">Tech <span>Stack</span></h2>
          <div className="project-features">
            {techStack.map((group) => (
              <div key={group.title} className="project-feature-card kanbas-tech-card">
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="project-section-title">Key Features &amp; <span>Functionality</span></h2>
          {/* Grid of cards like the InteriYOUR Case Study Highlights: image on top, then the text */}
          <div className="kb-feat-grid">
            {features.map((feature) => (
              <article key={feature.src} className="kb-feat-card">
                <img src={feature.src} alt={feature.alt} />
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="project-section-title">User <span>Roles</span></h2>
          <ul className="kanbas-roles">
            <li>Students who can enroll in courses and submit work</li>
            <li>Faculty who can create courses and grade assignments</li>
            <li>Administrators who manage the entire system and user accounts</li>
          </ul>
        </section>

        <section>
          <div className="project-links">
            <h2>Ready to Explore?</h2>
            <p>Check out the complete source code on GitHub.</p>
            <div className="project-buttons">
              {repos.map((repo) => (
                <a
                  key={repo.href}
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`project-btn project-btn-dark ${repo.label === "Front-End" ? "btn-try" : "btn-case"}`}
                >
                  {repo.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
