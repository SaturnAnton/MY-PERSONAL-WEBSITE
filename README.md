![React](https://img.shields.io/badge/React-19.0.0-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-20.18.1-green?logo=node.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-blue?logo=typescript)

# MY PERSONAL WEBSITE
![Anteprima del sito](public/screenshot.png)


Hello everyone, this is my personal website. I developed it using React and Vite, writing the code in TypeScript and CSS. Additionally, I utilized the Vercel platform for deployment and online hosting.

**Live site:** https://antongiulio-donno.vercel.app

## ✨ Features

- Dark and light theme, with the choice saved in the browser
- Responsive layout, with a menu button on small screens
- Home, About me, Projects and Privacy pages
- Self-hosted fonts, no cookies and no analytics
- Meta tags, social preview, sitemap and security headers

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173. To reach the dev server from another device on your network, use `npm run dev -- --host`.

| Command           | What it does                       |
|-------------------|------------------------------------|
| `npm run build`   | Type-check and build into `dist/`  |
| `npm run preview` | Serve the production build locally |
| `npm run lint`    | Run ESLint                         |

## ✏️ Editing the Content

| What                                  | Where                     |
|---------------------------------------|---------------------------|
| Projects, email, links and menu items | `src/content.ts`          |
| Page texts                            | `src/pages/`              |
| Colours and fonts                     | `src/styles/tokens.css`   |

To add a project, add an entry to the `PROJECTS` list in `src/content.ts`. The `repo` value must be the exact name of a public GitHub repository.

## 📁 Project Structure

```
src/
├── assets/       avatar images
├── components/   header, footer, layout, project card
├── pages/        Home, AboutMe, Projects, Privacy
├── styles/       CSS variables and global styles
├── content.ts    texts and links shared across pages
└── main.tsx      routes
public/           favicon, social image, robots.txt, font licenses
```

Every push to `main` is deployed by Vercel.

| **Vite** | **React** |
|---|---|
| <img src="https://upload.wikimedia.org/wikipedia/commons/f/f1/Vitejs-logo.svg" alt="Vite" width="50"/> | <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" alt="React" width="50"/> |

---

## LANGUAGES USED  
| Language | Logo |
|-------------|------|
| **CSS**     | <img src="https://upload.wikimedia.org/wikipedia/commons/6/62/CSS3_logo.svg" width="40"/> |
| **TypeScript** | <img src="https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg" width="40"/> |

---

## ⚙️  Required Versions

- **Node.js**: ^20.18.1
- **NPM** (include Node.js) 

---

## 📦 Dependencies

### ✅ Runtime Dependencies

These packages are required for the application to run in production:

| Package               | Version     | Description                             |
|----------------------|-------------|-----------------------------------------|
| `react`              | ^19.0.0     | Core library for building user interfaces |
| `react-dom`          | ^19.0.0     | React rendering in the DOM              |
| `react-router`       | ^7.1.5      | Routing functionality for React         |
| `@fontsource-variable/bricolage-grotesque` | ^6.0.0 | Self-hosted heading font (OFL) |
| `@fontsource-variable/source-sans-3` | ^6.0.0 | Self-hosted body font (OFL) |

---

### 🧪 Development Dependencies

These packages are only used during development, testing, and building:

| Package                      | Version     | Description                                     |
|-----------------------------|-------------|-------------------------------------------------|
| `@eslint/js`                | ^9.19.0     | Base ESLint configuration                       |
| `@types/react`             | ^19.0.8     | TypeScript types for React                      |
| `@types/react-dom`        | ^19.0.3     | TypeScript types for ReactDOM                   |
| `@vitejs/plugin-react-swc` | ^3.5.0      | Vite plugin for React with SWC support          |
| `eslint`                   | ^9.19.0     | JavaScript/TypeScript linter                    |
| `eslint-plugin-react-hooks`| ^5.0.0      | ESLint plugin for enforcing React Hooks rules   |
| `eslint-plugin-react-refresh` | ^0.4.18 | ESLint plugin for React Fast Refresh            |
| `globals`                  | ^15.14.0    | Global variables list for ESLint                |
| `typescript`               | ~5.7.2      | TypeScript language and compiler                |
| `typescript-eslint`        | ^8.22.0     | TypeScript support for ESLint                   |
| `vite`                     | ^6.1.0      | Fast modern frontend build tool                 |

---

## 📄 License

The code is released under the [MIT License](LICENSE). The fonts are distributed under the [SIL Open Font License](public/licenses).
