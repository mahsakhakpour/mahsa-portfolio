"use client";

import "./style.css";
import Link from "next/link";

export default function ProjectsPage() {
  const projects = [
    // TOP ROW (3 items)
    {
      title: "NurKin",
      image: "/nurkin/nurkin-thumbnail.png",
      link: "/projects/nurkin",
    },
    {
      title: "InteriYOUR",
      image: "/interiYour/interiYOUR-wide.png",
      link: "/projects/interiyour",
    },
    {
      title: "MCCP",
      image: "/mccp/mccp-poster.png",
      link: "/projects/mccp",
    },
    // BOTTOM ROW (2 items)

    {
      title: "Vizbana",
      image: "/vizbana/vizbana.png",
      link: "/projects/vizbana",
    },
    {
      title: "Kanbas",
      image: "/kanbas-images/kanbas-thumbnail.png",
      link: "/projects/kanbas",
    },
  ];

  return (
    <div className="projects-page">
      <section className="page-hero">
        <h1 className="projects-title">Project Samples</h1>
        <p className="projects-subtitle">
          Here are some project samples. Please click on each to see details:
        </p>
      </section>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <Link href={project.link} key={index} className="project-card">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
            />
            <span className="project-title">{project.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}