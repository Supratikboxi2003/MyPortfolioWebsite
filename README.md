# Supratik Boxi — Portfolio

A dark-themed, interactive personal portfolio built with **Angular 21** (standalone
components + signals). Glassmorphism UI over an animated gradient-mesh + particle
background, emerald/teal accent, scroll-reveal animations and clickable project
cards that open a full detail view.

## Run it

```bash
npm install      # first time only
npm start        # dev server at http://localhost:4200
npm run build    # production build into dist/portfolio
```

## How it's organised

All of the **content** (your bio, skills, projects, experience) lives in one place:

```
src/app/data/portfolio.data.ts   ← edit this to change any text / project
src/app/models/portfolio.model.ts ← the shape of that data
```

You can update everything on the site by editing `portfolio.data.ts` — no component
code needs to change.

### Components

```
src/app/
├─ app.ts / app.html            App shell — stacks the sections in order
├─ shared/reveal.directive.ts   [reveal] — fades elements in on scroll
└─ components/
   ├─ background/   Animated gradient blobs + particle-network canvas
   ├─ nav/          Sticky navbar (frosts on scroll, mobile drawer)
   ├─ hero/         Intro + typewriter role effect
   ├─ about/        Bio + education card
   ├─ skills/       Skill groups
   ├─ projects/     Project cards (click → modal)
   ├─ project-modal/ Full project overview, features & tech stack
   ├─ experience/   Internship timeline
   ├─ contact/      Email call-to-action
   └─ footer/       Footer + back-to-top
```

### To add a project

Add an object to the `PROJECTS` array in `portfolio.data.ts`. The card and its
detail modal are generated automatically.
