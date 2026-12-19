# Smart Task Manager

A client-side task management application built with **Next.js App Router**, **React**, **TypeScript**, and **Tailwind CSS** to manage employees' daily activities without spreadsheets.

## Features

- **Create Tasks (`components/TaskForm.tsx`)**: Add tasks with a required title, optional description, priority (`Low`, `Medium`, `High`), and optional due date. New tasks default to `Pending` and reset the form on submission.
- **Validation (`types/task.ts`)**: Rejects empty, whitespace-only, or fewer than 3-character titles with an inline error message during both creation and editing.
- **Read & Empty States (`components/TaskList.tsx`, `components/TaskCard.tsx`)**: Displays tasks in a responsive card grid keyed by `task.id` (`crypto.randomUUID()`), with distinct empty states when no tasks exist yet vs. when no tasks match the active filter/search.
- **Update & Toggle (`components/TaskCard.tsx`, `app/page.tsx`)**: Edit task title, description, priority, and due date inline, or toggle status between `Pending` and `Completed` using immutable state updates.
- **Delete (`components/TaskCard.tsx`, `app/page.tsx`)**: Remove any task from the list with immediate statistics recalculation.
- **Filter & Search (`components/TaskFilter.tsx`, `app/page.tsx`)**: Filter by `All`, `Pending`, or `Completed` and search tasks by title or description.
- **Live Statistics (`components/TaskStats.tsx`)**: Automatically derives Total, Pending, and Completed counts from React state.
- **Responsive UI**: Works cleanly across desktop and mobile viewports.

## Tech Stack

- **Framework**: Next.js 16.5.3 (App Router)
- **UI Library**: React 19.3.1
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4.3.3
- **Linting**: ESLint (`eslint-config-next`)

## Installation & Run Steps

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port shown in your terminal).

### Verification Commands

```bash
npx tsc --noEmit
npm run lint
```

## Project Structure

- `app/page.tsx` — Main client page holding `tasks`, `selectedFilter`, and `searchQuery` state plus immutable CRUD handlers.
- `app/layout.tsx` — Root layout and page metadata.
- `app/globals.css` — Tailwind CSS v4 import and global font configuration.
- `types/task.ts` — `Task` interface, `TaskStatus`, `TaskPriority`, `TaskFilterOption` enums, and `validateTaskTitle` helper.
- `components/TaskStats.tsx` — Total, Pending, and Completed summary cards.
- `components/TaskForm.tsx` — Controlled task creation form with validation.
- `components/TaskFilter.tsx` — Search bar (title/description) and status filter buttons.
- `components/TaskList.tsx` — Responsive grid and empty-state rendering.
- `components/TaskCard.tsx` — Task card with status toggle, inline edit form, and delete action.

## Testing & Verification

| Check | Expected Result | Status |
| --- | --- | --- |
| Valid title (>= 3 chars) | Task appears in list with `Pending` status and stats increment | Implemented & verified in code |
| Empty / whitespace / < 3-char title | Inline validation error appears; no task added | Implemented & verified in code |
| Edit task | Inline edit updates title, description, priority, and due date | Implemented & verified in code |
| Delete task | Selected task is removed and stats recalculate | Implemented & verified in code |
| Toggle task completion | Status switches between `Pending` and `Completed` and counts update | Implemented & verified in code |
| Filter & search | `All` / `Pending` / `Completed` and search input filter visible tasks | Implemented & verified in code |
| `npx tsc --noEmit` & `npm run lint` | 0 TypeScript errors and 0 ESLint errors | Verified |

## Screenshots / Demo

_Add your local screenshot or screen recording link here before final submission._

## Known Limitations

- Task state is stored in local React memory (`useState`) and resets on page reload (no backend database or `localStorage` persistence).
- Production `next build` requires network access to `fonts.googleapis.com` when using `next/font/google` (`Geist` / `Geist_Mono`) in `app/layout.tsx`.
