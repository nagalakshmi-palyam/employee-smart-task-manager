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

Verified against the running app (`http://localhost:3000`) and CLI static checks:

| Test Case | Type | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- |
| Empty / whitespace title (`""`, `"   "`) | Failure | Validation error appears; no task added | Displayed `"Title must contain at least 3 characters"`, marked input invalid, and kept stats at `0` | Pass |
| Short title (`"Hi"`) | Failure | Validation error appears; no task added | Displayed `"Title must contain at least 3 characters"` and kept `Total Tasks = 0` | Pass |
| Valid title (`"Practice React"`, `"High"`) | Success | Task appears with `Pending` status, form resets, and stats increment | Card rendered with `Pending` & `High Priority`, form reset to defaults, and stats updated (`Total: 1`, `Pending: 1`, `Completed: 0`) | Pass |
| Edit task (`"Practice React Hooks"`, `"Medium"`) | Success | Updated title and priority appear on the card | Card updated in place to `"Practice React Hooks"` and `"Medium Priority"` | Pass |
| Complete task (`Mark Completed`) | Success | Status updates to `Completed` and counts recalculate | Status changed to `Completed`, button changed to `Mark Pending`, and stats updated (`Total: 1`, `Pending: 0`, `Completed: 1`) | Pass |
| Filter & search (`Pending`, `Completed`, `"Hooks"`, `"xyz"`) | Success | Matching tasks render; non-matching queries show empty state | `Completed` and `"Hooks"` showed `1 of 1 tasks shown`; `Pending` and `"xyz"` showed `"No matching tasks"` (`0 of 1 tasks shown`) | Pass |
| Delete task | Success | Task disappears and counts reset | Card removed, `"No tasks yet"` empty state restored, and all stats returned to `0` | Pass |
| `npx tsc --noEmit` & `npm run lint` | Static | 0 TypeScript errors and 0 ESLint errors | Completed with 0 TypeScript errors and 0 ESLint errors/warnings | Pass |

## Screenshots / Demo

- [Demo Recording (MP4)](./docs/demo-recording.mp4) — End-to-end walkthrough of validation, task creation, inline editing, completion toggle, filtering/search, and deletion.

<video src="./docs/demo-recording.mp4" controls width="100%"></video>

### Desktop Dashboard
![Desktop dashboard with task stats, creation form, search/filter controls, and task cards](./assets/dash_board_layout.png)

### Empty State
![Empty task list state before creating tasks](./assets/empty_task_list.png)

### Validation Error State
![Inline validation error when task title is empty or under 3 characters](./assets/task_title_error.png)

### Responsive Mobile Layout
![Responsive mobile layout stacking stats, form, filters, and task cards](./assets/mobile_layout.png)

## Known Limitations

- Task state is persisted per browser in `localStorage` (`smart-task-manager-tasks`) with an in-memory fallback if storage is unavailable, and does not sync across devices or users (no backend database).
- Production `next build` requires network access to `fonts.googleapis.com` when using `next/font/google` (`Geist` / `Geist_Mono`) in `app/layout.tsx`.
