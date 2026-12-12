import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { experience, profile, strengths } from "@/lib/profile";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata = {
  title: "About",
  description: "Learn about Jorge Bracamontes’s education, experience, and service.",
};

export default function About() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#272729] dark:bg-black dark:text-[#F4F4F5]">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A]">
        <div className="mx-auto w-full max-w-[1120px] px-4">
          <Navbar active="About" />
        </div>

        <main className="mx-auto w-full max-w-[992px] flex-1 px-6 pb-16 pt-4">
          <section className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(260px,0.8fr)] md:gap-14">
            <div>
              <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                I’m Jorge Bracamontes. I work at the intersection of sales, technology, and service.
              </h1>
              <p className="mt-6 text-base leading-7 text-zinc-600 dark:text-zinc-300">
                {profile.introduction}
              </p>
              <p className="mt-5 text-base leading-7 text-zinc-600 dark:text-zinc-300">
                I’m pursuing a BAS in Software Engineering and Technology Account Management at Ensign College, with an expected graduation in 2028. My background includes customer outreach, international internship partnerships, and coordinating creative production projects.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white" href={profile.linkedin} target="_blank" rel="noreferrer">
                  Connect on LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a className="rounded-full border border-zinc-200 px-5 py-3 text-sm font-medium text-zinc-800 hover:border-teal-500 hover:text-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500 dark:border-zinc-700 dark:text-zinc-100 dark:hover:text-teal-300" href={profile.github} target="_blank" rel="noreferrer">
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <figure className="relative aspect-[4/5] max-h-[520px] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800">
              <Image
                src={`${basePath}${profile.portrait}`}
                alt="Portrait of Jorge Bracamontes"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-[center_26%]"
              />
            </figure>
          </section>

          <section id="experience" aria-labelledby="experience-title" className="mt-20 scroll-mt-8">
            <h2 id="experience-title" className="text-2xl font-bold tracking-tight sm:text-3xl">Experience</h2>
            <div className="mt-7 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-700 dark:border-zinc-700">
              {experience.map((item) => (
                <article id={item.id} key={item.id} className="grid gap-2 py-6 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.period}</p>
                  <div>
                    <h3 className="text-lg font-semibold">{item.title} · {item.organization}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="mt-20 grid gap-12 md:grid-cols-2">
            <section aria-labelledby="education-title">
              <h2 id="education-title" className="text-2xl font-bold tracking-tight">Education & learning</h2>
              <div className="mt-6 space-y-6">
                <article>
                  <h3 className="font-semibold">Ensign College</h3>
                  <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-300">BAS, Software Engineering & Technology Account Management · Expected 2028</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">Coursework includes Digital Technology Sales, Sales Fundamentals, Advanced Sales Techniques, Digital Marketing Analytics, and Database Design & Analysis (SQL).</p>
                </article>
                <article>
                  <h3 className="font-semibold">HubSpot Academy</h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">Inbound Sales Certificate</p>
                </article>
              </div>
            </section>

            <section id="awards" aria-labelledby="recognition-title" className="scroll-mt-8">
              <h2 id="recognition-title" className="text-2xl font-bold tracking-tight">Recognition & service</h2>
              <ul className="mt-6 space-y-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                <li><strong className="text-zinc-900 dark:text-zinc-100">2026 Ensign Build Hackathon:</strong> first place, Business/Product Solution, for an internship finder app.</li>
                <li><strong className="text-zinc-900 dark:text-zinc-100">2025 Adobe Sales Academy:</strong> top 20 finalist.</li>
                <li>State oratory competition winner.</li>
                <li><strong className="text-zinc-900 dark:text-zinc-100">Service in Brazil and Mexico:</strong> served from 2018 to 2020, including coordinating more than 100 missionaries as an assistant mission president.</li>
              </ul>
            </section>
          </div>

          <section aria-labelledby="skills-title" className="mt-20">
            <h2 id="skills-title" className="text-2xl font-bold tracking-tight">Skills & languages</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {strengths.map((group) => (
                <div key={group.title}>
                  <h3 className="font-semibold">{group.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{group.items.join(", ")}</p>
                </div>
              ))}
              <div>
                <h3 className="font-semibold">Languages</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">English, Spanish, and Portuguese</p>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
