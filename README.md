# Habit Tracker PWA

A mobile-first Progressive Web App for tracking daily habits and building streaks. Built as a Stage 3 mentorship project with a focus on technical discipline, deterministic behavior, and testability.

---

## Project Overview

Habit Tracker allows a user to:

- Sign up with email and password
- Log in and log out
- Create, edit, and delete habits
- Mark a habit complete for today and unmark it
- View a live streak counter per habit
- Reload the app and retain all saved state
- Install the app as a PWA on desktop or mobile
- Load the cached app shell offline without a hard crash

All data is persisted locally in `localStorage`. There is no remote database or external authentication service. The app behaves like a real product while remaining fully deterministic and testable.

---

## Tech Stack

| Tool                           | Purpose                    |
| ------------------------------ | -------------------------- |
| Next.js 16 (App Router)        | Framework and routing      |
| React + TypeScript             | UI components              |
| Tailwind CSS                   | Styling                    |
| localStorage                   | Data persistence           |
| Vitest + React Testing Library | Unit and integration tests |
| Playwright                     | End-to-end tests           |

---

## Setup Instructions

### Prerequisites

- Node.js v18 or higher
- npm v9 or higher

### Install

```bash
git clone https://github.com/your-username/habit-tracker.git
cd habit-tracker
npm install
```

### Install Playwright browsers

```bash
npx playwright install
```

---

## Run Instructions

### Development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm run start
```

---

## Test Instructions

### Run all tests

```bash
npm test
```

### Run unit tests only (with coverage)

```bash
npm run test:unit
```

### Run integration tests only

```bash
npm run test:integration
```

### Run E2E tests only

Make sure the dev server is running first in a separate terminal:

```bash
npm run dev
```

Then in another terminal:

```bash
npm run test:e2e
```

### Coverage threshold

The project requires a minimum of **80% line coverage** for files inside `lib/`.
Current coverage is **97.56%**.

---

## Local Persistence Structure

All data is stored in the browser's `localStorage` under three keys:

### `habit-tracker-users`

Stores a JSON array of all registered users.

```json
[
  {
    "id": "uuid",
    "email": "user@example.com",
    "password": "plaintext",
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
]
```

### `habit-tracker-session`

Stores the currently active session or `null` when logged out.

```json
{
  "userId": "uuid",
  "email": "user@example.com"
}
```

### `habit-tracker-habits`

Stores a JSON array of all habits across all users. Each habit belongs to a user via `userId`.

```json
[
  {
    "id": "uuid",
    "userId": "uuid",
    "name": "Drink Water",
    "description": "8 glasses a day",
    "frequency": "daily",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "completions": ["2025-01-10", "2025-01-11"]
  }
]
```

`completions` contains unique ISO calendar dates in `YYYY-MM-DD` format. The dashboard filters habits by `userId` so each user only sees their own habits.

---

## PWA Implementation

### Manifest

`public/manifest.json` defines the app name, short name, start URL, display mode, theme color, background color, and icons for 192px and 512px. This allows browsers to recognize the app as installable.

### Service Worker

`public/sw.js` implements a cache-first strategy:

- **Install** — caches the app shell (key routes and static assets) when the service worker is first registered
- **Activate** — cleans up any outdated caches from previous versions
- **Fetch** — serves cached responses first; falls back to the network for uncached requests; falls back to the cached root `/` when fully offline

### Registration

`components/shared/ServiceWorkerRegistration.tsx` is a client component that registers `sw.js` on mount using `navigator.serviceWorker.register()`. It is included in the root layout so it runs on every page.

### Result

After the app has been loaded once in a browser, the app shell renders correctly without a network connection. The app is installable from Chrome on desktop and Android.

---

## Trade-offs and Limitations

### Passwords stored in plaintext

For this stage, passwords are stored as plaintext strings in `localStorage`. A production app would hash passwords using bcrypt or a similar algorithm and never store plaintext credentials.

### No token expiry

The session object stored in `localStorage` has no expiry time. A real session system would include an expiry timestamp and automatically log out stale sessions.

### localStorage is not secure

`localStorage` is accessible to any JavaScript running on the page. It is not suitable for storing sensitive data in a production environment. A real app would use HTTP-only cookies and a server-side session store.

### Only daily frequency supported

The `frequency` field on habits is typed as `'daily'` only. The spec explicitly notes this as a Stage 3 limitation. Future stages could introduce weekly or custom frequency options.

### No pagination

The dashboard renders all habits for the current user in a single list. For users with many habits, this could become a performance issue. Pagination or virtualization would be needed at scale.

### Service worker caches routes as static HTML

Since Next.js 16 with Turbopack generates static pages, the service worker caches the initial HTML shell. Dynamic data (habits, session) lives in `localStorage` and is always available offline since it never touches the network.

---

## Test File to Behavior Mapping

### `tests/unit/slug.test.ts`

Verifies the `getHabitSlug()` utility function. Confirms that habit names are correctly converted to lowercase hyphenated slugs, that outer spaces are trimmed and internal repeated spaces are collapsed, and that non-alphanumeric characters are stripped while hyphens are preserved.

### `tests/unit/validators.test.ts`

Verifies the `validateHabitName()` utility function. Confirms that empty habit names are rejected with the correct error message, that names exceeding 60 characters are rejected, and that valid names are returned trimmed and normalized.

### `tests/unit/streaks.test.ts`

Verifies the `calculateCurrentStreak()` utility function. Confirms that an empty completions array returns 0, that a missing completion for today returns 0, that consecutive completed days count correctly, that duplicate dates are ignored, and that a gap in calendar days breaks the streak.

### `tests/unit/habits.test.ts`

Verifies the `toggleHabitCompletion()` utility function. Confirms that a date is added when not present, removed when already present, that the original habit object is never mutated, and that no duplicate dates appear in the result.

### `tests/integration/auth-flow.test.tsx`

Verifies the signup and login form components in a simulated DOM environment. Confirms that a new user can sign up and a session is created, that duplicate email signup shows the correct error, that a valid login stores the active session, and that invalid credentials show the correct error message.

### `tests/integration/habit-form.test.tsx`

Verifies the HabitForm and HabitCard components in a simulated DOM environment. Confirms that submitting an empty habit name shows a validation error, that a valid form submission calls the save handler with correct data, that editing a habit preserves immutable fields (id, userId, createdAt, completions), that deletion requires explicit confirmation before the delete handler is called, and that toggling completion updates the streak display immediately.

### `tests/e2e/app.spec.ts`

Verifies the full application flow in a real Chromium browser using Playwright. Covers the splash screen redirect behavior, authenticated and unauthenticated route protection, full signup and login flows, habit creation and completion, streak updates, session and habit persistence across page reloads, logout behavior, and offline app shell loading after the first visit.
