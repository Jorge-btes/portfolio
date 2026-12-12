export default function UsesSection({ groups }) {
  return (
    <div className="uses-groups">
      {groups.map((group) => (
        <section key={group.groupName} className="uses-group" aria-labelledby={`uses-${group.groupName.toLowerCase().replaceAll(" ", "-")}`}>
          <h2 id={`uses-${group.groupName.toLowerCase().replaceAll(" ", "-")}`}>{group.groupName}</h2>
          <div className="uses-group-content">
            {group.items.map((item) => (
              <article key={item.title} className="uses-item">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
