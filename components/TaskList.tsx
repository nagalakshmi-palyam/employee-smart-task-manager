import TaskCard, { type TaskUpdateFields } from "@/components/TaskCard";
import type { Task } from "@/types/task";

interface TaskListProps {
    tasks: Task[];
    hasTasks: boolean;
    onToggleTask: (taskId: string) => void;
    onEditTask: (taskId: string, updatedFields: TaskUpdateFields) => void;
    onDeleteTask: (taskId: string) => void;
    onValidationFailure?: (message: string) => void;
}

export default function TaskList({
    tasks,
    hasTasks,
    onToggleTask,
    onEditTask,
    onDeleteTask,
    onValidationFailure,
}: TaskListProps) {
    if (tasks.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center sm:p-10">
                <h3 className="text-lg font-semibold text-gray-700">
                    {hasTasks ? "No matching tasks" : "No tasks yet"}
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                    {hasTasks
                        ? "Try changing your filter or search query."
                        : "Create your first task to get started!"}
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
            {tasks.map((task) => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={onToggleTask}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                    onValidationFailure={onValidationFailure}
                />
            ))}
        </div>
    );
}