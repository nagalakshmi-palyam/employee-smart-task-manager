"use client";

import { useState } from "react";
import TaskStats from "@/components/TaskStats";
import type { Task } from "@/types/task";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleAddTask = (newTask: Task) => {
    setTasks((previousTasks) => [...previousTasks, newTask]);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Smart Task Manager
        </h1>

        {/* Task Statistics */}
        <TaskStats tasks={tasks} />


      </div>
    </main>
  );
}