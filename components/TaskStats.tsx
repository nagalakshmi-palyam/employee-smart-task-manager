import { Task, TaskStatus } from "@/types/task";

interface TaskStatsProps {
    tasks: Task[];
}

export default function TaskStats({ tasks }: TaskStatsProps) {
    const total = tasks.length;
    const completed = tasks.filter(
        (task) => task.status === TaskStatus.COMPLETED
    ).length;
    const pending = tasks.filter(
        (task) => task.status === TaskStatus.PENDING
    ).length;

    const stats = [
        {
            label: "Total Tasks",
            count: total,
            valueClass: "text-gray-900",
        },
        {
            label: "Pending",
            count: pending,
            valueClass: "text-amber-600",
        },
        {
            label: "Completed",
            count: completed,
            valueClass: "text-emerald-600",
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className="rounded-2xl border border-gray-200/70 bg-white p-5 shadow-xs transition-shadow hover:shadow-sm"
                >
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>

                    <h2 className={`mt-3 text-3xl font-semibold tracking-tight ${stat.valueClass}`}>
                        {stat.count}
                    </h2>
                </div>
            ))}
        </div>
    );
}