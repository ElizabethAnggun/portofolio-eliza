# Elizabeth Anggun — Portfolio (React + Vite)
```
npm install
npm run dev      # development
npm run build    # production build in /dist
```
## Replace content
- Everything editable is in `src/data/content.js` (email, socials, journey periods, projects, tech stack, status, links, blog posts).
- Photo: put `photo.jpg` in `public/assets/profile/` and set `profile.photo` to `/assets/profile/photo.jpg`.
- Project thumbnails: put images in `public/assets/projects/` and set `thumb: '/assets/projects/bizkit.jpg'`.
## Assets still needed
Your photo, project thumbnails (6), real email/LinkedIn/GitHub/Instagram, journey dates, verified project status & tech stack, blog posts (optional).
## Not implemented yet
- **Contact form backend**: the form validates only; hook `submit` in `Contact` to your API (e.g. `POST /api/contact`).
- **Admin/CMS**: not built. Content is isolated in `src/data/`, so it can later be swapped for API calls. Real auth must live on a backend, never in the frontend.
