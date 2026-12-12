import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import ArticleCard from "@/components/ArticleCard";
import ContactWidget from "@/components/ContactWidget";
import WorkWidget from "@/components/WorkWidget";
import SkillsWidget from "@/components/SkillsWidget";
import { experience } from "@/lib/profile";
import "./Home.css";

export const metadata = {
  title: "Home",
  description: "Meet Jorge Bracamontes and explore his professional portfolio.",
};

const highlights = [
  {
    id: "career-services",
    date: "Jan 2023 – Sep 2024",
    title: "Expanding internship partnerships",
    text: experience.find((item) => item.id === "career-services").summary,
    href: "/about/#career-services",
  },
  {
    id: "church-psd",
    date: "Sep 2024 – Nov 2025",
    title: "Coordinating complex production work",
    text: experience.find((item) => item.id === "church-psd").summary,
    href: "/about/#church-psd",
  },
  {
    id: "target-river",
    date: "Dec 2025 – May 2026",
    title: "Growing bookings through outreach",
    text: experience.find((item) => item.id === "target-river").summary,
    href: "/about/#target-river",
  },
];

export default function Home() {
  return (
    <div className="home-page">
      <div className="home-shell">
        <div className="home-content">
          <Navbar active="Home" />
          <main>
            <Intro />
            <div className="home-grid">
              <section className="home-articles" aria-label="Career highlights">
                {highlights.map((item) => (
                  <ArticleCard key={item.id} {...item} />
                ))}
              </section>
              <aside className="home-sidebar" aria-label="More about Jorge">
                <ContactWidget />
                <WorkWidget />
                <SkillsWidget />
              </aside>
            </div>
          </main>
        </div>
        <Footer />
      </div>
    </div>
  );
}
