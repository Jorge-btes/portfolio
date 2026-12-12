"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeSwitcher from "./ThemeSwitcher";

const links = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about/" },
  { label: "Projects", path: "/projects/" },
  { label: "Uses", path: "/uses/" },
];

export default function Navbar({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = (label) =>
    label === active
      ? "text-teal-600 dark:text-teal-300"
      : "text-zinc-800 hover:text-teal-600 dark:text-zinc-200 dark:hover:text-teal-300";

  return (
    <header className="relative flex min-h-[88px] items-center justify-end gap-3 py-5 sm:justify-center">
      <nav aria-label="Main navigation" className="hidden rounded-full bg-white px-3 shadow-md ring-1 ring-zinc-100 sm:block dark:bg-zinc-800 dark:ring-zinc-700">
        <ul className="flex text-sm font-medium">
          {links.map((link) => (
            <li key={link.path}>
              <Link href={link.path} aria-current={link.label === active ? "page" : undefined} className={`block rounded-full px-3 py-2 transition-colors ${linkClass(link.label)}`}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="relative sm:hidden">
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-zinc-800 shadow-md ring-1 ring-zinc-100 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700"
        >
          Menu <span aria-hidden="true">{menuOpen ? "⌃" : "⌄"}</span>
        </button>
        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute right-0 z-20 mt-2 w-40 rounded-2xl bg-white p-2 text-sm font-medium shadow-lg ring-1 ring-zinc-100 dark:bg-zinc-800 dark:ring-zinc-700">
            {links.map((link) => (
              <Link key={link.path} href={link.path} aria-current={link.label === active ? "page" : undefined} onClick={() => setMenuOpen(false)} className={`block rounded-xl px-3 py-2 ${linkClass(link.label)}`}>
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>

      <div className="sm:absolute sm:right-0">
        <ThemeSwitcher />
      </div>
    </header>
  );
}
