# Sai Durga Rao: Developer Portfolio

React (Vite), Tailwind CSS v4, Framer Motion and Lucide React.

## Install and run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

Starting from a fresh Vite project instead? Run:

```bash
npm create vite@latest my-portfolio -- --template react
cd my-portfolio
npm install
npm install lucide-react framer-motion
npm install -D tailwindcss @tailwindcss/vite
```

then copy this project's `src/`, `public/`, `index.html` and `vite.config.js` over the generated ones.

## Replace your photo

Save your portrait (portrait orientation, about 800 x 1000 px, JPG) as `public/images/profile.jpg`.
Until then, the hero shows a placeholder. To use another file name, edit `portrait` in `src/data/profile.js`.

## Add your resume

Save your PDF as `public/resume/Sai_Durga_Rao_Resume.pdf`. Every Download Resume button points to it.

## Add your project links

Open `src/data/projects.js` and fill in `repo` (GitHub URL) and, if the project is hosted, `live`.
An empty `repo` shows a disabled "Repository link coming soon" button; an empty `live` hides the Live demo button.

## Deploy

### Vercel
1. Push the project to a GitHub repository.
2. On vercel.com choose Add New > Project and import the repository.
3. Vercel detects Vite automatically. Keep `base: '/'` in `vite.config.js` and click Deploy.

### GitHub Pages
1. In `vite.config.js` set `base: '/<your-repo-name>/'`.
2. Push to the `main` branch of a GitHub repository.
3. In the repository, open Settings > Pages and set Source to GitHub Actions.
4. The included workflow `.github/workflows/deploy.yml` builds and publishes on every push.

## Contact form

There is no server. Submitting opens the visitor's email app with the message filled in.
For a real in-page form, connect a service such as Formspree or EmailJS and replace `handleSubmit` in `Contact.jsx`.
