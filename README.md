# Mission Log — Daily/Monthly/Yearly Todo App (React + Tailwind v4)

A hero-tech HUD themed todo app for you + a friend, with daily/monthly/yearly
task boards and an animated "mission complete" celebration on every finished task.

> **Note on the Marvel theme:** actual Marvel/Iron Man footage, GIFs, logos, and
> character art are copyrighted and can't be redistributed here. Instead this
> ships an **original** "arc-reactor / HUD" art direction (gold + cyan + crimson,
> Orbitron/Rajdhani type, reactor-ring progress meters, repulsor-burst
> celebration animation) that captures the same suit-powering-up energy without
> using anyone's IP. You can legally drop in your own licensed clips/GIFs later —
> see "Swapping in real video" below.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
```

## Folder structure & why

```
src/
  api/taskApi.js        // "backend" — swap this for real fetch() calls to Express later
  context/TaskContext.jsx // shared state: which user is active (you/friend)
  hooks/
    useTasks.js          // fetch + CRUD + derived stats for one category
    useCelebration.js     // fires the "mission complete" overlay
    useLocalStorage.js    // generic persistence hook
  components/            // dumb, reusable UI pieces
    Navbar.jsx
    ReactorRing.jsx       // signature circular progress element
    TaskCard.jsx
    TaskList.jsx
    TaskForm.jsx
    CelebrationOverlay.jsx
    StatsBar.jsx
  pages/                 // route-level screens
    Dashboard.jsx
    CategoryPage.jsx      // shared template for Daily/Monthly/Yearly
    DailyTasks.jsx
    MonthlyTasks.jsx
    YearlyTasks.jsx
  router/AppRouter.jsx    // all <Route> definitions in one place
  utils/dateHelpers.js
  App.jsx                 // wires Provider + Router + Navbar + Overlay
  main.jsx                // ReactDOM root
```

**Why this shape:** pages never talk to `localStorage` or fetch directly —
they call `useTasks()`, which calls `taskApi`. That means when you build the
real Express + MongoDB backend, you only rewrite `src/api/taskApi.js`
(point each method at `fetch('/api/tasks')`, etc.) — zero changes needed in
any component or page.

## Roadmap to extend this into your full MERN app

1. **Backend (Express + MongoDB)**
   - `Task` model: `title, notes, category, assignee, priority, done, dueDate, ownerId`.
   - Routes: `GET/POST /api/tasks`, `PATCH/DELETE /api/tasks/:id`.
   - Auth: JWT or session cookies, one account per "you" and per friend
     (or a shared "pod" model where two users share one task list).
2. **Swap `taskApi.js`** to call those routes with `fetch`/`axios` instead of
   `localStorage`. Keep the same function names/signatures so nothing else changes.
3. **Real-time sync between you and your friend**: add Socket.IO — emit an
   event on task create/update, listen in `useTasks` to `setTasks` live.
4. **Auth pages**: add `/login`, `/signup` routes in `AppRouter.jsx`, guard the
   rest with a simple `<ProtectedRoute>` wrapper that checks a token in context.
5. **Notifications**: a cron job (node-cron) that emails/pushes a reminder for
   tasks due today — reuses your Nodemailer setup from the portfolio project.
6. **Streaks & XP**: track `stats.percent` history per day in Mongo, show a
   streak counter on the Dashboard hero section for extra GenZ dopamine.

## Swapping in real celebration video/GIFs

If you have your **own** licensed clip or a GIF you're allowed to use, drop it
in `src/assets/` and render it inside `CelebrationOverlay.jsx`:

```jsx
<video autoPlay muted playsInline className="w-64 rounded-xl" src={yourClip} />
```

Keep the confetti + repulsor-ring as a fallback for when no clip is set.

## Tech used
- React 19 + Vite
- react-router-dom (v6) — `Routes`/`Route` in `AppRouter.jsx`
- Tailwind CSS v4 (via `@tailwindcss/vite`, config lives in `src/index.css` under `@theme`)
- canvas-confetti for the burst effect
- Mock REST API over `localStorage` (`src/api/taskApi.js`) — one file to swap for Express
