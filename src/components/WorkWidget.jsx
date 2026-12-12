import Image from "next/image";
import { experience } from "@/lib/profile";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function WorkWidget() {
  return (
    <section className="home-card" aria-labelledby="work-heading">
      <h2 className="home-card-title">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="7" width="18" height="14" rx="3" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12a24 24 0 0 0 18 0" />
        </svg>
        <span id="work-heading">Work</span>
      </h2>
      <p className="home-card-description">Sales, partnerships, and project coordination experience.</p>
      <ul className="home-work-list">
        {experience.map((item) => (
          <li key={item.id} className="home-work-item">
            <span className="home-brand">
              <Image
                src={`${basePath}${item.logo}`}
                alt={`${item.organization} logo`}
                width={40}
                height={40}
                className="home-brand-image"
              />
            </span>
            <div className="home-work-details">
              <h3>{item.organization}</h3>
              <div className="home-work-meta"><span>{item.title}</span><span>{item.period}</span></div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
