"use client";

import { useState, type FormEvent } from "react";

import {
    TaskPriority,
    TaskStatus,
    validateTaskTitle,
} from "@/types/task";

import type { Task } from "@/types/task";

interface TaskFormProps {
    onAddTask: (task: Task) => void;
    onValidationFailure?: (message: string) => void;
}

export default function TaskForm({
    onAddTask,
    onValidationFailure,
}: TaskFormProps) {

    // Step 1: Manage form values
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const [priority, setPriority] = useState<TaskPriority>(
        TaskPriority.MEDIUM
    );

    const [dueDate, setDueDate] = useState("");
    const [error, setError] = useState("");

    const hasFormChanges = Boolean(
        title || description || dueDate || priority !== TaskPriority.MEDIUM || error
    );

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setPriority(TaskPriority.MEDIUM);
        setDueDate("");
        setError("");
    };

    // Step 2: Handle form submission
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Step 3: Validate title
        const trimmedTitle = title.trim();
        const validationError = validateTaskTitle(trimmedTitle);

        if (validationError) {
            setError(validationError);
            onValidationFailure?.(`Failed to add task: ${validationError}`);
            return;
        }

        // Step 4: Create new task object
        const newTask: Task = {
            id: crypto.randomUUID(),
            title: trimmedTitle,
            description: description.trim(),
            priority: priority,
            status: TaskStatus.PENDING,
            dueDate: dueDate,
        };

        // Step 5: Send task to parent component
        onAddTask(newTask);

        // Step 6: Reset form
        resetForm();
    };

    // Step 7: Display form
    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-3 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-xs sm:p-5"
        >
            <h2 className="text-base font-semibold text-gray-900">
                Create New Task
            </h2>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-1">
                {/* Task Title */}
                <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700">
                        Task Title *
                    </label>

                    <input
                        type="text"
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            setError("");
                        }}
                        placeholder="Enter task title"
                        aria-invalid={Boolean(error)}
                        className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 ${error
                            ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                            : "border-gray-200/80 focus:border-blue-500 focus:ring-blue-500/20"
                            }`}
                    />

                    {error && (
                        <p className="mt-1 text-xs text-red-500">
                            {error}
                        </p>
                    )}
                </div>

                {/* Description */}
                <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700">
                        Description
                    </label>

                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter task description"
                        className="w-full rounded-lg border border-gray-200/80 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Priority */}
                <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700">
                        Priority
                    </label>

                    <select
                        value={priority}
                        onChange={(e) =>
                            setPriority(e.target.value as TaskPriority)
                        }
                        className="w-full rounded-lg border border-gray-200/80 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    >
                        {Object.values(TaskPriority).map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Due Date */}
                <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700">
                        Due Date
                    </label>

                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className="w-full rounded-lg border border-gray-200/80 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col gap-2 sm:flex-row">
                <button
                    type="submit"
                    className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    + Add Task
                </button>
                <button
                    type="button"
                    onClick={resetForm}
                    disabled={!hasFormChanges}
                    className="rounded-lg border border-gray-200/80 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Clear Form
                </button>
            </div>
        </form>
    );
}