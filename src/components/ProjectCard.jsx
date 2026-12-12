import Link from "next/link";

export default function ProjectCard({ project }) {
  const isExternal = project.href.startsWith("http");
  return (
    <article className="project-card">
      <div className="project-mark" aria-hidden="true">{project.initials}</div>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      {isExternal ? (
        <a href={project.href} target="_blank" rel="noreferrer" className="project-link">
          {project.linkLabel} <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <Link href={project.href} className="project-link">
          {project.linkLabel} <span aria-hidden="true">›</span>
        </Link>
      )}
    </article>
  );
}
