import "./style.css";

export default function KanbasPage() {
  return (
    <div className="kanba-container">

      {/* Hero Section */}
      <section className="hero-section">
        <img
          src="/kanbas-images/kanbas.png"
          alt="Kanbas"
          className="hero-img"
        />

        <div className="hero-text">
          <h1 className="title">
            Kanbas
            <span>Comprehensive LMS Web Application</span>
          </h1>

          <p>
            Kanbas is a learning management web app designed around the people who use it every day. A personalized dashboard brings course cards and recent activity together, course modules keep lessons and assignments organized with drag-and-drop ordering, and an integrated grade book shows progress in real time. Students, faculty, and administrators each get the tools their role needs. Behind the interface, a Node.js and Express REST API with a MongoDB database handles course content, submissions, and automated grading.
          </p>
        </div>
      </section>

      {/* Tech Grid */}
      <section className="section tech-grid">
        <h2 className="sr-only">Tech Stack</h2>
        <div className="tech-box">
          <h3>Front-End</h3>
          <ul>
            <li>React.js</li>
            <li>Redux</li>
            <li>Bootstrap</li>
            <li>HTML/CSS</li>
          </ul>
        </div>

        <div className="tech-box">
          <h3>Back-End</h3>
          <ul>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>RESTful API</li>
          </ul>
        </div>

        <div className="tech-box">
          <h3>Database</h3>
          <ul>
            <li>MongoDB</li>
            <li>NoSQL</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Key Features &amp; <span>Functionality</span></h2>

        <div className="feature">
          <div>
            <h3>Personalized Dashboard</h3>
            <p>
              Customized course overview with quick navigation, recent activity feed, and course cards for easy access to enrolled courses.
            </p>
          </div>
          <img src="/kanbas-images/dashboard.png" alt="Dashboard" />
        </div>

        <div className="feature">
          <img src="/kanbas-images/module.png" alt="Modules" />
          <div>
            <h3>Modules & Content</h3>
            <p>
              Organize course materials into structured modules with lessons, assignments, and resources. Features drag-and-drop reordering, publish/unpublish controls, and sequential navigation.
            </p>
          </div>
        </div>

        <div className="feature">
          <div>
            <h3>Assignments System</h3>
            <p>
              Create and manage assignments with due dates, points, submission tracking, grading functionality, and late submission handling.
            </p>
          </div>
          <img src="/kanbas-images/assignments.png" alt="Assignments" />
        </div>

        <div className="feature">
          <img src="/kanbas-images/grades.png" alt="Grades" />
          <div>
            <h3>Grade Management</h3>
            <p>
              The grading system automatically calculates scores and displays real-time progress. Instructors can create assessments while students track their performance through an integrated grade book.
            </p>
          </div>
        </div>
      </section>

      <section className="section roles">
        <h2>User <span>Roles</span></h2>
        <ul>
          <li>Students who can enroll in courses and submit work</li>
          <li>Faculty who can create courses and grade assignments</li>
          <li>Administrators who manage the entire system and user accounts</li>
        </ul>
      </section>

      <section className="section links">
        <div className="button-group">
          <a
            href="https://github.com/mahsakhakpour/kanbas-react-web-app-webdevelopment"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button"
          >
            Front-End
          </a>
          <a
            href="https://github.com/mahsakhakpour/kanbas-node-server-app"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button"
          >
            Back-End
          </a>
        </div>
      </section>
    </div>
  );
}