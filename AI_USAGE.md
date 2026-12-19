# AI Usage Documentation

## AI Tool Used

- **Antigravity** (AI coding assistant)

## Summary of Prompts Supplied

1. Debugging TypeScript and import issues across `components/TaskStats.tsx`, `app/page.tsx`, and `types/task.ts`.
2. Troubleshooting Git remote configuration and branch push issues (`master` vs `main`, `origin` remote setup).
3. Refining Tailwind CSS v4 styling on `components/TaskStats.tsx` and `app/globals.css` (replacing dark default borders with light borders and updating the global `font-family` so `font-weight: 500` renders distinctly).
4. Fixing state/import issues in `app/page.tsx` (`handleDeleteTask`, `import type` on enum `TaskStatus`, and wiring `filteredTasks` to `<TaskList>`).
5. Adding a search bar with an inline search icon in `components/TaskFilter.tsx` to search by title or description.
6. Auditing the implementation against the Smart Task Manager specification and adding missing features (`Edit` task details, filtered empty state, shared validation, and documentation).

## Files Changed

- `types/task.ts` — Defined `Task`, `TaskStatus`, `TaskPriority`, `TaskFilterOption`, and shared `validateTaskTitle` helper.
- `app/layout.tsx` — Updated document metadata (`Smart Task Manager`).
- `app/globals.css` — Configured Tailwind CSS v4 and system UI font stack on `body`.
- `app/page.tsx` — Managed `tasks`, `selectedFilter`, and `searchQuery` state; implemented immutable `handleAddTask`, `handleToggleTask`, `handleEditTask`, and `handleDeleteTask`.
- `components/TaskStats.tsx` — Derived Total, Pending, and Completed counts with light card styling.
- `components/TaskForm.tsx` — Controlled form inputs with validation and form reset.
- `components/TaskFilter.tsx` — Full-width search input with icon plus `All` / `Pending` / `Completed` filter controls.
- `components/TaskList.tsx` — Responsive grid and distinct empty states for no tasks vs. no filter/search matches.
- `components/TaskCard.tsx` — Task card UI with `Mark Completed` / `Mark Pending`, inline `Edit` mode with validation, and `Delete`.
- `README.md` — Project overview, setup, structure, and testing checklist.

## Errors Discovered & Fixes Made

1. **Import path and casing mismatch (`TS1149`, `TS2307`)**: Fixed `@types/task` / `@/types/Task` imports to `@/types/task` so TypeScript and Turbopack resolve `types/task.ts` consistently.
2. **Enum imported as type (`TS1361`)**: Changed `import type { Task, TaskStatus }` in `app/page.tsx` to a value import for `TaskStatus` and type-only import for `Task`.
3. **Unfiltered task list (`filteredTasks` unused)**: Updated `<TaskList>` in `app/page.tsx` to receive `filteredTasks` instead of raw `tasks`.
4. **Tailwind v4 dark border & Arial font weight**: Specified explicit `border-gray-200/70` / `border-gray-200/80` colors (since bare `border` uses `currentColor` in Tailwind v4) and switched `body` to `system-ui` so `font-medium` (`500`) is visible.
5. **Missing edit flow & misleading empty state**: Added inline task editing on `TaskCard` and distinguished empty-list vs. empty-filter states in `TaskList`.

## Verification Steps

- Ran `npx next typegen` (route types generated successfully).
- Ran `npx tsc --noEmit` to confirm zero TypeScript errors.
- Ran `npm run lint` to confirm zero ESLint errors or warnings.

## Key Takeaways Learned Independently

- `import type` strips runtime symbols in TypeScript, so enums accessed as values (e.g., `TaskStatus.PENDING`) must use standard value imports.
- React state updates must remain immutable (`spread`, `.map()`, `.filter()`) so UI components and derived stats re-render reliably.
- File-name casing mismatches on Windows can still surface in editor diagnostics and break case-sensitive toolchains.
