import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/profile";

export const metadata = {
  title: "Projects",
  description: "Selected projects, results, and experience from Jorge Bracamontes.",
};

export default function Projects() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#272729] dark:bg-black dark:text-[#F4F4F5]">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A]">
        <div className="mx-auto w-full max-w-[1120px] px-4">
          <Navbar active="Projects" />
        </div>

        <main className="mx-auto w-full max-w-[992px] flex-1 px-6 pb-16 pt-4">
          <header className="max-w-[680px]">
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Things I’ve made trying to put my dent in the universe.
            </h1>
            <p className="mt-6 text-base leading-7 text-zinc-600 dark:text-zinc-300">
              A selection of projects, work, and outcomes from my experience in software, sales, and partnerships.
            </p>
          </header>

          <section aria-label="Selected projects and experience" className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
