"use client";

import { useState } from "react";
import TaskStats from "@/components/TaskStats";
import TaskList from "@/components/TaskList";
import TaskFilter from "@/components/TaskFilter";
import TaskForm from "@/components/TaskForm";
import type { TaskUpdateFields } from "@/components/TaskCard";
import { TaskFilterOption, TaskStatus } from "@/types/task";
import type { Task } from "@/types/task";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedFilter, setSelectedFilter] =
    useState<TaskFilterOption>(TaskFilterOption.ALL);
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddTask = (newTask: Task) => {
    setTasks((previousTasks) => [...previousTasks, newTask]);
  };
  // Toggle task status
  const handleToggleTask = (taskId: string) => {
    setTasks((previousTasks) =>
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
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, ...updatedFields } : task
      )
    );
  };

  // Delete a task
  const handleDeleteTask = (taskId: string) => {
    setTasks((previousTasks) =>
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