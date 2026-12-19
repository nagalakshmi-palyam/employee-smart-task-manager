"use client";

import { useState } from "react";
import TaskStats from "@/components/TaskStats";
import TaskList from "@/components/TaskList";
import TaskFilter from "@/components/TaskFilter";
import { TaskStatus } from "@/types/task";
import type { Task } from "@/types/task";
import { TaskFilterOption } from "@/types/task";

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
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Smart Task Manager
        </h1>

        {/* Task Statistics */}
        <TaskStats tasks={tasks} />
        {/* Task Filters */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Filter Tasks
          </h2>

          <TaskFilter
            selectedFilter={selectedFilter}
            onFilterChange={setSelectedFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </section>

        {/* Task List */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            My Tasks
          </h2>

          <TaskList
            tasks={filteredTasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        </section>


      </div>
    </main>
  );
}