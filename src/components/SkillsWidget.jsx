const skills = [
  { name: "Java", level: 60, mark: "J", className: "java" },
  { name: "JavaScript", level: 45, mark: "JS", className: "javascript" },
  { name: "SQL", level: 70, mark: "SQL", className: "sql" },
];

export default function SkillsWidget() {
  return (
    <section className="home-card" aria-labelledby="skills-heading">
      <h2 className="home-card-title">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="m13 2-9 12h7l-1 8 10-13h-7z" />
        </svg>
        <span id="skills-heading">Skills</span>
      </h2>
      <p className="home-card-description">I’m building software with Java and JavaScript, and learning to work with data in SQL.</p>
      <ul className="home-skills-list">
        {skills.map((skill) => (
          <li key={skill.name} className="home-skill-item">
            <span className="home-brand" aria-hidden="true">
              <span className={`home-skill-logo home-skill-logo--${skill.className}`}>{skill.mark}</span>
            </span>
            <div className="home-skill-details">
              <h3>{skill.name}</h3>
              <div
                className="home-progress"
                role="progressbar"
                aria-label={`${skill.name} skill level`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={skill.level}
              >
                <span style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
