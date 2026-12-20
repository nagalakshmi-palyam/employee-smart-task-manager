"use client";

import { useState, useSyncExternalStore } from "react";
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

function updateStoredTasks(updater: (previousTasks: Task[]) => Task[]): void {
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

  const handleAddTask = (newTask: Task) => {
    updateStoredTasks((previousTasks) => [...previousTasks, newTask]);
  };

  // Toggle task status
  const handleToggleTask = (taskId: string) => {
    updateStoredTasks((previousTasks) =>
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
  };

  // Edit task details
  const handleEditTask = (
    taskId: string,
    updatedFields: TaskUpdateFields
  ) => {
    updateStoredTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, ...updatedFields } : task
      )
    );
  };

  // Delete a task
  const handleDeleteTask = (taskId: string) => {
    updateStoredTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId)
    );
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
        <header className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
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

        {/* Task Statistics */}
        <TaskStats tasks={tasks} />

        {/* Main Dashboard: Form on left (desktop), Filters + Task List on right */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-5">
            <TaskForm onAddTask={handleAddTask} />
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
            />
          </section>
        </div>
      </div>
    </main>
  );
}