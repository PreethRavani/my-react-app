# WP Practicals Readymade Bundle

A clean, modular starter bundle aligned with the **Web Programming Syllabus** (Units 1–3 for Frontend Practicals: HTML/CSS/JS + React.js SPA).

## Folder Structure

- `html-css-js/` — **Units 1 & 2**
  - `index.html`: Semantic HTML5, navigation, table, registration form
  - `style.css`: Flexbox navbar, responsive Grid cards, dark mode toggle, form/table styles
  - `script.js`: DOM selection, loops, `createElement`, form validation, event listeners
- `react-app/` — **Unit 3**
  - `src/components/Navbar.jsx`: SPA navigation with `NavLink` (`react-router-dom`)
  - `src/components/Footer.jsx`: Reusable footer
  - `src/components/Card.jsx`: Reusable card with `title`, `subtitle`, `description`, `badge`, `onAction`
  - `src/components/CounterBox.jsx`: Interactive `useState` demo
  - `src/components/DataList.jsx`: `useEffect` + `fetch` API data loader with search filter & offline fallback
  - `src/components/ContactForm.jsx`: Controlled form inputs, validation, and dynamic list state
  - `src/components/Modal.jsx`: Reusable popup modal
  - `src/pages/Home.jsx`, `Users.jsx`, `Contact.jsx`, `About.jsx`: Pre-wired SPA pages in `App.jsx`

## How to Run

### React App
```powershell
cd react-app
npm install
npm run dev
```

### HTML / CSS / JS
Open `html-css-js/index.html` directly in any browser (or use VS Code Live Server).

## Push to Your GitHub (For `git clone` in Lab)
```powershell
cd wp-practicals-bundle
git init
git add .
git commit -m "WP practicals starter bundle"
git branch -M main
git remote add origin https://github.com/<your-username>/wp-lab.git
git push -u origin main
```
