"use client";

import { useState, type FormEvent } from "react";
import { TaskPriority, TaskStatus, validateTaskTitle } from "@/types/task";
import type { Task } from "@/types/task";

export type TaskUpdateFields = Pick<
    Task,
    "title" | "description" | "priority" | "dueDate"
>;

interface TaskCardProps {
    task: Task;
    onToggle: (taskId: string) => void;
    onEdit: (taskId: string, updatedFields: TaskUpdateFields) => void;
    onDelete: (taskId: string) => void;
    onValidationFailure?: (message: string) => void;
}

export default function TaskCard({
    task,
    onToggle,
    onEdit,
    onDelete,
    onValidationFailure,
}: TaskCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDescription, setEditDescription] = useState(task.description);
    const [editPriority, setEditPriority] = useState<TaskPriority>(task.priority);
    const [editDueDate, setEditDueDate] = useState(task.dueDate);
    const [editError, setEditError] = useState("");

    const isCompleted = task.status === TaskStatus.COMPLETED;

    const priorityStyles = {
        [TaskPriority.LOW]: {
            badge: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/80",
            dot: "bg-emerald-500",
        },
        [TaskPriority.MEDIUM]: {
            badge: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200/80",
            dot: "bg-amber-500",
        },
        [TaskPriority.HIGH]: {
            badge: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200/80",
            dot: "bg-rose-500",
        },
    };

    const startEditing = () => {
        setEditTitle(task.title);
        setEditDescription(task.description);
        setEditPriority(task.priority);
        setEditDueDate(task.dueDate);
        setEditError("");
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setEditError("");
        setIsEditing(false);
    };

    const handleSaveEdit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmedTitle = editTitle.trim();
        const validationError = validateTaskTitle(trimmedTitle);

        if (validationError) {
            setEditError(validationError);
            onValidationFailure?.(`Failed to update task: ${validationError}`);
            return;
        }

        onEdit(task.id, {
            title: trimmedTitle,
            description: editDescription.trim(),
            priority: editPriority,
            dueDate: editDueDate,
        });
        setEditError("");
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <form
                onSubmit={handleSaveEdit}
                className="space-y-3 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-xs"
            >
                <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700">
                        Task Title *
                    </label>
                    <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => {
                            setEditTitle(e.target.value);
                            setEditError("");
                        }}
                        placeholder="Enter task title"
                        aria-invalid={Boolean(editError)}
                        className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 ${editError
                            ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                            : "border-gray-200/80 focus:border-blue-500 focus:ring-blue-500/20"
                            }`}
                    />
                    {editError && (
                        <p className="mt-1 text-xs text-red-500">{editError}</p>
                    )}
                </div>

                <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700">
                        Description
                    </label>
                    <input
                        type="text"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        placeholder="Enter task description"
                        className="w-full rounded-lg border border-gray-200/80 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-xs font-medium text-gray-700">
                            Priority
                        </label>
                        <select
                            value={editPriority}
                            onChange={(e) =>
                                setEditPriority(e.target.value as TaskPriority)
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

                    <div>
                        <label className="mb-1 block text-xs font-medium text-gray-700">
                            Due Date
                        </label>
                        <input
                            type="date"
                            value={editDueDate}
                            onChange={(e) => setEditDueDate(e.target.value)}
                            className="w-full rounded-lg border border-gray-200/80 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-3">
                    <button
                        type="submit"
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Save Changes
                    </button>
                    <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        );
    }

    return (
        <div className="flex flex-col justify-between rounded-2xl border border-gray-200/80 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm">
            <div>
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h3
                            className={`text-lg font-semibold break-words ${isCompleted ? "text-gray-400 line-through" : "text-gray-900"
                                }`}
                        >
                            {task.title}
                        </h3>

                        <p className="mt-1.5 text-sm text-gray-600 break-words">
                            {task.description || "No description provided"}
                        </p>
                    </div>

                    <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${isCompleted
                            ? "bg-emerald-50 text-emerald-700 ring-emerald-200/80"
                            : "bg-amber-50 text-amber-700 ring-amber-200/80"
                            }`}
                    >
                        {task.status}
                    </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs">
                    <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium ${priorityStyles[task.priority].badge
                            }`}
                    >
                        <span
                            className={`h-1.5 w-1.5 rounded-full ${priorityStyles[task.priority].dot}`}
                        />
                        {task.priority} Priority
                    </span>

                    {task.dueDate && (
                        <span className="rounded-full border border-gray-200/80 bg-gray-50 px-3 py-1 font-medium text-gray-600">
                            Due: {task.dueDate}
                        </span>
                    )}
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-3.5">
                <button
                    type="button"
                    onClick={() => onToggle(task.id)}
                    className="flex-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-700 sm:flex-none sm:text-sm"
                >
                    {isCompleted ? "Mark Pending" : "Mark Completed"}
                </button>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={startEditing}
                        aria-label="Edit task"
                        title="Edit task"
                        className="inline-flex items-center justify-center rounded-lg border border-gray-200/80 bg-white p-2 text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                        >
                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                            <path d="m15 5 4 4" />
                        </svg>
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(task.id)}
                        aria-label="Delete task"
                        title="Delete task"
                        className="inline-flex items-center justify-center rounded-lg bg-rose-50 p-2 text-rose-700 transition hover:bg-rose-100"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                        >
                            <path d="M3 6h18" />
                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            <line x1="10" x2="10" y1="11" y2="17" />
                            <line x1="14" x2="14" y1="11" y2="17" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
