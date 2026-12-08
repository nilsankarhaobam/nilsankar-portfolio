# Nilsankar's Lab — Project Instructions

## 1. Project Overview

Nilsankar's Lab is an interactive scientific and educational platform designed to help users explore, experiment and discover through practical learning, simulations and interactive tools.

- Project name: Nilsankar's Lab
- Tagline: Explore. Experiment. Discover.
- Philosophy: Beyond Theory. Learn by Doing.
- Parent initiative: A1B6 Research and Development

The platform should remain minimalist, modular, responsive and scalable.

## 2. Technology Stack

- Next.js with App Router
- JavaScript and JSX
- React
- Tailwind CSS
- daisyUI
- Lucide React
- Motion for React
- Git and GitHub
- Vercel for future deployment

Use existing dependencies wherever possible. Do not introduce unnecessary packages or upgrade dependencies without explicit approval.

## 3. Design System

Maintain the existing visual identity throughout the application.

- Primary blue: #1683AE
- Accent red: #ED1C24
- Reference dark background: #0B1220
- Permanent dark theme
- Clean typography
- Minimalist layouts
- Subtle and meaningful animations
- Responsive design for desktop, tablet and mobile

Use existing daisyUI theme tokens where appropriate.

Preserve the existing logo, branding, Navbar, NavigationDrawer, Hero and Footer.

Do not introduce a light theme or theme toggle.

## 4. Website Architecture

The homepage must remain short and minimalist, containing the existing Hero section within the shared Navbar and Footer layout.

Laboratories must have a dedicated directory page.

```text
Home (/)
├── Laboratories (/labs)
│   ├── Electronics (/labs/electronics)
│   ├── Programming (/labs/programming)
│   ├── Mathematics (/labs/mathematics)
│   ├── Physics (/labs/physics)
│   ├── Business (/labs/business)
│   └── AI & Data Science (/labs/ai-data-science)
└── About (/about)
```

Each laboratory will eventually contain discipline-specific experiments, simulations and educational tools.

Do not add unnecessary sections to the homepage.

## 5. Project Organization

- Keep application routes inside `src/app/`.
- Keep reusable UI components inside `src/components/`.
- Keep static assets inside `public/`.
- Create reusable components instead of duplicating code.
- Separate experiment logic from presentation as complexity increases.
- Use descriptive file, component and variable names.
- Follow the existing JavaScript and JSX conventions.

## 6. Coding Standards

- Prefer simple, readable and maintainable implementations.
- Use Server Components by default.
- Use Client Components only when interactivity requires them.
- Keep JSX className attribute strings on a single physical line to prevent the previously encountered hydration mismatch.
- Prefer LF line endings.
- Avoid nondeterministic values during server rendering.
- Do not suppress hydration warnings to conceal underlying problems.
- Maintain semantic HTML and keyboard accessibility.
- Respect reduced-motion preferences.
- Avoid unnecessary abstractions and premature optimization.
- Do not introduce TypeScript unless explicitly requested.

## 7. Development Workflow

Follow the Build While Learning methodology.

### Strategic Level

- Understand the project objectives.
- Define requirements.
- Visualize the user interface.
- Establish project scope.

### Tactical Level

- Design the system architecture.
- Define component responsibilities.
- Establish folder structure and routing.
- Divide implementation into milestones.

### Operational Level

- Implement approved milestones.
- Review changes.
- Perform manual testing.
- Fix identified issues.
- Prepare for deployment.

## 8. Codex Usage and Resource Management

Codex must operate as a focused software engineering agent.

- Inspect existing files before modifying them.
- Work only on the requested milestone and its necessary dependencies.
- Combine closely related tasks when explicitly requested.
- Preserve working functionality.
- Avoid unnecessary refactoring.
- Do not automatically build or launch the application unless explicitly requested.
- Do not perform extensive automated browser or UI testing without approval.
- Do not install unnecessary dependencies.
- Do not commit, push or deploy without explicit authorization.
- The developer will normally perform manual builds and runtime testing.

After completing a task, provide a concise summary containing:

1. Files created.
2. Files modified.
3. Features implemented.
4. Known limitations or unresolved issues.
5. Manual verification steps.

## 9. Security and Privacy

- Never hardcode credentials, API keys or access tokens.
- Never commit secrets or private environment files.
- Avoid unnecessary external services.
- Do not introduce tracking, authentication or databases unless requested.
- Keep the platform suitable for public distribution.

## 10. Current Development Direction

The existing homepage, Navbar, navigation drawer, animated Hero and Footer form the foundation of the application.

The next development priorities are:

- M2: Laboratories directory page.
- M3: Individual laboratory pages.
- M4: About page.
- M5: Interactive experiments.
- M6: Testing and optimization.
- M7: GitHub and Vercel deployment.

Implement only the milestones explicitly requested by the developer.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
