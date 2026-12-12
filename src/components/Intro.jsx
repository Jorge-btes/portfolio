import Image from "next/image";
import { profile } from "@/lib/profile";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Intro() {
  return (
    <section className="home-intro" aria-labelledby="intro-title">
      <Image
        src={`${basePath}${profile.portrait}`}
        alt="Portrait of Jorge Bracamontes"
        width={64}
        height={64}
        priority
        className="home-avatar"
      />
      <h1 id="intro-title">{profile.headline}</h1>
      <p className="home-bio">{profile.introduction}</p>
      <nav className="home-socials" aria-label="Social profiles">
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
          <span aria-hidden="true" className="text-xl font-bold">in</span>
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.11.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.81 1.304 3.495.997.108-.776.42-1.305.763-1.605-2.665-.304-5.466-1.333-5.466-5.93 0-1.31.47-2.38 1.237-3.22-.124-.304-.536-1.524.117-3.176 0 0 1.008-.323 3.3 1.23.956-.266 1.98-.4 3-.405 1.02.005 2.045.14 3.003.405 2.29-1.553 3.295-1.23 3.295-1.23.655 1.652.243 2.872.12 3.176.77.84 1.234 1.91 1.234 3.22 0 4.61-2.806 5.622-5.48 5.92.432.372.816 1.102.816 2.222 0 1.604-.015 2.896-.015 3.288 0 .319.216.694.825.576C20.565 21.796 24 17.296 24 12c0-6.63-5.37-12-12-12Z" />
          </svg>
        </a>
      </nav>
    </section>
  );
}
