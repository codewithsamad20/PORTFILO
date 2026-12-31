# Codewithsamad20 portfolio

Plain HTML, CSS and JavaScript. No build step, no dependencies. Double-click `index.html`, or upload the folder to any static host (GitHub Pages, Netlify, Vercel).

## Contact form
The form opens WhatsApp (+91 93815 38728) or Gmail (codewithsamad20@gmail.com) with the visitor's details filled in. The visitor must press Send there. Nothing is stored by the website.

## Files
- `index.html`: all sections and the page metadata.
- `css/style.css`: styles. Light and dark themes are CSS variables at the top.
- `js/script.js`: theme switch, navigation, skills, projects, study notes, contact form.
- `js/data-proj.js`: tutorial practice projects. `js/data-kb.js` and `js/data-res.js`: study notes and tutorial links, loaded only when a visitor reaches that section.
- `assets/icons/`: tab and phone icons. `assets/images/logo.png`: brand logo (not used on the page yet).

## Edit
- Personal details, education, experience, services and links: `index.html`.
- Skill chips: the `SKILLS` list at the top of `js/script.js`.
- Your own projects: add a card above the tutorial list in the `#projects` section of `index.html`.
- WhatsApp number and Gmail address used by the form: the `form()` function in `js/script.js`.

## Before sharing the site online
Add a social-preview image and your site address (`og:image`, `og:url`, canonical link) in the `<head>` once you have a domain.
