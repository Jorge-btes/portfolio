import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UsesSection from "@/components/UsesSection";
import { usesGroups } from "@/lib/profile";

export const metadata = {
  title: "Uses",
  description: "Software, tools, and skills Jorge Bracamontes uses.",
};

export default function Uses() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#272729] dark:bg-black dark:text-[#F4F4F5]">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A]">
        <div className="mx-auto w-full max-w-[1120px] px-4">
          <Navbar active="Uses" />
        </div>

        <main className="mx-auto w-full max-w-[992px] flex-1 px-6 pb-16 pt-4">
          <header className="mb-16 max-w-[680px]">
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Software I use, gadgets I love, and other things I recommend.
            </h1>
            <p className="mt-6 text-base leading-7 text-zinc-600 dark:text-zinc-300">
              My résumé lists tools for project coordination, customer outreach, software development, and communication. Here are the ones I use in my work and studies.
            </p>
          </header>
          <UsesSection groups={usesGroups} />
        </main>

        <Footer />
      </div>
    </div>
  );
}
