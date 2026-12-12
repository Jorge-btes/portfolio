import Link from "next/link";

const links = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about/" },
  { label: "Projects", path: "/projects/" },
  { label: "Uses", path: "/uses/" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 dark:border-zinc-700/50">
      <div className="mx-auto flex w-[calc(100%-48px)] max-w-[992px] flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            {links.map((link) => (
              <li key={link.path}>
                <Link href={link.path} className="rounded-sm py-2 transition-colors hover:text-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 dark:hover:text-teal-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm text-zinc-400 dark:text-zinc-500">© {new Date().getFullYear()} Jorge Bracamontes</p>
      </div>
    </footer>
  );
}
