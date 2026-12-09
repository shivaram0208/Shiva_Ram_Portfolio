# Shiva Ram P — Portfolio

A responsive React + Vite developer portfolio populated from the supplied resume. It includes:
- Intro / hero section
- Education and profile summary
- Technical skills
- Projects: ForestGuard and Employee Management System
- Achievements and certifications
- Coding platform statistics
- Contact details
- Downloadable original resume (`public/resume.pdf`)
- Dark/light theme toggle
- Mobile navigation and responsive layouts
- Netlify SPA redirect configuration

## Run locally

Install Node.js, then open this folder in VS Code and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Deploy to Netlify

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new project → Import an existing project**.
3. Connect GitHub and select this repository.
4. Use:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy.

The included `public/_redirects` file configures a fallback route for single-page app navigation.

## Personalize before publishing

The resume did not contain actual GitHub, LinkedIn, LeetCode, CodeChef, SkillRack or HackerRank profile URLs. Add those links when available. The coding profile names and statistics shown are the resume's stated values.

The site uses the supplied resume's name, email, phone, education, skills, projects, certifications, achievements and coding profile information. The original PDF is included as `public/resume.pdf` and linked from the site.

## Important

Review all details before publishing publicly. The phone number and email from the resume are displayed on the contact section.


## Netlify build fix

The Netlify build log reported `sh: 1: vite: Permission denied` when running the Vite executable shim. The npm scripts now invoke Vite's JavaScript entry point directly with Node (`node ./node_modules/vite/bin/vite.js`), avoiding the non-executable `.bin/vite` shim. `netlify.toml` also records the build and publish settings.
