# Jorge Bracamontes Portfolio

A responsive portfolio built with Next.js and Tailwind CSS, prepared for deployment to GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Pages

- Home: introduction and career highlights
- About: experience, education, recognition, skills, and service
- Projects: selected projects and work outcomes
- Uses: software and tools

## Update the portfolio

- Edit the profile, experience, projects, and tools in `src/lib/profile.js`.
- Replace `public/about/portrait.png` to change the profile photo.
- Update page layout and appearance in `src/app` and `src/components`.

## Deploy to GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds a static site and deploys it when changes are pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The build configures the repository path automatically, so the site can be hosted at `https://jorge-btes.github.io/portfolio/`.
