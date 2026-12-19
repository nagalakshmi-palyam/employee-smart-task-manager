import { TaskPriority, TaskStatus } from "@/types/task";
import type { Task } from "@/types/task";

interface TaskCardProps {
    task: Task;
    onToggle: (taskId: string) => void;
    onDelete: (taskId: string) => void;
}

export default function TaskCard({
    task,
    onToggle,
    onDelete,
}: TaskCardProps) {
    const isCompleted = task.status === TaskStatus.COMPLETED;

    const priorityStyles = {
        [TaskPriority.LOW]: "bg-green-100 text-green-700",
        [TaskPriority.MEDIUM]: "bg-yellow-100 text-yellow-700",
        [TaskPriority.HIGH]: "bg-red-100 text-red-700",
    };

    return (
        <div className="rounded-xl border bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h3
                        className={`text-lg font-semibold ${isCompleted ? "text-gray-400 line-through" : "text-gray-900"
                            }`}
                    >
                        {task.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                        {task.description || "No description provided"}
                    </p>
                </div>

                <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${isCompleted
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                >
                    {task.status}
                </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                <span
                    className={`rounded-full px-3 py-1 font-medium ${priorityStyles[task.priority]
                        }`}
                >
                    {task.priority} Priority
                </span>

                {task.dueDate && (
                    <span className="text-gray-500">
                        Due: {task.dueDate}
                    </span>
                )}
            </div>

            <div className="mt-5 flex gap-3 border-t pt-4">
                <button
                    onClick={() => onToggle(task.id)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    {isCompleted ? "Mark Pending" : "Mark Completed"}
                </button>

                <button
                    onClick={() => onDelete(task.id)}
                    className="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}