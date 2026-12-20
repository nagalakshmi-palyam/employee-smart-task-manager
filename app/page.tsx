"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import TaskStats from "@/components/TaskStats";
import TaskList from "@/components/TaskList";
import TaskFilter from "@/components/TaskFilter";
import TaskForm from "@/components/TaskForm";
import type { TaskUpdateFields } from "@/components/TaskCard";
import { TaskFilterOption, TaskPriority, TaskStatus } from "@/types/task";
import type { Task } from "@/types/task";

const TASKS_STORAGE_KEY = "smart-task-manager-tasks";
const TASKS_STORAGE_EVENT = "smart-task-manager-storage";
const EMPTY_TASKS: Task[] = [];

let cachedRaw: string | null | undefined;
let cachedTasks: Task[] = EMPTY_TASKS;
let storageFallbackActive = false;

function isValidTask(value: unknown): value is Task {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.description === "string" &&
    typeof candidate.dueDate === "string" &&
    Object.values(TaskPriority).includes(candidate.priority as TaskPriority) &&
    Object.values(TaskStatus).includes(candidate.status as TaskStatus)
  );
}

function parseStoredTasks(raw: string | null): Task[] {
  if (!raw) return EMPTY_TASKS;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_TASKS;
    return parsed.filter(isValidTask);
  } catch {
    return EMPTY_TASKS;
  }
}

function getTasksSnapshot(): Task[] {
  if (storageFallbackActive) return cachedTasks;
  try {
    const raw = window.localStorage.getItem(TASKS_STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedTasks = parseStoredTasks(raw);
    }
    return cachedTasks;
  } catch {
    storageFallbackActive = true;
    return cachedTasks;
  }
}

function getServerTasksSnapshot(): Task[] {
  return EMPTY_TASKS;
}

function subscribeToTasks(onStoreChange: () => void): () => void {
  const handleStorageEvent = (event: StorageEvent) => {
    if (event.key !== null && event.key !== TASKS_STORAGE_KEY) return;
    cachedRaw = undefined;
    onStoreChange();
  };

  window.addEventListener("storage", handleStorageEvent);
  window.addEventListener(TASKS_STORAGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", handleStorageEvent);
    window.removeEventListener(TASKS_STORAGE_EVENT, onStoreChange);
  };
}

function updateStoredTasks(
  updater: (previousTasks: Task[]) => Task[]
): { savedToStorage: boolean } {
  const nextTasks = updater(getTasksSnapshot());
  const nextRaw = JSON.stringify(nextTasks);
  cachedTasks = nextTasks;

  if (!storageFallbackActive) {
    try {
      window.localStorage.setItem(TASKS_STORAGE_KEY, nextRaw);
      cachedRaw = nextRaw;
    } catch {
      // Keep in-memory fallback if storage is unavailable or quota is exceeded
      storageFallbackActive = true;
    }
  }

  window.dispatchEvent(new Event(TASKS_STORAGE_EVENT));
  return { savedToStorage: !storageFallbackActive };
}

export default function Home() {
  const tasks = useSyncExternalStore(
    subscribeToTasks,
    getTasksSnapshot,
    getServerTasksSnapshot
  );
  const [selectedFilter, setSelectedFilter] =
    useState<TaskFilterOption>(TaskFilterOption.ALL);
  const [searchQuery, setSearchQuery] = useState("");
  const [crudStatus, setCrudStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearStatusTimer = () => {
    if (statusTimerRef.current) {
      clearTimeout(statusTimerRef.current);
      statusTimerRef.current = null;
    }
  };

  useEffect(() => clearStatusTimer, []);

  const showCrudStatus = (type: "success" | "error", message: string) => {
    clearStatusTimer();
    setCrudStatus({ type, message });
    statusTimerRef.current = setTimeout(() => {
      setCrudStatus(null);
      statusTimerRef.current = null;
    }, 3000);
  };

  const handleOperationFailure = (message: string) => {
    showCrudStatus("error", message);
  };

  const handleAddTask = (newTask: Task) => {
    const { savedToStorage } = updateStoredTasks((previousTasks) => [
      ...previousTasks,
      newTask,
    ]);
    if (savedToStorage) {
      showCrudStatus("success", `Added "${newTask.title}"`);
    } else {
      showCrudStatus(
        "error",
        `Added "${newTask.title}" in memory only (localStorage failed)`
      );
    }
  };

  // Toggle task status
  const handleToggleTask = (taskId: string) => {
    const targetTask = tasks.find((task) => task.id === taskId);
    if (!targetTask) {
      showCrudStatus("error", "Failed to update status: task not found");
      return;
    }

    const nextStatus =
      targetTask.status === TaskStatus.PENDING
        ? TaskStatus.COMPLETED
        : TaskStatus.PENDING;

    const { savedToStorage } = updateStoredTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? {
            ...task,
            status:
              task.status === TaskStatus.PENDING
                ? TaskStatus.COMPLETED
                : TaskStatus.PENDING,
          }
          : task
      )
    );

    if (savedToStorage) {
      showCrudStatus("success", `Marked "${targetTask.title}" as ${nextStatus}`);
    } else {
      showCrudStatus(
        "error",
        `Updated status in memory only (localStorage failed)`
      );
    }
  };

  // Edit task details
  const handleEditTask = (
    taskId: string,
    updatedFields: TaskUpdateFields
  ) => {
    const targetTask = tasks.find((task) => task.id === taskId);
    if (!targetTask) {
      showCrudStatus("error", "Failed to update task: task not found");
      return;
    }

    const { savedToStorage } = updateStoredTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, ...updatedFields } : task
      )
    );

    if (savedToStorage) {
      showCrudStatus("success", `Updated "${updatedFields.title}"`);
    } else {
      showCrudStatus(
        "error",
        `Updated "${updatedFields.title}" in memory only (localStorage failed)`
      );
    }
  };

  // Delete a task
  const handleDeleteTask = (taskId: string) => {
    const targetTask = tasks.find((task) => task.id === taskId);
    if (!targetTask) {
      showCrudStatus("error", "Failed to delete task: task not found");
      return;
    }

    const { savedToStorage } = updateStoredTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId)
    );

    if (savedToStorage) {
      showCrudStatus("success", `Deleted "${targetTask.title}"`);
    } else {
      showCrudStatus(
        "error",
        `Deleted "${targetTask.title}" in memory only (localStorage failed)`
      );
    }
  };

  // Filter tasks by status and search query
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      selectedFilter === TaskFilterOption.ALL ||
      (selectedFilter === TaskFilterOption.PENDING &&
        task.status === TaskStatus.PENDING) ||
      (selectedFilter === TaskFilterOption.COMPLETED &&
        task.status === TaskStatus.COMPLETED);

    if (!matchesStatus) return false;
    if (!normalizedQuery) return true;

    return (
      task.title.toLowerCase().includes(normalizedQuery) ||
      task.description.toLowerCase().includes(normalizedQuery)
    );
  });


  return (
    <main className="min-h-screen bg-gray-100 px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Smart Task Manager
            </h1>
            <p className="text-sm text-gray-600">
              Organize daily tasks, track priorities, and monitor completion progress.
            </p>
          </div>

          <span className="w-fit rounded-full border border-gray-200/80 bg-white px-3 py-1 text-xs font-medium text-gray-600">
            {filteredTasks.length} of {tasks.length} tasks shown
          </span>
        </header>

        {crudStatus && (
          <div
            role={crudStatus.type === "error" ? "alert" : "status"}
            aria-live="polite"
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-sm font-medium shadow-xs ${crudStatus.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
              }`}
          >
            <div className="flex items-center gap-2">
              {crudStatus.type === "success" ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-emerald-600"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-rose-600"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" x2="12" y1="8" y2="12" />
                  <line x1="12" x2="12.01" y1="16" y2="16" />
                </svg>
              )}
              <span>{crudStatus.message}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                clearStatusTimer();
                setCrudStatus(null);
              }}
              aria-label="Dismiss notification"
              className="rounded-md p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Task Statistics */}
        <TaskStats tasks={tasks} />

        {/* Main Dashboard: Form on left (desktop), Filters + Task List on right */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-5">
            <TaskForm
              onAddTask={handleAddTask}
              onValidationFailure={handleOperationFailure}
            />
          </div>

          <section className="space-y-4 lg:col-span-8">
            <TaskFilter
              selectedFilter={selectedFilter}
              onFilterChange={setSelectedFilter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            <TaskList
              tasks={filteredTasks}
              hasTasks={tasks.length > 0}
              onToggleTask={handleToggleTask}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
              onValidationFailure={handleOperationFailure}
            />
          </section>
        </div>
      </div>
    </main>
  );
}