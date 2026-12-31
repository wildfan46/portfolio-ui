# Portfolio UI

[![CI/CD](https://github.com/wildfan46/portfolio-ui/actions/workflows/deploy.yml/badge.svg)](https://github.com/wildfan46/portfolio-ui/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

The source for [austinluing.com](https://www.austinluing.com): a single-page portfolio built with React, TypeScript and Tailwind CSS, with a dark neutral theme.

## Sections

- **Hero:** name, current role, summary and links
- **Experience:** a timeline of roles with impact and tech tags
- **Projects:** cards linking to each project's repository, loaded from [portfolio-ui-bff](https://github.com/wildfan46/portfolio-ui-bff) with a bundled copy as the fallback
- **Skills:** grouped by backend, frontend and cloud
- **Off the clock:** a few things outside of work
- **Contact:** a short form that posts to [portfolio-ui-bff](https://github.com/wildfan46/portfolio-ui-bff), which adds a Todoist task

## Tech stack

- React 19, TypeScript 5.9, Vite 7
- Tailwind CSS 4 (theme tokens in `src/index.css`)
- Lucide React icons
- Docker and Fly.io for hosting, deployed by GitHub Actions on push to `main`

## Project structure

```
src/
├── components/   # Nav, Hero, Experience, Projects, About (skills), OffTheClock, Contact, EasterEgg
├── data/         # Site content: profile, experience, projects (fallback), skills, offTheClock
├── hooks/        # useProjects: loads project cards from the BFF
├── App.tsx       # Page layout and section order
├── index.css     # Tailwind import and theme colors and fonts
└── types.tsx     # Shared types
public/           # Logo, avatar and social preview images
```

Most content changes only touch files in `src/data/`.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
npm test         # run the tests once
npm run coverage # tests with a coverage report (100% required in CI)
```

Tests use [Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com) and sit next to the code they cover (`*.test.ts` and `*.test.tsx`). The data tests check things like role order and project links, so a content edit that breaks them is worth a second look.

The contact form and the project cards use the BFF at `https://api.austinluing.com` by default. Set `VITE_API_URL` to point them elsewhere, or to an empty string to turn both calls off (the site then shows the bundled projects in `src/data/project.tsx`).

The project cards come from the BFF's `src/projects.json`. The copy in `src/data/project.tsx` shows first and stays if that call fails, so keep the two in step.

## Deployment

Every pull request runs lint, tests with coverage and the build. Pushing to `main` runs the same checks in `.github/workflows/deploy.yml`, then deploys to the Fly.io app `luing-ui` with `flyctl deploy --remote-only`, using the `Dockerfile` and `fly.toml` in this repo.

## License

MIT
