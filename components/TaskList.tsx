import TaskCard from "@/components/TaskCard";
import type { Task } from "@/types/task";

interface TaskListProps {
    tasks: Task[];
    onToggleTask: (taskId: string) => void;
    onDeleteTask: (taskId: string) => void;
}

export default function TaskList({
    tasks,
    onToggleTask,
    onDeleteTask,
}: TaskListProps) {
    if (tasks.length === 0) {
        return (
            <div className="rounded-xl border border-dashed bg-white p-10 text-center">
                <h3 className="text-lg font-semibold text-gray-700">
                    No tasks yet
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                    Create your first task to get started!
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {tasks.map((task) => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={onToggleTask}
                    onDelete={onDeleteTask}
                />
            ))}
        </div>
    );
}