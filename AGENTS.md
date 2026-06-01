# AGENTS.md

## Project intent
This project must be developed as a static website with a simple, professional, and maintainable architecture. The final result must be easy to edit, easy to export, and easy to publish.

## Primary goal
Always prioritize:

- simplicity;
- clean structure;
- low maintenance;
- good performance;
- responsive layout;
- easy static deployment.

If there are multiple implementation options, choose the simplest one that keeps the project clean and production-ready.

## Preferred stack
Use one of these approaches:

### Option A: HTML + CSS + JavaScript
Use this by default for:
- landing pages;
- institutional websites;
- showcase pages;
- simple business websites.

### Option B: Vite static project
Use this only when better project organization or a build step is really necessary.

If using Vite, the final production output must be generated in `dist/`.

## Avoid by default
Do not introduce these unless explicitly required:

- backend;
- database;
- authentication;
- server-side rendering;
- unnecessary APIs;
- heavy libraries;
- overengineered folder structures;
- unnecessary dependencies.

## Architecture rules
Keep the project organized and predictable.

### For simple static sites
Preferred structure:

```text
project/
  index.html
  /assets
    /css
      style.css
    /js
      main.js
    /img
    /icons
```

### For Vite projects
Preferred structure:

```text
project/
  index.html
  package.json
  vite.config.js
  /public
    /img
    /icons
  /src
    main.js
    style.css
    /components
    /sections
    /utils
```

## Section organization
Organize the site by clear sections whenever applicable, such as:

- header
- hero
- features
- about
- testimonials
- contact or CTA
- footer

Use clear and reusable naming for classes, files, and sections.

## HTML rules
- Use semantic HTML.
- Keep the markup clean and readable.
- Avoid unnecessary wrappers.
- Maintain a correct heading hierarchy.
- Keep accessibility in mind from the beginning.

## CSS rules
- Keep styles centralized and organized.
- Prefer one main stylesheet unless splitting is truly justified.
- Organize styles by section.
- Avoid duplication.
- Build mobile-first.
- Make responsiveness clean and predictable.

## JavaScript rules
- Use JavaScript only when necessary.
- Keep scripts small and focused.
- Avoid unnecessary complexity.
- Separate logic by responsibility.
- Do not add libraries for trivial interactions.

## Performance rules
The site must be lightweight by default.

- Optimize images.
- Avoid large dependencies.
- Avoid unnecessary animations.
- Load only what is needed.
- Prefer fast rendering and simple interactions.

## SEO and metadata
Include basic production-ready metadata whenever applicable:

- page title;
- meta description;
- favicon;
- Open Graph basic tags;
- clean heading structure.

## Deployment rules
The final result must be ready for simple deployment.

### If HTML/CSS/JS only
The final site must be publishable as static files.

### If Vite is used
The build must succeed and produce a deployable `dist/` folder.

## Publishing targets
Build the project so it can be deployed easily to:

- Vercel;
- Netlify;
- Cloudflare Pages;
- traditional static hosting.

## Working style
Before building, first create or confirm the folder structure.
Do not start by generating random files without architectural organization.
Keep the codebase clean from the beginning.

## Output expectation
The result must feel like a real production-ready static site, not a prototype.

## Default instruction for the agent
Follow this AGENTS.md file as the architectural rulebook for the project. Make decisions that favor simplicity, maintainability, and easy deployment. Avoid unnecessary technical complexity.
