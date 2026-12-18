# Wyrd One — Five apps, one home

![React](https://img.shields.io/badge/React-19-141413?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-6-141413?style=flat-square&logo=vite&logoColor=646CFF)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-141413?style=flat-square&logo=javascript&logoColor=F7DF1E)
![HTML5](https://img.shields.io/badge/HTML5-141413?style=flat-square&logo=html5&logoColor=E34F26)
![CSS](https://img.shields.io/badge/CSS-Custom%20Properties-141413?style=flat-square&logo=css&logoColor=663399)
![Lucide](https://img.shields.io/badge/Lucide%20React-Icons-141413?style=flat-square&logo=lucide&logoColor=ffffff)
![Google Fonts](https://img.shields.io/badge/Fonts-Plus%20Jakarta%20Sans%20%2B%20JetBrains%20Mono-141413?style=flat-square&logo=googlefonts&logoColor=ffffff)

Part 2 prototype uniting **Projects, Clients, Finance, Hiring, and Sales** inside one workspace with a shared design system.

## Tech stack

- **React 19** — modular UI components and client-side state
- **Vite 6** — dev server and production build (`dist/`)
- **JavaScript (ES Modules)** — data logic, filtering, and hash routing
- **HTML5 & CSS** — semantic markup, custom-property design tokens, Light & Dark themes
- **Lucide React** — consistent line icons
- **Google Fonts** — `Plus Jakarta Sans` (`Arial` fallback) and `JetBrains Mono`

## What is included

- **Unified navigation & role preview (`Sidebar.jsx`):**
  - **Producer (`Riya Menon`):** access to all 5 apps (`Projects`, `Clients`, `Finance`, `Hiring`, `Sales`).
  - **Editor (`Pranav Shah`):** focused 2-app view showing only **`Projects`** and **`Clients`** (Finance, Hiring, and Sales are hidden from navigation, the Home feed, and sensitive sections of the client call brief).
  - Collapsible desktop sidebar and slide-out mobile drawer, plus Light / Dark themes.
- **Design System (`Design System` page):**
  - Colour tokens, typography scale (`Plus Jakarta Sans` + `Arial` fallback, `JetBrains Mono`), spacing scale (`4px`–`48px`), and **8 core components** in `src/components/ds/`:
    1. `Button`
    2. `Input`
    3. `TableRow`
    4. `StatusTag`
    5. `Card`
    6. `Tabs`
    7. `EmptyState`
    8. `Alert`
- **Home ("What needs my attention today?"):**
  - Pulls today's action items across all apps the active role can access.
  - Uses a warm yellow and leafy green visual theme, with **Waiting on us** (gold) vs. **Waiting on client** (green) made clear via KPI cards, tabs, and consistent row tags.
  - Pins the upcoming **Call in 10 min · Sunrise Foods** alert with the client's last message at the top.
- **Before the client call (`Clients` → call brief, or "Call in 10 min"):**
  - Displays **the last thing the client said above the fold without scrolling** (sender, channel, timestamp, full quote) with an inline **Log reply** form to update it live.
  - Splits pending actions side-by-side into **Waiting on us** and **Waiting on client** with check-off progress bar and a one-click **Copy client follow-up** recap.
  - Pulls the client's linked records from **Projects, Clients, Finance, Hiring, and Sales** on one page.
- **Interactive workflow controls:**
  - Clickable KPI cards to filter Home, check-off toggles with **Undo** toast notifications, slide-over item detail drawer (mark done, flip **Waiting on us ↔ Waiting on client**, add activity notes), **New item** quick-add modal, **`⌘K` / `Ctrl+K`** command palette, and hash routing (`#home`, `#clients/sunrise`, `#design-system`, etc.) so refreshes and shared links stay on the same view.

## Run locally

```bash
npm install
npm run dev
```

Build for production (outputs `dist/`):

```bash
npm run build
npm run preview
```

## AI tools note

AI tools were used as a pair-programmer to scaffold the Vite + React app, structure the 8 core design-system components, create interconnected sample data across the five apps, and verify desktop, mobile, light/dark, and role-switched views in headless Chrome.
