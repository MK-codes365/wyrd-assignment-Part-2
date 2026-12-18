# Wyrd One — Five apps, one home

Part 2 prototype uniting **Projects, Clients, Finance, Hiring, and Sales** inside one workspace with a shared design system. Built with **React**, **Vite**, and **lucide-react**.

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
  - Makes **Waiting on us** (amber) vs. **Waiting on client** (steel blue) obvious via KPI cards, tabs, and consistent row tags.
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
